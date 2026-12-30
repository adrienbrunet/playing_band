export const instrumentIds = ['sousaphone', 'trumpet', 'trombone', 'saxophone', 'drums', 'tuba'];
const tubaName = /tuba/i;

export function guessInstrument(track, index) {
  const name = track.name.toLowerCase();
  if (track.channel === 9 || /drum|batt|perc|kick|snare|cymbal|hi[- _]?hat|grosse caisse|caisse claire/.test(name)) return 'drums';
  if (/sousa|souba/.test(name)) return 'sousaphone';
  if (tubaName.test(name)) return 'tuba';
  if (/tromb|tbn|trb/.test(name)) return 'trombone';
  if (/trump|tromp|cornet|tpt|trp/.test(name)) return 'trumpet';
  if (/sax/.test(name)) return 'saxophone';
  if (/bass/.test(name)) return 'sousaphone';
  if (track.program === 58) return 'tuba';
  if (track.program >= 32 && track.program <= 39) return 'sousaphone';
  if (track.program === 57) return 'trombone';
  if (track.program === 56 || track.program === 59) return 'trumpet';
  if (track.program >= 64 && track.program <= 67) return 'saxophone';
  const melodicInstruments = instrumentIds.filter((id) => id !== 'drums');
  return melodicInstruments[index % melodicInstruments.length];
}

export function guessInstruments(tracks) {
  const assignments = tracks.map(guessInstrument);
  if (assignments.includes('sousaphone')) return assignments;

  // General MIDI uses the same tuba sound for both parts in some exports.
  const tubas = tracks.filter((track, i) => track.program === 58 && assignments[i] === 'tuba');
  if (tubas.length < 2) return assignments;
  const [lowest, next] = tubas.map((track) => {
    const pitches = track.notes.map((note) => note.midi).sort((a, b) => a - b);
    const mid = Math.floor(pitches.length / 2);
    const median = pitches.length % 2 ? pitches[mid] : (pitches[mid - 1] + pitches[mid]) / 2;
    return { track, median };
  }).sort((a, b) => a.median - b.median);
  if (lowest.median < next.median && !tubaName.test(lowest.track.name)) {
    assignments[tracks.indexOf(lowest.track)] = 'sousaphone';
  }
  return assignments;
}

export function arrangeSong(song, assignments) {
  const notes = song.tracks.flatMap((track, index) => assignments[index] === 'skip' ? [] : track.notes.map((note) => ({ ...note, instrument: assignments[index] })));
  return { ...song, notes: notes.sort((a, b) => a.time - b.time) };
}

export function createDemo() {
  const beat = 60 / 112;
  const tracks = instrumentIds.map((name) => ({ name, notes: [] }));
  const add = (track, midi, time, duration, velocity = 0.7) => tracks[track].notes.push({ midi, time: time * beat, duration: duration * beat, velocity });
  const chords = [[48, 52, 55], [48, 52, 55], [53, 57, 60], [48, 52, 55], [53, 57, 60], [53, 57, 60], [48, 52, 55], [48, 52, 55], [55, 59, 62], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
  const melody = [[72, 76, 79, 76, 74, 72], [67, 72, 74, 76, 72], [77, 81, 84, 81, 79, 77], [76, 74, 72, 67, 72], [77, 79, 81, 84, 81], [79, 77, 76, 74, 72], [72, 76, 79, 81, 79], [76, 74, 72, 74, 76], [79, 83, 86, 83, 81, 79], [77, 81, 79, 77, 74], [76, 79, 76, 74, 72], [74, 71, 67, 69, 71]];
  const placements = [0, 0.66, 1, 1.66, 2.5, 3.33];
  chords.forEach((chord, bar) => {
    const t = bar * 4;
    [chord[0] - 12, chord[2] - 12, chord[0], chord[2] - 12].forEach((pitch, b) => add(0, pitch, t + b, 0.72, 0.82));
    melody[bar].forEach((pitch, i) => add(1, pitch, t + placements[i], i === melody[bar].length - 1 ? 0.53 : 0.33, i % 2 ? 0.52 : 0.66));
    [1, 3].forEach((b) => { add(2, chord[1], t + b, 0.55, 0.58); add(2, chord[2], t + b, 0.55, 0.48); });
    [0.66, 2, 2.66, 3.33].forEach((b, i) => add(3, chord[i % 3] + 12, t + b, 0.4, 0.48));
    [0, 2, 2.66].forEach((b) => add(4, 36, t + b, 0.16, 0.85));
    [1, 3].forEach((b) => add(4, 38, t + b, 0.15, 0.62));
    for (let b = 0; b < 4; b++) { add(4, 42, t + b, 0.06, 0.36); add(4, 42, t + b + 0.66, 0.06, 0.24); }
    if (bar === 11) [3.33, 3.66].forEach((b) => add(4, 38, t + b, 0.12, 0.48));
    [chord[0], chord[2]].forEach((pitch, i) => add(5, pitch, t + i * 2, 1.4, 0.48));
  });
  return { title: 'Un dimanche au coin de la rue', bpm: 112, duration: chords.length * 4 * beat, tracks, demo: true };
}

export function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}
