import test from 'node:test';
import assert from 'node:assert/strict';
import { BandPlayer } from '../src/audio.js';

function playerFixture() {
  const player = new BandPlayer();
  player.context = { currentTime: 0, state: 'running' };
  player.song = { duration: 1, notes: [{ time: 0, duration: 0.3, midi: 60, velocity: 0.8, instrument: 'trumpet' }, { time: 0.5, duration: 0.4, midi: 48, velocity: 0.8, instrument: 'sousaphone' }] };
  const events = [];
  player.sound = (note, when) => events.push({ ...note, when });
  return { player, events };
}

test('scheduler plays the first note once, repeats at the loop boundary, and preserves paused position', async () => {
  const { player, events } = playerFixture();
  try {
    await player.play();
    player.schedule();
    assert.equal(events.length, 1);
    player.context.currentTime = 0.45;
    player.schedule();
    assert.equal(events.length, 2);
    player.context.currentTime = 0.95;
    player.schedule();
    assert.equal(events.length, 3);
    assert.equal(events[2].when, 1.025);
    player.context.currentTime = 1.225;
    assert.ok(Math.abs(player.position - 0.2) < 1e-9);
    player.pause();
    assert.ok(Math.abs(player.offset - 0.2) < 1e-9);
    assert.equal(player.playing, false);
  } finally { player.pause(); }
});

test('seek resumes sustained notes and resets queued scheduling', async () => {
  const { player, events } = playerFixture();
  try {
    await player.play();
    events.length = 0;
    await player.seek(0.2);
    assert.equal(events[0].instrument, 'trumpet');
    assert.ok(Math.abs(events[0].duration - 0.1) < 1e-9);
    assert.equal(player.playing, true);
  } finally { player.pause(); }
});

test('muting controls the whole instrument output, including existing voices', () => {
  const { player } = playerFixture();
  const values = [];
  player.gains.trumpet = { gain: { setTargetAtTime: (value) => values.push(value) } };
  player.playing = true;
  player.anchor = 0;
  player.pulses.trumpet = [{ start: 0, end: 1 }];
  assert.equal(player.isSounding('trumpet'), true);
  player.setMuted('trumpet', true);
  assert.equal(player.isSounding('trumpet'), false);
  player.setMuted('trumpet', false);
  assert.equal(player.isSounding('trumpet'), true);
  assert.deepEqual(values, [0, 1]);
});

test('drum gestures follow scheduled hits, repeat on close notes, and end before an open hi-hat stops ringing', () => {
  const { player } = playerFixture();
  const parameter = {
    setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {},
    cancelScheduledValues() {}, setTargetAtTime() {},
  };
  const node = () => ({ gain: parameter, frequency: parameter, Q: {}, connect() { return this; }, start() {}, stop() {} });
  Object.assign(player.context, { createGain: node, createBiquadFilter: node, createBufferSource: node, createOscillator: node });
  player.sound = BandPlayer.prototype.sound;
  player.playing = true;
  player.anchor = 0;
  for (const [midi, when] of [[42, 0.1], [38, 0.16], [36, 0.18], [42, 0.2], [46, 0.5]]) {
    player.sound({ instrument: 'drums', midi, duration: 0.06, velocity: 0.8 }, when);
  }
  assert.equal(player.drumStrike('hihat'), 0);
  assert.equal(player.drumStrike('snare'), 0);
  player.context.currentTime = 0.1;
  assert.equal(player.drumStrike('hihat'), 1);
  assert.equal(player.drumStrike('snare'), 0);
  player.context.currentTime = 0.16;
  assert.ok(Math.abs(player.drumStrike('hihat') - 0.5) < 1e-9);
  assert.equal(player.drumStrike('snare'), 1);
  player.context.currentTime = 0.2;
  assert.equal(player.drumStrike('hihat'), 1);
  assert.ok(Math.abs(player.drumStrike('snare') - 2 / 3) < 1e-9);
  player.context.currentTime = 0.34;
  assert.equal(player.drumStrike('hihat'), 0);
  assert.equal(player.drumStrike('snare'), 0);
  player.context.currentTime = 0.5;
  assert.equal(player.drumStrike('hihat'), 1);
  player.context.currentTime = 0.63;
  assert.equal(player.isSounding('drums'), true);
  assert.equal(player.drumStrike('hihat'), 0);
  player.pause();
});

test('drum gestures distinguish General MIDI percussion and stop when muted or paused', () => {
  const { player } = playerFixture();
  player.playing = true;
  player.anchor = 0;
  for (const midi of [35, 36, 37, 38, 39, 40, 42, 44, 46, 49]) {
    player.pulses.drums = [{ start: 0, end: 1, midi }];
    assert.equal(player.drumStrike('hihat'), [42, 44, 46].includes(midi) ? 1 : 0);
    assert.equal(player.drumStrike('snare'), [37, 38, 40].includes(midi) ? 1 : 0);
  }
  player.pulses.drums = [{ start: 0, end: 1, midi: 42 }, { start: 0, end: 1, midi: 38 }];
  player.setMuted('drums', true);
  assert.equal(player.drumStrike('hihat'), 0);
  assert.equal(player.drumStrike('snare'), 0);
  player.setMuted('drums', false);
  assert.equal(player.drumStrike('hihat'), 1);
  assert.equal(player.drumStrike('snare'), 1);
  player.pause();
  assert.equal(player.drumStrike('hihat'), 0);
  assert.equal(player.drumStrike('snare'), 0);
  assert.deepEqual(player.pulses.drums, []);
});

test('empty assignments and a long background delay do not cause a scheduler backlog', async () => {
  const { player, events } = playerFixture();
  try {
    await player.play();
    events.length = 0;
    player.context.currentTime = 500.01;
    player.schedule();
    assert.equal(events.length, 1);
    player.setSong({ duration: 1, notes: [] });
    await player.play();
    assert.equal(player.playing, true);
  } finally { player.pause(); }
});
