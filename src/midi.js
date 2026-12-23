// Standard MIDI files, formats 0 and 1. Times are converted using the global tempo map.
export function parseMidi(buffer) {
  const bytes = new Uint8Array(buffer);
  if (bytes.length > 10 * 1024 * 1024) throw new Error('Choisis un fichier MIDI de moins de 10 Mo.');
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let pos = 0;
  let limit = bytes.length;
  const need = (count) => { if (pos + count > limit) throw new Error('Ce fichier MIDI est incomplet ou endommagé.'); };
  const byte = () => { need(1); return bytes[pos++]; };
  const word = () => { need(2); const n = view.getUint16(pos); pos += 2; return n; };
  const dword = () => { need(4); const n = view.getUint32(pos); pos += 4; return n; };
  const text = (count) => { need(count); const s = new TextDecoder().decode(bytes.subarray(pos, pos + count)); pos += count; return s; };
  const variable = () => {
    let value = 0;
    for (let i = 0; i < 4; i++) {
      const n = byte();
      value = (value << 7) | (n & 127);
      if (!(n & 128)) return value;
    }
    throw new Error('Ce fichier MIDI contient un événement de longueur invalide.');
  };
  if (text(4) !== 'MThd') throw new Error('Ce n’est pas un fichier MIDI standard. Choisis un fichier .mid ou .midi.');
  const headerLength = dword();
  if (headerLength < 6) throw new Error('L’en-tête de ce fichier MIDI est invalide.');
  need(headerLength);
  const format = word();
  const trackCount = word();
  const division = word();
  if (format > 1) throw new Error('Exporte ce MIDI au format 0 ou 1, avec un seul morceau.');
  if (!division || division & 0x8000) throw new Error('Exporte ce MIDI avec une mesure du temps en pulsations, plutôt qu’un code temporel SMPTE.');
  if (!trackCount || (format === 0 && trackCount !== 1)) throw new Error('Le nombre de pistes de ce fichier MIDI est invalide.');
  pos = 8 + headerLength;
  const tempos = [{ tick: 0, value: 500000 }];
  const parts = [];
  let endTick = 0;
  let eventCount = 0;

  for (let trackIndex = 0; trackIndex < trackCount; trackIndex++) {
    limit = bytes.length;
    if (text(4) !== 'MTrk') throw new Error('Ce fichier MIDI contient une piste invalide.');
    const length = dword();
    need(length);
    limit = pos + length;
    let tick = 0;
    let running = 0;
    let name = '';
    const channels = new Map();
    const channelState = (channel) => {
      if (!channels.has(channel)) channels.set(channel, { channel, program: 0, notes: [], active: new Map(), held: [], sustain: false });
      return channels.get(channel);
    };
    const finish = (state, note) => {
      note.ticksDuration = Math.max(1, tick - note.tick);
      state.notes.push(note);
    };
    while (pos < limit) {
      if (++eventCount > 250000) throw new Error('Ce MIDI contient trop d’événements. Choisis un arrangement plus court.');
      tick += variable();
      let status = byte();
      if (status < 128) {
        if (!running) throw new Error('Ce fichier contient un statut MIDI invalide.');
        pos--;
        status = running;
      } else if (status < 240) running = status;
      else running = 0;
      if (status === 255) {
        const type = byte();
        const size = variable();
        need(size);
        if (type === 3) name = text(size).trim().slice(0, 120);
        else if (type === 81 && size === 3) {
          const value = (byte() << 16) | (byte() << 8) | byte();
          if (value === 0) throw new Error('Le tempo de ce fichier MIDI est invalide.');
          tempos.push({ tick, value });
        } else pos += size;
        if (type === 47) { pos = limit; break; }
        continue;
      }
      if (status === 240 || status === 247) { const size = variable(); need(size); pos += size; continue; }
      if (status >= 240) throw new Error('Ce MIDI contient un événement système non pris en charge.');
      const type = status >> 4;
      const state = channelState(status & 15);
      const a = byte();
      const b = type === 12 || type === 13 ? 0 : byte();
      if (a > 127 || b > 127) throw new Error('Ce fichier MIDI contient des données de notes invalides.');
      if (type === 12) state.program = a;
      if (type === 9 && b > 0) {
        const queue = state.active.get(a) || [];
        queue.push({ midi: a, velocity: b / 127, tick, program: state.program });
        state.active.set(a, queue);
      }
      if (type === 8 || (type === 9 && b === 0)) {
        const queue = state.active.get(a);
        const note = queue?.shift();
        if (queue?.length === 0) state.active.delete(a);
        if (note) state.sustain ? state.held.push(note) : finish(state, note);
      }
      if (type === 11 && a === 64) {
        state.sustain = b >= 64;
        if (!state.sustain) { state.held.forEach((note) => finish(state, note)); state.held = []; }
      }
      if (type === 11 && (a === 120 || a === 123)) {
        for (const queue of state.active.values()) queue.forEach((note) => finish(state, note));
        state.held.forEach((note) => finish(state, note));
        state.active.clear();
        state.held = [];
      }
    }
    endTick = Math.max(endTick, tick);
    for (const state of channels.values()) {
      for (const queue of state.active.values()) queue.forEach((note) => finish(state, note));
      state.held.forEach((note) => finish(state, note));
      if (state.notes.length) parts.push({ name: name || `Piste ${trackIndex + 1}`, channel: state.channel, program: state.notes[0].program, notes: state.notes });
    }
  }
  if (!parts.length) throw new Error('Ce MIDI ne contient aucune note à jouer. Essaie un fichier contenant des parties instrumentales.');
  tempos.sort((a, b) => a.tick - b.tick);
  const timeline = [];
  let seconds = 0;
  let previousTick = 0;
  let tempo = 500000;
  for (const point of tempos) {
    seconds += (point.tick - previousTick) * tempo / division / 1e6;
    timeline.push({ ...point, seconds });
    previousTick = point.tick;
    tempo = point.value;
  }
  const toSeconds = (tick) => {
    let low = 0;
    let high = timeline.length - 1;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (timeline[mid].tick <= tick) low = mid;
      else high = mid - 1;
    }
    const point = timeline[low];
    return point.seconds + (tick - point.tick) * point.value / division / 1e6;
  };
  for (const part of parts) {
    part.notes = part.notes.map((note) => ({ midi: note.midi, velocity: note.velocity, time: toSeconds(note.tick), duration: Math.max(0.01, toSeconds(note.tick + note.ticksDuration) - toSeconds(note.tick)) })).sort((a, b) => a.time - b.time);
  }
  const duration = Math.max(toSeconds(endTick), ...parts.map((part) => part.notes.reduce((end, note) => Math.max(end, note.time + note.duration), 0)));
  if (!Number.isFinite(duration) || duration > 3600) throw new Error('Choisis un arrangement de moins d’une heure.');
  return { tracks: parts, duration: Math.max(duration, 0.1), bpm: Math.round(60e6 / timeline.findLast((point) => point.tick === 0).value) };
}
