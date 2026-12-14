const $ = id => document.getElementById(id);
const words = {
  Cosmos: 'Nova Lunar Orbit Stellar Nebula Solar Comet Astro Zenith Eclipse Void Meteor Sirius Cosmic Vega Pulsar Aurora Galaxy Quasar Solstice',
  Philosophy: 'Zen Echo Logos Ethos Axiom Muse Stoic Iris Soul Paradox Verity Sage Mythos Eidos Noesis Flux Atlas Quiet Dream Reason',
  Football: 'Goal Ace Striker Pitch Tempo Derby Kick Swift Captain Dribble Volley Curve Tactic Sprint Club Legend Arena Strike Eleven Maestro',
  Gaming: 'Pixel Phantom Rogue Rift Blade Quest Glitch Shadow Rune Nexus Forge Knight Dash Vortex Cipher Ghost Respawn Loot Core Level',
  Aesthetic: 'Velvet Bloom Mist Dusk Ivory Amber Silk Haze Rose Opal Pearl Sable Honey Lumen Fable Frost Willow Cloud Solace Dawn',
  Minimal: 'One Mono Line Form Arc Null Still Pure Plain Axis Dot True Soft North West Low High Base Neo Vale',
  Cyber: 'Byte Neon Synth Circuit Matrix Vector Signal Hex Zero Pulse Data Node Chrome Ion Logic Proxy Code Shift Wave Static',
  Mine: ''
};
const key = 'nickprovider-v2';
let data = {};
try { data = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
let history = Array.isArray(data.history) ? data.history : [];
let saved = Array.isArray(data.favorites) ? data.favorites : [];
let current = '', tab = 'history', timer;
let selected = new Set(data.cats || ['Cosmos', 'Philosophy']);
$('length').value = data.length || 2;
$('numbers').checked = (data.styles || []).includes('number');
$('caps').checked = (data.styles || []).includes('caps');
$('custom').value = (data.custom || []).join(', ');
function store() {
  data = { ...data, history, favorites: saved, cats: [...selected],
    length: Number($('length').value),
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
    const b = button(name, '', () => {
      if (selected.has(name)) selected.delete(name); else selected.add(name);
      b.setAttribute('aria-pressed', selected.has(name)); store();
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
    for (let i = 0; i < Number($('length').value); i++) {
      if (!available.length) available = [...pool];
      const w = available.splice(Math.floor(Math.random() * available.length), 1)[0];
      parts.push(w[0].toUpperCase() + w.slice(1));
    }
    name = parts.join('');
    if ($('numbers').checked) name += Math.floor(Math.random() * 90) + 10;
    if ($('caps').checked) name = name.toUpperCase();
    if (name !== current) break;
  }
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
  try { await navigator.clipboard.writeText(name); notify('Copied: ' + name); }
  catch { window.prompt('Copy your nickname:', name); }
}
$('generate').onclick = generate;
$('copy').onclick = () => copy(current);
$('save').onclick = () => favorite(current);
$('historyTab').onclick = () => { tab = 'history'; render(); };
$('savedTab').onclick = () => { tab = 'saved'; render(); };
$('clear').onclick = () => {
  if (!confirm('Clear history? Saved nicknames will stay.')) return;
  history = []; store(); render(); notify('History cleared');
};
['length', 'numbers', 'caps', 'custom'].forEach(id => $(id).addEventListener('input', store));
document.addEventListener('keydown', e => {
  if (e.code === 'Space' && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey && !e.target.closest('input, button, select, textarea, summary, a')) {
    e.preventDefault(); generate();
  }
});
renderStyles(); render();
