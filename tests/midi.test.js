import test from 'node:test';
import assert from 'node:assert/strict';
import { parseMidi } from '../src/midi.js';
import { guessInstrument, guessInstruments, arrangeSong, createDemo, instrumentIds, formatTime } from '../src/music.js';
import { midiFile, event, end, trackName, bandFixture } from './midi-fixture.js';

test('format 1: six instrument tracks, percussion channel, and trailing rest', () => {
  const song = parseMidi(bandFixture());
  assert.equal(song.tracks.length, 6);
  assert.equal(song.duration, 1);
  assert.equal(song.bpm, 120);
  assert.deepEqual(guessInstruments(song.tracks), instrumentIds);
  assert.equal(song.tracks[0].notes[0].duration, 0.5);
});

test('French and English instrument names and abbreviations match within track labels', () => {
  const labels = {
    drums: ['Drums', 'RockDrumkit', 'Batterie', 'BATT. 2', 'Perc.', 'Kick', 'Snare', 'Hi-Hat', 'Cymbales', 'Grosse caisse', 'Caisse claire'],
    saxophone: ['Saxo alto', 'TenorSax', 'Saxophone basse'],
    trumpet: ['Tromp. en Sib', 'Muted Trumpet', 'Cornet', 'Tpt. 1', 'Trp'],
    trombone: ['Tromb. basse', 'Bass Trombone', 'Tbn', 'Trb. 2'],
    sousaphone: ['Souba', 'Sousaphone', 'Soubassophone', 'Electric Bass', 'Basse'],
    tuba: ['Bass Tuba', 'Tubas 1-2-3'],
  };
  for (const [instrument, names] of Object.entries(labels)) {
    for (const name of names) {
      const track = { name: `01_${name}_solo`, channel: 0, program: instrument === 'tuba' ? 56 : 58 };
      assert.equal(guessInstrument(track, 0), instrument, name);
    }
  }
});

test('tuba matching respects explicit names and General MIDI programs', () => {
  assert.equal(guessInstrument({ name: 'Bass Tuba', channel: 0, program: 0 }, 0), 'tuba');
  assert.equal(guessInstrument({ name: 'Track 1', channel: 0, program: 58 }, 0), 'tuba');
  assert.equal(guessInstrument({ name: 'Sousaphone', channel: 0, program: 58 }, 0), 'sousaphone');
  assert.equal(guessInstrument({ name: 'Souba', channel: 0, program: 58 }, 0), 'sousaphone');
  assert.equal(guessInstrument({ name: 'Saxophone basse', channel: 0, program: 0 }, 0), 'saxophone');
  assert.equal(guessInstrument({ name: 'Tuba', channel: 9, program: 58 }, 0), 'drums');
  const fallback = Array.from({ length: 10 }, (_, index) => guessInstrument({ name: 'Untitled', channel: 0, program: 0 }, index));
  assert.ok(fallback.includes('tuba'));
  assert.ok(!fallback.includes('drums'));
});

test('shared tuba program gives the lower median part to the souba in either order', () => {
  const parts = [[31, 45, 45, 53], [36, 38, 41]].map((pitches, channel) => [
    ...event(0, 192 | channel, 58),
    ...pitches.flatMap((pitch) => [...event(0, 144 | channel, pitch, 96), ...event(120, 128 | channel, pitch, 0)]),
    ...end(),
  ]);
  const { tracks } = parseMidi(midiFile(parts));
  assert.deepEqual(guessInstruments(tracks), ['tuba', 'sousaphone']);
  assert.deepEqual(guessInstruments(tracks.toReversed()), ['sousaphone', 'tuba']);
});

test('the register rule preserves explicit parts, a lone tuba and tied medians', () => {
  const tuba = { name: 'Piste 1', channel: 0, program: 58, notes: [{ midi: 45 }] };
  const low = { ...tuba, name: 'Piste 2', notes: [{ midi: 38 }] };
  assert.deepEqual(guessInstruments([tuba]), ['tuba']);
  assert.deepEqual(guessInstruments([tuba, { ...tuba }]), ['tuba', 'tuba']);
  assert.deepEqual(guessInstruments([tuba, { ...low, name: 'Bass Tuba' }]), ['tuba', 'tuba']);
  assert.deepEqual(guessInstruments([tuba, low, { ...tuba, name: 'Souba' }]), ['tuba', 'tuba', 'sousaphone']);
});

