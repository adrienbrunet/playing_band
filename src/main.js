import { instruments, musicianSvg, icon } from './band.js';
import { createDemo, arrangeSong, guessInstrument, formatTime, instrumentIds } from './music.js';
import { parseMidi } from './midi.js';
import { BandPlayer } from './audio.js';

document.querySelector('#app').innerHTML = `
  <div class="page-shell">
    <main>
      <section class="intro" aria-labelledby="page-title">
        <h1 id="page-title">De la brass. Du <em>pouet.</em></h1>
      </section>

      <section class="stage" aria-label="Fanfare interactive">
        <div class="stage-top"><button class="reset-mix" id="reset-mix" type="button" hidden>Tout réactiver ${icon('restart', 13)}</button><span class="stage-instruction">Clique sur un musicien pour couper son instrument ${icon('music', 15)}</span></div>
        <div class="stage-scenery" aria-hidden="true"><div class="stage-tire">${icon('tire', 420)}</div><svg class="tire-track" width="100%" height="28"><defs><pattern id="tread" width="20" height="28" patternUnits="userSpaceOnUse"><path d="m3 2 7 9-7 3m10 1-7 3 7 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></pattern></defs><rect width="100%" height="28" fill="url(#tread)"/></svg></div>
        <div class="band">${instruments.map((instrument, i) => `
          <button class="musician" data-instrument="${instrument.id}" style="--instrument-color:${instrument.color};--delay:${i * -0.17}s" aria-label="Couper le son : ${instrument.name}" aria-pressed="true">
            <span class="musician-drawing">${musicianSvg(i)}<span class="mute-indicator">${icon('muted', 19)}</span></span>
            <span class="musician-name"><span class="equalizer" aria-hidden="true"><i></i><i></i><i></i></span>${instrument.name}</span>
          </button>`).join('')}</div>
      </section>

      <section class="player" aria-label="Lecteur audio">
        <div class="now-playing"><div class="record-art" aria-hidden="true">${icon('tire', 49)}</div><div class="song-info"><p id="song-source" class="player-eyebrow">MORCEAU DE DÉMONSTRATION</p><h2 id="song-title">Un dimanche au coin de la rue</h2><p class="song-meta"><span id="bpm">112 BPM</span><span>·</span><span id="song-kind">BRASS DE POUET</span></p></div></div>
        <div class="transport"><button id="restart" class="icon-button" aria-label="Reprendre le morceau au début" title="Reprendre le morceau au début">${icon('restart', 21)}</button><button id="play" class="play-button" aria-label="Lancer la lecture">${icon('play', 28)}</button><span class="loop-indicator" title="Ce morceau se répète automatiquement">${icon('loop', 20)}<span>EN BOUCLE</span></span></div>
        <div class="volume-control">${icon('volume', 20)}<label class="sr-only" for="volume">Volume général</label><input id="volume" type="range" min="0" max="100" value="70" /></div>
        <div class="seek-control"><span id="elapsed">0:00</span><label class="sr-only" for="seek">Position dans le morceau</label><input id="seek" type="range" min="0" max="1000" value="0" step="1" /><span id="duration">0:25</span></div>
      </section>
      <p class="playback-hint" id="playback-hint">${icon('volume', 14)} Lance la lecture pour démarrer le groupe. Le morceau tourne ensuite en boucle.</p>

      <section id="bring-your-own" class="upload-section" aria-labelledby="upload-title">
        <div id="drop-zone" class="drop-zone"><div class="upload-icon">${icon('drum', 28)}</div><div class="upload-copy"><h2 id="upload-title">Fais-leur jouer ton morceau.</h2><p>Dépose ton fichier MIDI ici. <span class="file-types">.mid ou .midi · jusqu’à 10 Mo</span></p></div><button id="choose-file" class="upload-button">${icon('upload', 17)} Charger un fichier MIDI</button><input type="file" id="midi-file" accept=".mid,.midi,audio/midi,audio/x-midi" hidden /></div>
        <p id="file-message" class="file-message" role="status" aria-live="polite"></p>
        <details id="track-details" class="track-details" hidden><summary>Répartir les pistes <span id="track-count"></span></summary><p>Les pistes ont été attribuées automatiquement. Tu peux changer le musicien associé à chaque piste ci-dessous.</p><div id="track-assignments"></div><button id="demo-reset" class="text-link">Revenir au morceau de démonstration ${icon('arrow', 16)}</button></details>
      </section>
    </main>
    <div class="sr-only" id="announcement" role="status" aria-live="polite"></div>
  </div>`;

