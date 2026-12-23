export const variable = (value) => {
  const result = [value & 127];
  while ((value >>= 7)) result.unshift((value & 127) | 128);
  return result;
};
export const event = (delta, ...bytes) => [...variable(delta), ...bytes];
export const trackName = (name) => { const bytes = [...new TextEncoder().encode(name)]; return event(0, 255, 3, ...variable(bytes.length), ...bytes); };
export const end = (delta = 0) => event(delta, 255, 47, 0);
export function midiFile(tracks, { format = tracks.length === 1 ? 0 : 1, division = 480 } = {}) {
  const u32 = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  const bytes = [77, 84, 104, 100, 0, 0, 0, 6, 0, format, tracks.length >> 8, tracks.length & 255, division >> 8, division & 255];
  for (const track of tracks) bytes.push(77, 84, 114, 107, ...u32(track.length), ...track);
  return new Uint8Array(bytes).buffer;
}
export function bandFixture() {
  return midiFile([58, 56, 57, 65, 0, 58].map((program, index) => {
    const channel = index === 4 ? 9 : index;
    return [...trackName(['Sousaphone', 'Trumpet', 'Trombone', 'Saxophone', 'Drums', 'Tuba'][index]), ...event(0, 192 | channel, program), ...event(0, 144 | channel, index === 4 ? 36 : 48 + index * 5, 96), ...event(480, 128 | channel, index === 4 ? 36 : 48 + index * 5, 0), ...end(480)];
  }));
}
