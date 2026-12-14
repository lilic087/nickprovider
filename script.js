const $ = id => document.getElementById(id);
const words = {
  Cosmos: 'Nova Lunar Orbit Stellar Nebula Solar Comet Astro Zenith Eclipse Void Meteor Sirius Cosmic Vega Pulsar Aurora Galaxy Quasar Solstice',
  Philosophy: 'Zen Echo Logos Ethos Axiom Muse Stoic Iris Soul Paradox Verity Sage Mythos Eidos Noesis Flux Atlas Quiet Dream Reason',
  Football: 'Goal Ace Striker Pitch Tempo Derby Kick Swift Captain Dribble Volley Curve Tactic Sprint Club Legend Arena Strike Eleven Maestro',
  Gaming: 'Pixel Phantom Rogue Rift Blade Quest Glitch Shadow Rune Nexus Forge Knight Dash Vortex Cipher Ghost Respawn Loot Core Level',
  Aesthetic: 'Velvet Bloom Mist Dusk Ivory Amber Silk Haze Rose Opal Pearl Sable Honey Lumen Fable Frost Willow Cloud Solace Dawn',
  Minimal: 'One Mono Line Form Arc Null Still Pure Plain Axis Dot True Soft North West Low High Base Neo Vale',
  Cyber: 'Byte Neon Synth Circuit Matrix Vector Signal Hex Zero Pulse Data Node Chrome Ion Logic Proxy Code Shift Wave Static Net Runner Flux Glitch Mecha Volt Cyber Nexus' ,
  Dark: 'Nyx Raven Onyx Dread Nocturne Ash Obsidian Black Hollow Night Umbra Noir Abyss Shade Eclipse Grim Hex Vanta Duskwyn Darken Sorrow Sable Cinder Storm',
  Luxury: 'Aurelio Velmont Luxe Aurum Noble Silken Opaline Vellor Crown Ivory Gilded Solenne Valore Vesper Belvoir Maison Sterling Satin Aurelian Regent Elara Dore Rialto Marque',
  Japanese: 'Haru Yuki Sora Kaze Tsuki Hoshi Ren Aoi Nagi Riku Akira Kuro Shiro Hikari Yoru Yume Kumo Mizu Sakura Kaede Kohaku Nami Hinata Rei',
  'Old Money': 'Windsor Ashford Beaumont Cavendish Montclair Sterling Fairfax Whitmore Blackwood Sinclair Kingsley Laurent DeVere Hawthorne Langford Westbury Ellington Rosewood Kensington Wycliffe Winslow Redford Norwood Vale',
  Funny: 'Lazy Potato Waffle Pug Noodle Pickle Pancake Toast Mango Dizzy Sleepy Mochi Wobble Beans Biscuit Turbo Duck Goofy Nugget Jelly Bumble Snack Cheesy Taco',
  Mysterious: 'Enigma Whisper Secret Veil Hidden Mirage Oracle Cipher Unknown Silent Fog Phantom Riddle Hollow Wraith Arcane Obscura Omen Specter Mask Lurk Midnight Shroud Echo',
  OG: 'Vex Zyn Raze Kyo Nox Zed Lux Ryn Vox Koi Ash Nyx Jett Ace Rio Ziv Kai Rex Zen Vyn Sol Zax Neo Lyn',
  Mine: ''
};
const key = 'nickprovider-v2';
let data = {};
try { data = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
let history = Array.isArray(data.history) ? data.history : [];
let saved = Array.isArray(data.favorites) ? data.favorites : [];
let current = '', tab = 'history', timer;
let selected = new Set(data.cats || ['Cosmos', 'Philosophy']);
const lengthInputs = [...document.querySelectorAll('input[name="length"]')];
const wordCount = () => Number(lengthInputs.find(input => input.checked)?.value || 2);
lengthInputs.forEach(input => { input.checked = Number(input.value) === ([1,2,3].includes(Number(data.length)) ? Number(data.length) : 2); });
let soundOn = data.sound !== false;
let hapticsOn = data.haptics !== false;
let audio;
const tones = {
  generate: [[390,0,.065],[570,.045,.08]],
  copy: [[660,0,.065],[880,.065,.09]],
  favorite: [[523,0,.08],[784,.07,.12]],
  select: [[460,0,.045]],
  clear: [[460,0,.07],[290,.07,.10]]
};
function playSound(type) {
  if (!soundOn) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    audio ||= new Audio();
    const play = () => {
      const start = audio.currentTime;
      for (const [freq, delay, duration] of tones[type] || tones.select) {
        const osc = audio.createOscillator(), gain = audio.createGain();
        const t = start + delay;
        osc.type = 'sine'; osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(.0001,t);
        gain.gain.exponentialRampToValueAtTime(type === 'select' ? .025 : .055,t+.009);
        gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
        osc.connect(gain); gain.connect(audio.destination);
        osc.onended = () => { osc.disconnect(); gain.disconnect(); };
        osc.start(t); osc.stop(t+duration+.01);
      }
    };
    if (audio.state === 'running') play();
    else audio.resume().then(() => { if (soundOn && audio.state === 'running') play(); }).catch(()=>{});
  } catch {}
}
function vibrate(ms) {
  if (hapticsOn && ms && typeof navigator.vibrate === 'function') {
    try { navigator.vibrate(ms); } catch {}
  }
}
function feedback(type) {
  playSound(type);
  vibrate(({generate:15,copy:10,favorite:20,select:5,clear:0})[type]);
}
function renderFeedback() {
  $('sound').setAttribute('aria-pressed', soundOn);
  $('haptics').setAttribute('aria-pressed', hapticsOn);
  $('haptics').title = typeof navigator.vibrate === 'function' ? 'Toggle vibration' : 'Vibration is not supported in this browser';
}
$('sound').onclick = () => { soundOn = !soundOn; store(); renderFeedback(); if (soundOn) playSound('select'); notify(soundOn ? 'Sound on' : 'Sound off'); };
$('haptics').onclick = () => { hapticsOn = !hapticsOn; store(); renderFeedback(); if (hapticsOn) vibrate(15); notify(hapticsOn ? (typeof navigator.vibrate === 'function' ? 'Vibration on' : 'Vibration not supported here') : 'Vibration off'); };
$('numbers').checked = (data.styles || []).includes('number');
$('caps').checked = (data.styles || []).includes('caps');
$('custom').value = (data.custom || []).join(', ');
function store() {
  data = { ...data, history, favorites: saved, cats: [...selected],
    length: wordCount(), sound: soundOn, haptics: hapticsOn,
    styles: [$('numbers').checked ? 'number' : '', $('caps').checked ? 'caps' : ''].filter(Boolean),
    custom: customWords() };
  try { localStorage.setItem(key, JSON.stringify(data)); } catch {}
}
function customWords() {
  return $('custom').value.split(/[,\s]+/).filter(w => /^[a-z0-9]{1,20}$/i.test(w));
}
function notify(message) {
  $('toast').textContent = message;
  $('toast').classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => $('toast').classList.remove('show'), 1800);
}
function button(text, className, action) {
  const b = document.createElement('button');
  b.textContent = text; b.className = className; b.onclick = action;
  return b;
}
function renderStyles() {
  $('styles').replaceChildren();
  Object.keys(words).forEach(name => {
    const b = button(name === 'Cyber' ? 'Cyberpunk' : name, '', () => {
      if (selected.has(name)) selected.delete(name); else selected.add(name);
      b.setAttribute('aria-pressed', selected.has(name)); store(); feedback('select');
    });
    b.setAttribute('aria-pressed', selected.has(name));
    $('styles').append(b);
  });
}
function generate() {
  const pool = [...new Set([...selected].flatMap(s => s === 'Mine' ? customWords() : (words[s] || '').split(' ').filter(Boolean)))];
  if (!pool.length) return notify('Choose a style or add your own words.');
  let name;
  for (let attempt = 0; attempt < 12; attempt++) {
    let available = [...pool], parts = [];
    for (let i = 0; i < wordCount(); i++) {
      if (!available.length) available = [...pool];
      const w = available.splice(Math.floor(Math.random() * available.length), 1)[0];
      parts.push(w[0].toUpperCase() + w.slice(1));
    }
    name = parts.join('');
    if ($('numbers').checked) name += Math.floor(Math.random() * 90) + 10;
    if ($('caps').checked) name = name.toUpperCase();
    if (name !== current) break;
  }
  feedback('generate');
  current = name;
  history = [name, ...history.filter(n => n !== name)].slice(0, 100);
  const nick = $('nick');
  const accessible = document.createElement('span');
  accessible.className = 'sr-only'; accessible.textContent = name;
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  [...name].forEach((char, i) => {
    const letter = document.createElement('span');
    letter.className = 'letter'; letter.textContent = char;
    letter.style.animationDelay = Math.min(i * 24, 360) + 'ms';
    visual.append(letter);
  });
  nick.replaceChildren(accessible, visual);
  $('copy').disabled = $('save').disabled = false;
  store(); render();
}
function favorite(name) {
  if (!name) return;
  const exists = saved.includes(name);
  saved = exists ? saved.filter(n => n !== name) : [name, ...saved];
  feedback(exists ? 'select' : 'favorite');
  store(); render(); notify(exists ? 'Removed from Saved' : 'Saved to favorites');
}
function render() {
  const isHistory = tab === 'history';
  $('historyTab').classList.toggle('active', isHistory);
  $('savedTab').classList.toggle('active', !isHistory);
  $('historyTab').setAttribute('aria-pressed', isHistory);
  $('savedTab').setAttribute('aria-pressed', !isHistory);
  $('clear').hidden = !isHistory;
  $('clear').disabled = !history.length;
  $('total').textContent = saved.length;
  $('save').textContent = saved.includes(current) ? '★' : '☆';
  $('save').setAttribute('aria-pressed', saved.includes(current));
  $('records').replaceChildren();
  const list = isHistory ? history : saved;
  if (!list.length) {
    const p = document.createElement('p'); p.className = 'empty';
    p.textContent = isHistory ? 'Nothing yet.' : 'Tap a star to save a nickname.';
    $('records').append(p);
  }
  list.forEach(name => {
    const row = document.createElement('div'); row.className = 'record';
    const star = button(saved.includes(name) ? '★' : '☆', 'star', () => favorite(name));
    star.setAttribute('aria-label', 'Toggle favorite: ' + name);
    star.setAttribute('aria-pressed', saved.includes(name));
    row.append(button(name, 'name', () => copy(name)), star);
    $('records').append(row);
  });
}
async function copy(name) {
  if (!name) return;
  try { await navigator.clipboard.writeText(name); feedback('copy'); notify('Copied: ' + name); }
  catch { window.prompt('Copy your nickname:', name); }
}
$('generate').onclick = generate;
$('copy').onclick = () => copy(current);
$('save').onclick = () => favorite(current);
$('historyTab').onclick = () => { tab = 'history'; render(); feedback('select'); };
$('savedTab').onclick = () => { tab = 'saved'; render(); feedback('select'); };
$('clear').onclick = () => {
  if (!confirm('Clear history? Saved nicknames will stay.')) return;
  history = []; store(); render(); feedback('clear'); notify('History cleared');
};
[...lengthInputs, $('numbers'), $('caps')].forEach(input => input.addEventListener('change', () => { store(); feedback('select'); }));
$('custom').addEventListener('input', store);
document.addEventListener('keydown', e => {
  if (e.code === 'Space' && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey && !e.target.closest('input, button, select, textarea, summary, a')) {
    e.preventDefault(); generate();
  }
});
renderStyles(); render(); renderFeedback();