const player = new BandPlayer();
let sourceSong = createDemo();
let assignments = [...instrumentIds];
let song = arrangeSong(sourceSong, assignments);
let loading = false;
let starting = false;
let seeking = false;
const $ = (selector) => document.querySelector(selector);
const musicians = [...document.querySelectorAll('.musician')];
const drummer = $('.musician[data-instrument="drums"]');
player.setSong(song);

function announce(message) { $('#announcement').textContent = message; }

function updateState() {
  const available = new Set(assignments.filter((id) => id !== 'skip'));
  const active = instruments.filter(({ id }) => available.has(id) && !player.muted.has(id)).length;
  $('#reset-mix').hidden = player.muted.size === 0;
  $('#play').innerHTML = icon(player.playing ? 'pause' : 'play', 28);
  $('#play').setAttribute('aria-label', player.playing ? 'Mettre en pause' : 'Lancer la lecture');
  $('#play').disabled = starting || loading;
  $('.record-art').classList.toggle('spinning', player.playing);
  $('#playback-hint').innerHTML = player.playing
    ? `${icon('music', 14)} ${active ? 'Clique sur un musicien pour couper ou réactiver son instrument.' : 'Tous les instruments sont coupés. Clique sur un musicien pour le réactiver.'}`
    : `${icon('volume', 14)} Lance la lecture pour démarrer le groupe. Le morceau tourne ensuite en boucle.`;
  for (const button of musicians) {
    const id = button.dataset.instrument;
    const muted = player.muted.has(id);
    const hasPart = available.has(id);
    const name = instruments.find((instrument) => instrument.id === id).name;
    button.classList.toggle('muted', muted);
    button.classList.toggle('no-part', !hasPart);
    button.setAttribute('aria-pressed', String(!muted));
    button.setAttribute('aria-label', `${muted ? 'Activer le son' : 'Couper le son'} : ${name}${hasPart ? '' : ' (aucune piste attribuée)'}`);
  }
}

function updateSong() {
  $('#song-title').textContent = sourceSong.title;
  $('#song-source').textContent = sourceSong.demo ? 'MORCEAU DE DÉMONSTRATION' : 'TON FICHIER MIDI';
  $('#song-kind').textContent = sourceSong.demo ? 'BRASS DE POUET' : `PISTES MIDI : ${sourceSong.tracks.length}`;
  $('#bpm').textContent = `${sourceSong.bpm} BPM`;
  $('#duration').textContent = formatTime(song.duration);
  $('#seek').value = 0;
  $('#seek').style.setProperty('--progress', '0%');
  updateState();
}

function showError(error) {
  $('#file-message').textContent = error.message || 'Une erreur est survenue. Essaie un autre fichier MIDI.';
  $('#file-message').classList.add('error');
}

async function play(autoplay = false) {
  if (starting || loading) return;
  starting = true;
  updateState();
  try { await player.play(autoplay); }
  catch (error) { showError(error); }
  finally { starting = false; updateState(); }
}

$('#play').addEventListener('click', () => { if (player.playing) { player.pause(); updateState(); } else play(); });
$('#restart').addEventListener('click', async () => { try { await player.seek(0); } catch (error) { showError(error); } });
$('#volume').addEventListener('input', (event) => { player.setVolume(event.target.value / 100); event.target.style.setProperty('--progress', `${event.target.value}%`); });
$('#seek').addEventListener('input', () => { seeking = true; $('#elapsed').textContent = formatTime($('#seek').value / 1000 * song.duration); $('#seek').style.setProperty('--progress', `${$('#seek').value / 10}%`); });
$('#seek').addEventListener('change', async () => { try { await player.seek($('#seek').value / 1000 * song.duration); } catch (error) { showError(error); } finally { seeking = false; } });

musicians.forEach((button) => button.addEventListener('click', () => {
  const id = button.dataset.instrument;
  player.setMuted(id, !player.muted.has(id));
  updateState();
  announce(`${instruments.find((instrument) => instrument.id === id).name} : son ${player.muted.has(id) ? 'coupé' : 'activé'}.`);
}));
$('#reset-mix').addEventListener('click', () => { instrumentIds.forEach((id) => player.setMuted(id, false)); updateState(); announce('Tous les instruments sont réactivés.'); });