test('format 0 splits instrument channels and reads running status / velocity-zero note off', () => {
  const song = parseMidi(midiFile([[
    ...event(0, 192, 56), ...event(0, 145, 60, 100), ...event(0, 144, 72, 80),
    ...event(240, 74, 90), ...event(240, 72, 0), ...event(0, 74, 0), ...event(0, 129, 60, 0), ...end(),
  ]]));
  assert.equal(song.tracks.length, 2);
  const trumpet = song.tracks.find((track) => track.channel === 0);
  assert.equal(guessInstrument(trumpet, 0), 'trumpet');
  assert.deepEqual(trumpet.notes.map(({ time, duration }) => [time, duration]), [[0, 0.5], [0.25, 0.25]]);
});

test('tempo changes apply globally, including notes crossing a change', () => {
  const song = parseMidi(midiFile([
    [...event(480, 255, 81, 3, 15, 66, 64), ...end(480)],
    [...event(0, 144, 60, 100), ...event(960, 128, 60, 0), ...end()],
  ]));
  assert.equal(song.duration, 1.5);
  assert.equal(song.tracks[0].notes[0].duration, 1.5);
});

test('sustain pedal, repeated pitches, and unclosed notes are bounded by track end', () => {
  const song = parseMidi(midiFile([[
    ...event(0, 176, 64, 127), ...event(0, 144, 60, 100), ...event(240, 128, 60, 0),
    ...event(0, 144, 60, 80), ...event(240, 128, 60, 0), ...event(240, 176, 64, 0),
    ...event(0, 144, 62, 100), ...end(240),
  ]]));
  assert.deepEqual(song.tracks[0].notes.map(({ time, duration }) => [time, duration]), [[0, 0.75], [0.25, 0.5], [0.75, 0.25]]);
});

test('ignores sysex and unrelated metadata; accepts UTF-8 track names as plain text', () => {
  const song = parseMidi(midiFile([[
    ...trackName('Trompette <test>'), ...event(0, 240, 3, 1, 2, 247),
    ...event(0, 255, 88, 4, 4, 2, 24, 8), ...event(0, 144, 60, 100), ...event(480, 128, 60, 0), ...end(),
  ]]));
  assert.equal(song.tracks[0].name, 'Trompette <test>');
  assert.equal(guessInstrument(song.tracks[0], 0), 'trumpet');
});

test('rejects malformed, truncated, unsupported, empty, and oversized files', () => {
  const good = bandFixture();
  assert.throws(() => parseMidi(new Uint8Array([1, 2]).buffer), /incomplet/);
  assert.throws(() => parseMidi(new Uint8Array(20).buffer), /pas un fichier MIDI standard/);
  assert.throws(() => parseMidi(good.slice(0, good.byteLength - 1)), /incomplet/);
  assert.throws(() => parseMidi(midiFile([[...end()]], { format: 2 })), /format 0 ou 1/);
  assert.throws(() => parseMidi(midiFile([[...end()]], { division: 0x8018 })), /SMPTE/);
  assert.throws(() => parseMidi(midiFile([[...end()]])), /aucune note/);
  assert.throws(() => parseMidi(new ArrayBuffer(10 * 1024 * 1024 + 1)), /moins de 10 Mo/);
  assert.throws(() => parseMidi(midiFile([[0, 255, 3, 0x81, 0x81, 0x81, 0x81]])), /longueur invalide/);
  assert.throws(() => parseMidi(midiFile([[0, 64, 64]])), /statut MIDI invalide/);
});

test('reassigning or skipping tracks changes only the requested parts', () => {
  const source = parseMidi(bandFixture());
  const assignments = ['saxophone', 'trumpet', 'skip', 'saxophone', 'drums', 'tuba'];
  const arranged = arrangeSong(source, assignments);
  assert.equal(arranged.notes.length, 5);
  assert.equal(arranged.notes.filter((note) => note.instrument === 'saxophone').length, 2);
  assert.equal(arranged.notes.filter((note) => note.instrument === 'tuba').length, 1);
  assert.equal(source.tracks.length, 6);
});

test('demo has all six parts, sorted finite notes, and a complete twelve-bar loop', () => {
  const demo = createDemo();
  const arranged = arrangeSong(demo, instrumentIds);
  assert.equal(demo.tracks.length, 6);
  assert.equal(demo.duration, 48 * 60 / 112);
  assert.deepEqual(new Set(arranged.notes.map((note) => note.instrument)), new Set(instrumentIds));
  for (let i = 0; i < arranged.notes.length; i++) {
    const note = arranged.notes[i];
    assert.ok(Number.isFinite(note.time) && note.duration > 0);
    assert.ok(note.time + note.duration <= demo.duration);
    assert.ok(!i || arranged.notes[i - 1].time <= note.time);
  }
  assert.equal(formatTime(65.4), '1:05');
});
