const $ = id => document.getElementById(id);
const words = {
  "Cosmos": "Nova Lunar Orbit Stellar Nebula Solar Comet Astro Zenith Eclipse Void Meteor Sirius Cosmic Vega Pulsar Aurora Galaxy Quasar Solstice Andromeda Altair Antares Arcturus Azimuth Aether Astral Aphelion Perihelion Equinox Helios Lyra Orion Draco Cygnus Eridanus Hydra Phoenix Titan Oberon Umbriel Callisto Io Europa Triton Nereid Vesta Ceres Eris Sedna Haumea Makemake Kepler Hubble Sol Corona Umbra Penumbra Redshift Blueshift Starfall Moonrise Darkstar Deepfield Parsec Horizon Gravity Photon Neutrino Magnetar Supernova Starlight Starborn Moonveil Voidlight Celestia Astrion Novaris Lunaris Solara Astralis Ecliptic Zenithal Sidereal",
  "Philosophy": "Zen Echo Logos Ethos Axiom Muse Stoic Iris Soul Paradox Verity Sage Mythos Eidos Noesis Flux Atlas Quiet Dream Reason Nous Telos Kairos Sophia Praxis Psyche Anima Animus Aporia Doxa Episteme Alethia Ataraxia Eunoia Eudaimon Nomos Physis Kosmos Arche Monad Dialectic Ratio Cogito Mnemos Anamnesis Simulacra Virtue Essence Absurd Ethereal Intellect Wisdom Reverie Insight Wonder Silence Balance Harmony Equanimity Satori Tao Rumi Aurelius Seneca Zeno Plato Solon Parmenides Epictetus Plotinus Heraclitus Lucid Veritas Aeon Origin Sonder Liminal Infinite Vesper",
  "Football": "Goal Ace Striker Pitch Tempo Derby Kick Swift Captain Dribble Volley Curve Tactic Sprint Club Legend Arena Strike Eleven Maestro Finta Trequartista Regista Libero Calcio Golazo Nutmeg Rabona Panenka Tiki Taka Panna Finesse Boxbox Playmaker Winger Finisher Keeper Sweeper Fullback Pivot Press Counter Breakaway Curl Trivela Crossbar Touch Control Volleyer Tekkers Freekick Matchday HatTrick Offside Prodigy Forward Dynamo Ultra Rival Crest United City Albion Athletic Rovers Wanderer Santos Celeste Azzurri Oranje Blanco Rosso Verde Dorsal Capitano Iconic Puskas Decima Pitchside Footwork",
  "Gaming": "Pixel Phantom Rogue Rift Blade Quest Glitch Shadow Rune Nexus Forge Knight Dash Vortex Cipher Ghost Respawn Loot Core Level Clutch Flick Aim Rush Blink Drift Spectre Warden Sentinel Recoil Crit Combo Parry Dodge Strafe Scope Spawn Checkpoint Overdrive Outplay Raid Realm Portal Boss Dungeon Mana Buff Dashrun Sprinter Runner Glider Ranger Nomad Vanguard Raider Strider Riven Shard Prism Echoes Stormer Breaker Vector Quiver Havoc Aegis Titan Hunter Scout Reaper Talon Viper Crow Zeroed Nexon Zypher Vortexa Kryon Xyro Valken Razeon Arcbyte Fragline",
  "Aesthetic": "Velvet Bloom Mist Dusk Ivory Amber Silk Haze Rose Opal Pearl Sable Honey Lumen Fable Frost Willow Cloud Solace Dawn Lilac Lavender Orchid Iris Flora Petal Fern Moss Sage Clover Cypress Cedar Olive Aspen Birch Juniper Laurel Magnolia Lotus Camellia Dahlia Azalea Wisteria Peony Marigold Snowdrop Meadow Meadowlark Skylark Lark Wren Dove Swan Finch Fawn Faye Wisp Dew Breeze Rain Drizzle Snow Serein Seabreeze Seaglass Moonstone Sunstone Agate Alabaster Porcelain Linen Cashmere Chiffon Sienna Sepia Ochre Maroon Mauve Celadon Azure Cerulean Periwinkle Mint Ecru Solene Noelle Aurelia Elowen",
  "Minimal": "One Mono Line Form Arc Null Still Pure Plain Axis Dot True Soft North West Low High Base Neo Vale Alo Ari Avi Aro Avo Eno Eon Eko Ero Ivo Iri Iso Ion Ixo Omi Ora Oro Oso Umi Uno Uri Uki Vio Vea Voa Xio Xeo Xai Zio Zoa Zae Rho Ryo Rua Ren Rei Rue Asa Ash Ala Aki Aza Sio Seo Sia Nao Nio Nua Nox Nyx Nym Tio Teo Tao Tua Mio Miu Mae Moe Eli Elu Elo Olin Oren Ova Venn Koa Kio Kae Kyo Kai Lio Lia Lux Luma Miro Sora Nera Nero Nilo Lino Rilo Nemi Sumi",
  "Cyber": "Byte Neon Synth Circuit Matrix Vector Signal Hex Zero Pulse Data Node Chrome Ion Logic Proxy Code Shift Wave Static Net Runner Flux Glitch Mecha Volt Cyber Nexus Kernel Daemon Cache Stack Socket Quantum Binary Bit Packet Hash Token Keyframe Framebuffer Raster Render Shader Voxel Wireframe Holo Hyper Meta Fluxware Datastream Netlink Nullbyte Bitcrush Bitshift Waveform Oscillator Resonance Modem Terminal Console Script Patch Firmware Root Shell Grid Array Protocol Automata Android Cypher Crypton Cobalt Iridium Xenon Radon Argon Neonix Synthwave Datavoid Netghost Bytecore Hexwire Cryoware Voltix Zeronix Vectra Xybit Neura Optic Phosphor Laser Turing Pascal Zetta Exabyte Terabyte",
  "Dark": "Nyx Raven Onyx Dread Nocturne Ash Obsidian Black Hollow Night Umbra Noir Abyss Shade Eclipse Grim Hex Vanta Duskwyn Darken Sorrow Sable Cinder Storm Tenebra Nox Noire Mortis Umbriel Sombra Gloam Murk Ebon Coal Flint Charcoal Smog Smoke Soot Cobalt Indigo Midnight Duskfall Nightfall Moonless Blackthorn Darkwood Thorn Briar Hemlock Yew Nightshade Wolfsbane Wolfsong Wolfmoon Crowshade Corvus Jackdaw Magpie Rook Batshade Grave Crypt Catacomb Sepulcher Mausoleum Ruin Relic Rust Dust Cimmerian Hades Erebus Tartarus Lethe Styx Acheron Charon Moros Oizys Phobos Deimos Nadir Nullshade Voidborn Ashen Obscure Nightveil Duskborne",
  "Ancient": "Sumer Akkad Uruk Ur Lagash Eridu Kish Nippur Isin Larsa Mari Ebla Dilmun Meluhha Elam Susa Anshan Bactra Sogdia Merv Nisa Taxila Gandhara Persepolis Pasargadae Babylon Nineveh Ashur Nimrud Hattusa Ugarit Tyre Sidon Byblos Carthage Memphis Thebes Karnak Abydos Amarna Luxor Giza Saqqara Nubia Kush Meroe Axum Petra Palmyra Antioch Ephesus Miletus Pergamon Sparta Athens Corinth Delphi Argos Knossos Mycenae Troy Ilion Delos Rhodes Syracuse Ithaca Rome Latium Alba Ostia Pompeii Ravenna Aquileia Byzantion Tikal Calakmul Palenque Copan Chichen Teotihuacan Cusco Nazca Tiwanaku Lothal Harappa Mohenjo Sarnath Nalanda Pataliputra Dunhuang Luoyang ChangAn Xian Anyang Oracle Obelisk Stele Ziggurat Papyrus Cuneiform Hieroglyph Cartouche Dynasty Temple Relic Monolith Scroll Tablet Mosaic Amphora Forum Agora Atrium Basilica Citadel Acropolis Necropolis Sphinx Pharaon Satrap Hoplite Legion Consul Praetor Tribune Aurelian Hadrian Trajan Octavian Severus Cyrus Darius Xerxes Artaxerxes Croesus Hammurabi Sargon Naram Gilgamesh Enkidu Ashoka Chandragupta Menes Ramses Imhotep Akhenaten Hatshepsut Nefertiti Thutmose Khufu Khafre Djoser Qin Han Maurya Gupta Parthia Arsacid Sasanian",
  "Japanese": "Haru Yuki Sora Kaze Tsuki Hoshi Ren Aoi Nagi Riku Akira Kuro Shiro Hikari Yoru Yume Kumo Mizu Sakura Kaede Kohaku Nami Hinata Rei Asahi Asa Yami Akatsuki Yuugure Kasumi Shizuku Ame Yukiha Fuyuki Natsuki Fuyu Natsu Aki Hanami Hana Ume Momo Tsubaki Ayame Renge Yuzu Shion Ruri Aika Akane Kurenai Midori Ao Gin Kin Sumi Suna Ishi Iwa Mori Hayashi Ki Kiri Umi Minato Shima Taki Kawa Yama Sato Michi Yamaoka Kazan Hikaru Hotaru Tsubasa Tori Taka Hayate Raiden Arashi Kaminari Kage Kuroha Shiroha Kogane Kohana Kotori Yukari Hoshino Tsukino Mizuki Amane Itsuki Haruto Rento Satsuki Nozomi Mirai Ayato Kaito Raito Renji Seiji Taiki Tomo Yuito Yuuto Kaoru Akito Shun Jun Shu Ryu Ryo Kenta Sota Rina Yuna Hina",
  "Old Money": "Windsor Ashford Beaumont Cavendish Montclair Sterling Fairfax Whitmore Blackwood Sinclair Kingsley Laurent DeVere Hawthorne Langford Westbury Ellington Rosewood Kensington Wycliffe Winslow Redford Norwood Vale Abernathy Aldridge Alistair Amherst Arlington Arundel Astor Attwood Audley Bancroft Barlow Barrington Beckett Belgrave Bentley Berkley Blakely Bracken Bridgemont Brighton Bristow Bromley Brookfield Burlington Burton Caledon Carlton Carrington Chadwick Channing Chester Clarendon Clifton Coleridge Cotswold Cranford Cromwell Darcy Davenport Denholm Dorset Dunmore Eastwood Edgeworth Elmsworth Emerson Everleigh Farnsworth Fenwick Fitzroy Fletcher Foxley Grantham Greystone Hamilton Hartwell Haverford Hayward Heathcliff Highgrove Holbrook Huntington Huxley Loxley Marlowe Maxwell Middleton Millbrook Montgomery Montrose Northcott Northwick Oakley Pembroke Penrose Prescott Radcliffe Ravenscroft Richmond Rockwell Rothwell Rutland Sandhurst Selwyn Sherwood Somerset Southwell Stafford Stamford Stratford Sutton Thorne Warwick Waverley Wellington Westcott Wilton Winchester Woodford Yorke",
  "Mythic": "Aion Aether Ananke Atlas Aeolus Apollo Artemis Athena Ares Hermes Hera Hestia Demeter Dionysus Persephone Hecate Selene Eos Helios Nyx Gaia Rhea Themis Metis Styx Oceanus Tethys Hyperion Iapetus Prometheus Epimetheus Kronos Chiron Orpheus Eurydice Icarus Daedalus Theseus Perseus Andromeda Achilles Patroclus Odysseus Penelope Hector Ajax Argus Arion Bellerophon Pegasus Griffin Chimera Phoenix Hydra Cerberus Sphinx Gorgon Medusa Siren Nereid Naiad Dryad Sylph Titan Cyclops Kraken Leviathan Behemoth Basilisk Roc Simurgh Anzu Garuda Naga Kinnara Kirin Qilin Kitsune Tengu Ryujin Raijin Fujin Amaterasu Tsukuyomi Susanoo Izanagi Izanami Inari Odin Frigg Freya Freyr Tyr Thor Loki Baldr Heimdall Skadi Fenrir Jormungand Huginn Muninn Sleipnir Yggdrasil Asgard Midgard Vanaheim Alfheim Avalon Excalibur Merlin Morgana Galahad Lancelot Gawain Tristan Isolde Arthur Arawn Rhiannon Cerridwen Cernunnos Anubis Osiris Isis Horus Ra Thoth Bastet Sekhmet Ptah Khonsu MaAt Neith Enki Enlil Inanna Ishtar Marduk Tiamat Apsu Utu Nanna Anahita Mithra Arash Rostam Sohrab Zal Fereydun KayKavus",
  "Mysterious": "Enigma Whisper Secret Veil Hidden Mirage Oracle Cipher Unknown Silent Fog Phantom Riddle Hollow Wraith Arcane Obscura Omen Specter Mask Lurk Midnight Shroud Echo Abyssal Arcana Ciphered Cloak Covert Cryptic Dreamveil Duskwhisper Eidolon Esoteric Ethereal Faceless Fathom Foghorn Forgotten Fractal Glimmer Gossamer Hallow Haunt Hazeveil Hush Illusion Incognito Labyrinth Lantern Liminal Lock Lull Luminal Maze Memoir Murmur Nameless Nebulous Oblique Occult Opaque Orison Otherworld Pale Parallax Passage Phantasm Phosphene Portent Puzzle Quietus Ravel Remnant Reverie Runes Scry Seal Seeker Seer Seraph Shadowplay Shiver Silhouette Solstice Spectral Stasis Talisman Threshold Twilight Unseen Unspoken Unwritten Vagary Vault Vestige Veiled Vespera Wander Warden Wayfarer Whorl Wisp Woven",
  "OG": "Vex Zyn Raze Kyo Nox Zed Lux Ryn Vox Koi Ash Nyx Jett Ace Rio Ziv Kai Rex Zen Vyn Sol Zax Neo Lyn Aez Aex Aik Ais Aki Aox Arx Avy Axo Axy Axx Bex Byn Caz Cey Cix Cyx Dex Dox Dyr Eix Elx Enz Ery Evx Exo Eyz Fey Fyn Gex Gly Gyn Hax Hex Hyn Iax Iex Iko Iyx Jax Jex Jyn Kax Kex Kix Kyn Kyr Lax Lex Lix Lox Lyx Max Mex Mix Mox Myx Nax Nex Nix Nyz Oax Oex Oyx Pax Pex Pyx Qai Qex Qix Qyn Rax Rix Rox Rux Ryx Saz Sly Sox Syx Taz Tex Tix Tox Tyx Uax Uex Uyx Vax Vix Vyx Wax Wex Wyx Xae Xai Xal Xav Xaz Xel Xen Xev Xez Xio Xir Xiv Xor Xov Xoy Xur Xyn Xyr Xyz Yax Yex Yix Yox Yux Yva Yvx Zai Zay Zek Zel Zev Zey Zik Zim Zir Zix Zok Zor Zov Zox Zyr Zyx",
  "Lost Worlds": "Atlantis Lemuria Hyperborea Mu Thule Agartha Shambhala Ys Lyonesse ElDorado Aztlan Ophir Punt Vinland Avalon Arcadia Elysium Shangri Antillia Bimini Pangaea Gondwana Laurasia Doggerland Zealandia Sundaland Beringia Sahul Tethys Pantheon Avernus Aerilon Asterion Avaron Azuria Belthar Caelora Caldera Caligo Celestine Cindara Corvane Delmora Duskmere Eldoria Eldwyn Elyndor Embera Eremor Eryndor Faelorn Farhaven Frostmere Galanor Galdur Halcyra Heliora Ilyrion Iskaria Kaelorn Kaldara Kryos Lumeria Lysara Maelorn Meridia Mistral Morvane Myrion Nivara Norvane Obscuria Orinthia Orynth Palehaven Quivara Raventhorn Relicta Rivenmere Sablemoor Serevan Solmara Sylvaris Thalassa Thalorn Thren Valeora Valoria Vesperis Virelia Voidmere Wyrmhold Xandria Yloria Zephyra Zorath Lostrealm ForgottenEra FallenStar OldWorld LastEmpire SilentRuins SunkenCity AshenVale",
  "Dreamcore": "Dreamt Lucid Lullaby Lull Somnia Somnium Oneiros Morpheus Hypnos Slumber Sleepwalk Daydream Nightdream Reverie Mirage Pastel Softfocus Blurry Bloomfield Dandelion Starling Skylight Afterglow Aftersun Bluehour Goldenhour Duskline Dreamline Moonmilk Milkglass Velvetine Pearlveil Cloudveil Cloudnine Mistline Rainveil Windowlight Seaglow Driftwood Driftlight Hushlight Quietlight PaleSky FaintStar FadedFilm OldFilm Filmgrain Grainlight Snowglobe PaperMoon LostRoom EmptyHall LastTrain Nightbus Motellight SleepyTown Faraway Somewhere Nowhere Elsewhere Nostalgia Memorylane Mnemosyne Summerend Winterend Melancholy Saudade Halcyon EchoRoom Stillwater Glasswater Moonwater Silverlake Sundrift Solstice Slowtime Timeslip Dreamscape Liminalia",
  "Alien": "Xenon Xeno Zeta Zeth Zyra Zyran Xyra Xyron Xyven Xylos Xyther Xandor Xenor Xenaris Xenthos Xenova Xevron Xevris Zorion Zorak Zorven Zethor Zenthra Zynara Zyther Zyvex Zypher Veyron Veyra Velox Virex Vyris Vyrn Vortexa Kryon Kryos Kryven Klyron Klyra Kairon Kaivex Kelvar Kethos Kovan Kovax Korven Koryx Nyron Nyris Nyral Noxar Novera Novax Nerion Nevox Nevrin Oryx Oryon Orvex Orzath Qyron Qyrex Qyra Quorix Quasarion Rhyx Rhyron Raxor Raxen Rivenox Saryx Saevor Syron Sylix Sythra Taryx Taevor Tyron Tyrax Theryx Uryon Uvex Ulyx Vael Vaxor Vexaris Vexon Vorax Vorion Wyrion Wexar Yxora Yxen Yzara Aevon Aexis Avarix Azyron Aerox Arvex Astryx Azuron Eryx Elyx Exor Exion Exaris Ilyx Ivarix Ionex Irion Isovex Ozone Pulsarix Chronex Nanox Astravax",
  "Mine": ""
};
const key = 'nickprovider-v2';
let data = {};
try { data = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
let history = Array.isArray(data.history) ? data.history : [];
let saved = Array.isArray(data.favorites) ? data.favorites : [];
// Keep an independent, case-insensitive record; clearing History never clears it.
const normalizeNick = name => String(name).toLowerCase();
const seen = new Set([
  ...(Array.isArray(data.seen) ? data.seen : []), ...history, ...saved
].filter(name => typeof name === 'string').map(normalizeNick));
let current = '', tab = 'history', timer;
const renamedStyles = { Luxury: 'Ancient', Funny: 'Mythic' };
let selected = new Set((Array.isArray(data.cats) ? data.cats : ['Cosmos', 'Philosophy']).map(s => renamedStyles[s] || s).filter(s => Object.hasOwn(words, s)));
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
  try {
    const latest = JSON.parse(localStorage.getItem(key)) || {};
    for (const list of [latest.seen, latest.history, latest.favorites]) {
      if (Array.isArray(list)) list.filter(n => typeof n === 'string').forEach(n => seen.add(normalizeNick(n)));
    }
  } catch {}
  data = { ...data, history, favorites: saved, seen: [...seen], cats: [...selected],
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
// Random search first; an exhaustive fallback avoids false exhaustion.
function uniqueNick(pool, count, numbers, caps, used) {
  const format = (base, suffix = '') => {
    const name = base + suffix;
    return caps ? name.toUpperCase() : name;
  };
  const title = w => w[0].toUpperCase() + w.slice(1);
  const isNew = name => !used.has(normalizeNick(name));
  for (let attempt = 0; attempt < 64; attempt++) {
    let available = [...pool], base = '';
    for (let i = 0; i < count; i++) {
      if (!available.length) available = [...pool];
      base += title(available.splice(Math.floor(Math.random() * available.length), 1)[0]);
    }
    const name = format(base, numbers ? Math.floor(Math.random() * 90) + 10 : '');
    if (isNew(name)) return name;
  }
  function search(base, depth, available) {
    if (depth === count) {
      if (!numbers) {
        const name = format(base);
        return isNew(name) ? name : null;
      }
      const start = Math.floor(Math.random() * 90);
      for (let i = 0; i < 90; i++) {
        const name = format(base, 10 + (start + i) % 90);
        if (isNew(name)) return name;
      }
      return null;
    }
    if (!available.length) available = pool;
    const start = Math.floor(Math.random() * available.length);
    for (let i = 0; i < available.length; i++) {
      const index = (start + i) % available.length;
      const result = search(base + title(available[index]), depth + 1,
        available.filter((_, j) => j !== index));
      if (result !== null) return result;
    }
    return null;
  }
  return search('', 0, pool);
}
function generate() {
  const pool = [...new Map([...selected].flatMap(s => s === 'Mine' ? customWords() : (words[s] || '').split(' ').filter(Boolean)).map(w => [w.toLowerCase(), w])).values()];
  if (!pool.length) return notify('Choose a style or add your own words.');
  // Include names generated in other tabs before choosing a new one.
  try {
    const latest = JSON.parse(localStorage.getItem(key)) || {};
    for (const list of [latest.seen, latest.history, latest.favorites]) {
      if (Array.isArray(list)) list.filter(n => typeof n === 'string').forEach(n => seen.add(normalizeNick(n)));
    }
  } catch {}
  const name = uniqueNick(pool, wordCount(), $('numbers').checked, $('caps').checked, seen);
  if (name === null) return notify('No new nicknames. Add styles, words or numbers.');
  seen.add(normalizeNick(name));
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