function renderAssignments() {
  $('#track-details').hidden = false;
  $('#track-count').textContent = `Pistes : ${sourceSong.tracks.length}`;
  $('#track-assignments').replaceChildren();
  sourceSong.tracks.forEach((track, index) => {
    const label = document.createElement('label');
    const text = document.createElement('span');
    text.textContent = `${track.name} · Canal ${track.channel + 1}`;
    const select = document.createElement('select');
    select.setAttribute('aria-label', `Musicien pour ${track.name}, canal ${track.channel + 1}`);
    for (const { id, name } of [...instruments, { id: 'skip', name: 'Ne pas jouer' }]) select.add(new Option(name, id));
    select.value = assignments[index];
    select.addEventListener('change', async () => {
      const resume = player.playing;
      const position = player.position;
      assignments[index] = select.value;
      song = arrangeSong(sourceSong, assignments);
      player.setSong(song);
      await player.seek(position);
      if (resume) await play();
      updateState();
    });
    label.append(text, select);
    $('#track-assignments').append(label);
  });
}

async function loadFile(file) {
  if (!file || loading || starting) return;
  if (!/\.midi?$/i.test(file.name)) { showError(new Error('Choisis un fichier .mid ou .midi.')); return; }
  if (file.size > 10 * 1024 * 1024) { showError(new Error('Choisis un fichier MIDI de moins de 10 Mo.')); return; }
  loading = true;
  $('#choose-file').disabled = true;
  $('#file-message').textContent = 'Lecture du fichier MIDI…';
  $('#file-message').classList.remove('error');
  updateState();
  // Start unlocking audio during the upload gesture, before reading the file.
  player.unlock().catch(() => false);
  try {
    const parsed = parseMidi(await file.arrayBuffer());
    sourceSong = { ...parsed, title: file.name.replace(/\.midi?$/i, '').replace(/[_-]/g, ' '), demo: false };
    assignments = sourceSong.tracks.map(guessInstrument);
    song = arrangeSong(sourceSong, assignments);
    player.setSong(song);
    renderAssignments();
    updateSong();
    $('#file-message').textContent = `${file.name} chargé. Nombre de pistes : ${sourceSong.tracks.length}. Tu peux modifier leur attribution ci-dessous.`;
    await player.play(true);
  } catch (error) { showError(error); }
  finally { loading = false; $('#choose-file').disabled = false; $('#midi-file').value = ''; updateState(); }
}

$('#choose-file').addEventListener('click', () => { player.unlock().catch(() => {}); $('#midi-file').click(); });
$('#midi-file').addEventListener('change', (event) => loadFile(event.target.files[0]));
let dragDepth = 0;
$('#drop-zone').addEventListener('dragenter', (event) => { event.preventDefault(); dragDepth++; $('#drop-zone').classList.add('drag-over'); });
$('#drop-zone').addEventListener('dragover', (event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'copy'; });
$('#drop-zone').addEventListener('dragleave', () => { if (--dragDepth <= 0) $('#drop-zone').classList.remove('drag-over'); });
$('#drop-zone').addEventListener('drop', (event) => { event.preventDefault(); dragDepth = 0; $('#drop-zone').classList.remove('drag-over'); loadFile(event.dataTransfer.files[0]); });
window.addEventListener('dragover', (event) => event.preventDefault());
window.addEventListener('drop', (event) => event.preventDefault());
$('#demo-reset').addEventListener('click', async () => {
  sourceSong = createDemo();
  assignments = [...instrumentIds];
  song = arrangeSong(sourceSong, assignments);
  player.setSong(song);
  $('#track-details').hidden = true;
  $('#file-message').textContent = '';
  updateSong();
  await play();
});

document.addEventListener('keydown', (event) => {
  if (event.code === 'Space' && !event.repeat && (event.target === document.body || event.target === document.documentElement)) { event.preventDefault(); $('#play').click(); }
});

function animate() {
  if (!seeking) {
    const position = player.position;
    $('#elapsed').textContent = formatTime(position);
    $('#seek').value = position / song.duration * 1000;
    $('#seek').style.setProperty('--progress', `${position / song.duration * 100}%`);
    $('#seek').setAttribute('aria-valuetext', `${formatTime(position)} sur ${formatTime(song.duration)}`);
  }
  musicians.forEach((button) => button.classList.toggle('sounding', player.isSounding(button.dataset.instrument)));
  drummer.style.setProperty('--hihat-hit', player.drumStrike('hihat'));
  drummer.style.setProperty('--snare-hit', player.drumStrike('snare'));
  requestAnimationFrame(animate);
}
updateSong();
requestAnimationFrame(animate);
play(true);
