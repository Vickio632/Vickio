import * as THREE from 'three';

// --- PERSISTENT COIN & UNLOCK SYSTEM ---
let coins = Number(localStorage.getItem('neon_coins') || 0);
let unlocked = JSON.parse(
  localStorage.getItem('neon_unlocked') || '["p0","p1","s0","s1","m0","b0"]'
);

function saveProgress() {
  localStorage.setItem('neon_coins', coins);
  localStorage.setItem('neon_unlocked', JSON.stringify(unlocked));
  document.getElementById('menu-coins').innerText = coins;
  document.getElementById('hud-coins').innerText = coins;
}

function addCoins(amount) {
  coins += amount;
  saveProgress();
}

// --- COMPLETE ARSENAL ---
const PRIMARIES = [
  { id: 'p0', cost: 0, name: 'ASSAULT RIFLE', dmg: 26, rate: 110, mag: 30, spread: 0.015, auto: true, type: 'hitscan', color: 0x00ffcc },
  { id: 'p1', cost: 0, name: 'AK-47 HEAVY', dmg: 36, rate: 145, mag: 28, spread: 0.022, auto: true, type: 'hitscan', color: 0xf59e0b },
  { id: 'p2', cost: 50, name: 'SUBMACHINE GUN', dmg: 19, rate: 70, mag: 35, spread: 0.03, auto: true, type: 'hitscan', color: 0x38bdf8 },
  { id: 'p3', cost: 75, name: 'TACTICAL SHOTGUN', dmg: 18, rate: 650, mag: 8, spread: 0.08, pellets: 7, auto: false, type: 'shotgun', color: 0xf97316 },
  { id: 'p4', cost: 100, name: 'RAIL SNIPER', dmg: 115, rate: 850, mag: 5, spread: 0.001, auto: false, type: 'hitscan', sniper: true, color: 0x60a5fa },
  { id: 'p5', cost: 150, name: 'MINIGUN', dmg: 17, rate: 55, mag: 100, spread: 0.04, auto: true, type: 'hitscan', color: 0xef4444 },
  { id: 'p6', cost: 200, name: 'ROCKET LAUNCHER', dmg: 130, rate: 900, mag: 4, spread: 0.01, auto: false, type: 'rocket', color: 0xff2a6d },
  { id: 'p7', cost: 250, name: 'FLAMETHROWER', dmg: 14, rate: 50, mag: 80, spread: 0.09, range: 18, auto: true, type: 'hitscan', color: 0xfb923c },
  { id: 'p8', cost: 300, name: 'ENERGY RIFLE', dmg: 45, rate: 260, mag: 999, spread: 0.005, auto: true, type: 'hitscan', color: 0xa855f7 },
  { id: 'p9', cost: 350, name: 'COMPOUND BOW', dmg: 95, rate: 600, mag: 12, spread: 0.003, auto: false, type: 'hitscan', color: 0x10b981 }
];

const SECONDARIES = [
  { id: 's0', cost: 0, name: 'HANDGUN', dmg: 25, rate: 180, mag: 15, spread: 0.012, auto: false, type: 'hitscan', color: 0xe2e8f0 },
  { id: 's1', cost: 0, name: 'HEAVY REVOLVER', dmg: 65, rate: 450, mag: 6, spread: 0.006, auto: false, type: 'hitscan', color: 0xfacc15 },
  { id: 's2', cost: 50, name: 'TEC-9 AUTO', dmg: 18, rate: 80, mag: 24, spread: 0.035, auto: true, type: 'hitscan', color: 0x38bdf8 },
  { id: 's3', cost: 100, name: 'ENERGY PISTOL', dmg: 24, rate: 120, mag: 20, spread: 0.01, auto: true, type: 'hitscan', color: 0xc084fc },
  { id: 's4', cost: 125, name: 'SAWED-OFF SHAWTY', dmg: 16, rate: 550, mag: 2, spread: 0.11, pellets: 8, auto: false, type: 'shotgun', color: 0xfb7185 },
  { id: 's5', cost: 150, name: 'PAINTBALL GUN', dmg: 22, rate: 110, mag: 40, spread: 0.025, auto: true, type: 'hitscan', color: 0x4ade80 }
];

const MELEES = [
  { id: 'm0', cost: 0, name: 'KARAMBIT', dmg: 75, rate: 300, range: 5.5, dashBoost: 38, type: 'melee', color: 0x00ffcc },
  { id: 'm1', cost: 75, name: 'KATANA', dmg: 95, rate: 450, range: 8.0, dashBoost: 32, type: 'melee', color: 0xf43f5e },
  { id: 'm2', cost: 150, name: 'PLASMA SCYTHE', dmg: 110, rate: 550, range: 9.0, dashBoost: 42, type: 'melee', color: 0xa855f7 },
  { id: 'm3', cost: 200, name: 'WAR AXE', dmg: 125, rate: 650, range: 6.5, dashBoost: 24, type: 'melee', color: 0xf59e0b }
];

const BOMBS = [
  { id: 'b0', cost: 0, name: 'FRAG GRENADE', dmg: 135, rate: 1200, mag: 3, bombType: 'frag', type: 'bomb', color: 0xef4444 },
  { id: 'b1', cost: 50, name: 'FLASHBANG', dmg: 25, rate: 1200, mag: 3, bombType: 'flash', type: 'bomb', color: 0xffffff },
  { id: 'b2', cost: 50, name: 'SMOKE BOMB', dmg: 15, rate: 1200, mag: 3, bombType: 'smoke', type: 'bomb', color: 0x94a3b8 },
  { id: 'b3', cost: 125, name: 'SHURIKEN VOLLEY', dmg: 55, rate: 400, mag: 12, bombType: 'shuriken', type: 'bomb', color: 0x38bdf8 }
];

function populateSelects() {
  const configs = [
    { el: 'primary-select', list: PRIMARIES },
    { el: 'secondary-select', list: SECONDARIES },
    { el: 'melee-select', list: MELEES },
    { el: 'bomb-select', list: BOMBS }
  ];
  for (const cfg of configs) {
    const sel = document.getElementById(cfg.el);
    const prev = sel.value || 0;
    sel.innerHTML = '';
    cfg.list.forEach((item, idx) => {
      const isOwned = unlocked.includes(item.id);
      const opt = document.createElement('option');
      opt.value = idx;
      opt.text = isOwned ? item.name : `LOCKED: ${item.name} (${item.cost})`;
      sel.appendChild(opt);
    });
    sel.value = prev;
  }
  checkSelectedLocks();
}

let pendingUnlock = null;

function checkSelectedLocks() {
  const checks = [
    PRIMARIES[document.getElementById('primary-select').value],
    SECONDARIES[document.getElementById('secondary-select').value],
    MELEES[document.getElementById('melee-select').value],
    BOMBS[document.getElementById('bomb-select').value]
  ];
  const lockedItem = checks.find((item) => !unlocked.includes(item.id));
  const unlockBtn = document.getElementById('unlock-btn');
  const playBtn = document.getElementById('play-btn');

  if (lockedItem) {
    pendingUnlock = lockedItem;
    unlockBtn.style.display = 'inline-block';
    unlockBtn.innerText = `UNLOCK ${lockedItem.name} (${lockedItem.cost} COINS)`;
    playBtn.style.opacity = '0.4';
    playBtn.disabled = true;
  } else {
    pendingUnlock = null;
    unlockBtn.style.display = 'none';
    playBtn.style.opacity = '1';
    playBtn.disabled = false;
  }
}

['primary-select', 'secondary-select', 'melee-select', 'bomb-select'].forEach((id) => {
  document.getElementById(id).addEventListener('change', checkSelectedLocks);
});

document.getElementById('unlock-btn').addEventListener('click', () => {
  if (!pendingUnlock) return;
  if (coins >= pendingUnlock.cost) {
    coins -= pendingUnlock.cost;
    unlocked.push(pendingUnlock.id);
    saveProgress();
    populateSelects();
  } else {
    alert(`Need ${pendingUnlock.cost} coins! Get kills (+25 coins each).`);
  }
});

saveProgress();
populateSelects();
// --- THREE.JS SCENE & MAPS ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.rotation.order = 'YXZ';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x222838, 1.3));
const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
dirLight.position.set(40, 80, 30);
scene.add(dirLight);

const mapGroup = new THREE.Group();
scene.add(mapGroup);

function addBlock(x, y, z, w, h, d, color, edgeColor) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.5
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);

  if (edgeColor) {
    const edges = new THREE.EdgesGeometry(geo);
    const lineMat = new THREE.LineBasicMaterial({ color: edgeColor });
    mesh.add(new THREE.LineSegments(edges, lineMat));
  }
  mapGroup.add(mesh);
}

function buildMap(type) {
  while (mapGroup.children.length > 0) {
    mapGroup.remove(mapGroup.children);
  }

  const floorColors = {
    block: 0x161c2e,
    city: 0x10131a,
    beach: 0xd9b97e,
    temple: 0x2b2623
  };
  const skyColors = {
    block: 0x0b0e17,
    city: 0x070912,
    beach: 0x56ccf2,
    temple: 0x1c1613
  };

  scene.background = new THREE.Color(skyColors[type]);
  scene.fog = new THREE.FogExp2(skyColors[type], 0.01);

  const floorGeo = new THREE.PlaneGeometry(160, 160);
  const floorMat = new THREE.MeshStandardMaterial({
    color: floorColors[type]
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  mapGroup.add(floor);

  addBlock(0, 8, -80, 160, 16, 2, 0x111624, 0xff2a6d);
  addBlock(0, 8, 80, 160, 16, 2, 0x111624, 0xff2a6d);
  addBlock(-80, 8, 0, 2, 16, 160, 0x111624, 0xff2a6d);
  addBlock(80, 8, 0, 2, 16, 160, 0x111624, 0xff2a6d);

  if (type === 'block') {
    mapGroup.add(new THREE.GridHelper(160, 40, 0x00ffcc, 0x1f293d));
    addBlock(0, 3, 0, 14, 6, 14, 0xfacc15, 0xffffff);
    addBlock(-25, 2, -25, 10, 4, 10, 0x3b82f6, 0x00ffcc);
    addBlock(25, 2, 25, 10, 4, 10, 0xef4444, 0x00ffcc);
  } else if (type === 'city') {
    addBlock(-24, 12, -24, 14, 24, 14, 0x1e293b, 0x38bdf8);
    addBlock(24, 15, -24, 14, 30, 14, 0x1e293b, 0xf43f5e);
    addBlock(0, 1.5, 0, 26, 3, 8, 0x334155, 0x00ffcc);
  } else if (type === 'beach') {
    addBlock(0, 0.1, -55, 160, 0.2, 50, 0x0284c7, null);
    addBlock(-20, 2, 10, 10, 4, 8, 0xb45309, 0xfef08a);
    addBlock(22, 2, -5, 10, 4, 8, 0xb45309, 0xfef08a);
  } else if (type === 'temple') {
    addBlock(0, 2, 0, 24, 4, 24, 0x57534e, 0xf59e0b);
    addBlock(0, 5, 0, 14, 2, 14, 0x44403c, 0xf59e0b);
  }
}

// --- SERVERLESS WEBRTC MULTIPLAYER (PEERJS) ---
let gameMode = 'bots';
let peer = null;
let connections = [];
const remotePlayers = {};

document.getElementById('mode-bots').addEventListener('click', () => {
  gameMode = 'bots';
  document.getElementById('mode-bots').classList.add('active');
  document.getElementById('mode-p2p').classList.remove('active');
  document.getElementById('p2p-controls').style.display = 'none';
});

document.getElementById('mode-p2p').addEventListener('click', () => {
  gameMode = 'p2p';
  document.getElementById('mode-p2p').classList.add('active');
  document.getElementById('mode-bots').classList.remove('active');
  document.getElementById('p2p-controls').style.display = 'flex';
});

function genCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let res = '';
  for (let i = 0; i < 4; i++) {
    res += chars[Math.floor(Math.random() * chars.length)];
  }
  return res;
}

function setupConnection(conn) {
  conn.on('open', () => {
    connections.push(conn);
    const count = connections.length;
    document.getElementById('net-status').innerText =
      `Connected! (${count} player(s))`;
    document.getElementById('players-online').innerText =
      `${count + 1} ONLINE`;

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 2.7, 1.5),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0369a1
      })
    );
    scene.add(mesh);
    remotePlayers[conn.peer] = { mesh, conn };
  });

  conn.on('data', (data) => {
    const rp = remotePlayers[conn.peer];
    if (!rp) return;

    if (data.type === 'move') {
      rp.mesh.position.set(data.x, data.y - 1.15, data.z);
      rp.mesh.rotation.y = data.yaw;
    } else if (data.type === 'hit') {
      takeDamage(data.dmg, conn);
    } else if (data.type === 'kill_credit') {
      player.kills++;
      addCoins(25);
      updateHUD();
    }
  });

  conn.on('close', () => {
    if (remotePlayers[conn.peer]) {
      scene.remove(remotePlayers[conn.peer].mesh);
      delete remotePlayers[conn.peer];
    }
    connections = connections.filter((c) => c !== conn);
    document.getElementById('players-online').innerText =
      `${connections.length + 1} ONLINE`;
  });
}

document.getElementById('host-btn').addEventListener('click', () => {
  const code = genCode();
  document.getElementById('my-room-code').innerText = `CODE: ${code}`;
  document.getElementById('net-status').innerText = 'Creating room...';
  if (peer) peer.destroy();

  peer = new Peer('NEONARENA-' + code);
  peer.on('open', () => {
    document.getElementById('net-status').innerText =
      `Room Ready! Share code ${code}`;
  });
  peer.on('connection', (conn) => setupConnection(conn));
  peer.on('error', (err) => {
    document.getElementById('net-status').innerText =
      'Network error: ' + err.type;
  });
});

document.getElementById('join-btn').addEventListener('click', () => {
  const input = document.getElementById('join-code-input');
  const code = input.value.trim().toUpperCase();
  if (!code) return;
  document.getElementById('net-status').innerText = `Joining ${code}...`;
  if (peer) peer.destroy();

  peer = new Peer();
  peer.on('open', () => {
    const conn = peer.connect('NEONARENA-' + code);
    setupConnection(conn);
  });
  peer.on('error', (err) => {
    document.getElementById('net-status').innerText =
      'Could not join: ' + err.type;
  });
});

function broadcast(payload) {
  for (const c of connections) {
    if (c.open) c.send(payload);
  }
}
// --- VIEWMODEL & PLAYER ---
const weaponGroup = new THREE.Group();
camera.add(weaponGroup);
scene.add(camera);

const gunMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.14, 0.16, 0.65),
  new THREE.MeshStandardMaterial({ color: 0x1e293b })
);
const gunNeon = new THREE.Mesh(
  new THREE.BoxGeometry(0.15, 0.04, 0.66),
  new THREE.MeshBasicMaterial({ color: 0x00ffcc })
);
gunNeon.position.y = 0.04;
weaponGroup.add(gunMesh, gunNeon);
weaponGroup.position.set(0.32, -0.26, -0.5);

let isPlaying = false;
let loadout = [];
let activeSlot = 0;
let lastShot = 0;
let isFiring = false;
let isScoped = false;
let isReloading = false;

const player = {
  pos: new THREE.Vector3(0, 2.5, 55),
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  jumps: 0,
  dashEnergy: 100,
  health: 100,
  kills: 0
};

function takeDamage(amount, attackerConn) {
  player.health -= amount;
  const dmgEl = document.getElementById('damage-overlay');
  dmgEl.style.opacity = '1';
  setTimeout(() => {
    dmgEl.style.opacity = '0';
  }, 150);

  if (player.health <= 0) {
    player.health = 100;
    player.pos.set(
      (Math.random() - 0.5) * 100,
      2.5,
      (Math.random() - 0.5) * 100
    );
    if (attackerConn && attackerConn.open) {
      attackerConn.send({ type: 'kill_credit' });
    }
  }
  updateHUD();
}

function startGame() {
  const mapVal = document.getElementById('map-select').value;
  buildMap(mapVal);

  bots.forEach((b) => scene.remove(b.mesh));
  bots.length = 0;
  if (gameMode === 'bots') {
    for (let i = 0; i < 7; i++) spawnBot();
    document.getElementById('players-online').innerText = '7 BOTS';
  } else {
    document.getElementById('players-online').innerText =
      `${connections.length + 1} ONLINE`;
  }

  const pIdx = document.getElementById('primary-select').value;
  const sIdx = document.getElementById('secondary-select').value;
  const mIdx = document.getElementById('melee-select').value;
  const bIdx = document.getElementById('bomb-select').value;

  const p = { ...PRIMARIES[pIdx] };
  const s = { ...SECONDARIES[sIdx] };
  const m = { ...MELEES[mIdx], mag: 'INF' };
  const b = { ...BOMBS[bIdx] };

  p.ammo = p.mag;
  s.ammo = s.mag;
  m.ammo = 'INF';
  b.ammo = b.mag;

  loadout = [p, s, m, b];
  selectSlot(0);

  document.getElementById('overlay').style.display = 'none';
  document.getElementById('hud').style.display = 'block';
  isPlaying = true;
}

document.getElementById('play-btn').addEventListener('click', startGame);
document.getElementById('menu-btn').addEventListener('click', () => {
  isPlaying = false;
  isFiring = false;
  setScope(false);
  populateSelects();
  document.getElementById('hud').style.display = 'none';
  document.getElementById('overlay').style.display = 'flex';
});

function selectSlot(slot) {
  if (isReloading) return;
  activeSlot = slot;
  const w = loadout[activeSlot];
  gunNeon.material.color.setHex(w.color);
  document.querySelectorAll('.slot-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === slot);
  });
  setScope(false);
  updateHUD();
}

document.querySelectorAll('.slot-btn').forEach((btn) => {
  btn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    selectSlot(Number(btn.dataset.slot));
  });
  btn.addEventListener('click', () => {
    selectSlot(Number(btn.dataset.slot));
  });
});

function setScope(active) {
  const w = loadout[activeSlot];
  isScoped = active && w && w.sniper;
  camera.fov = isScoped ? 28 : 75;
  camera.updateProjectionMatrix();
  const scopeEl = document.getElementById('scope-overlay');
  scopeEl.style.display = isScoped ? 'block' : 'none';
  weaponGroup.visible = !isScoped;
}

function updateHUD() {
  const w = loadout[activeSlot];
  if (!w) return;
  document.getElementById('weapon-name').innerText = w.name;
  document.getElementById('ammo-val').innerText =
    w.ammo === 'INF' ? 'INF' : `${w.ammo} / ${w.mag}`;
  document.getElementById('kills-val').innerText = player.kills;
  document.getElementById('health-val').innerText =
    Math.max(0, Math.ceil(player.health));
  document.getElementById('hud-coins').innerText = coins;
}

// --- MULTI-TOUCH CONTROLS ---
const joyInput = { x: 0, y: 0 };
const joyZone = document.getElementById('joystick-zone');
const joyStick = document.getElementById('joystick-stick');
let joyTouchId = null;

joyZone.addEventListener('touchstart', (e) => {
  e.preventDefault();
  const t = e.changedTouches;
  joyTouchId = t.identifier;
  updateJoystick(t);
});

joyZone.addEventListener('touchmove', (e) => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === joyTouchId) updateJoystick(t);
  }
});

joyZone.addEventListener('touchend', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === joyTouchId) {
      joyTouchId = null;
      joyInput.x = 0;
      joyInput.y = 0;
      joyStick.style.transform = 'translate(0px, 0px)';
    }
  }
});

function updateJoystick(touch) {
  const rect = joyZone.getBoundingClientRect();
  let dx = touch.clientX - (rect.left + rect.width / 2);
  let dy = touch.clientY - (rect.top + rect.height / 2);
  const dist = Math.hypot(dx, dy);
  if (dist > 45) {
    dx = (dx / dist) * 45;
    dy = (dy / dist) * 45;
  }
  joyStick.style.transform = `translate(${dx}px, ${dy}px)`;
  joyInput.x = dx / 45;
  joyInput.y = -dy / 45;
}

const lookZone = document.getElementById('look-zone');
let lookTouchId = null;
let lastLookX = 0;
let lastLookY = 0;

lookZone.addEventListener('touchstart', (e) => {
  e.preventDefault();
  const t = e.changedTouches;
  lookTouchId = t.identifier;
  lastLookX = t.clientX;
  lastLookY = t.clientY;
});

lookZone.addEventListener('touchmove', (e) => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === lookTouchId) {
      const sens = isScoped ? 0.002 : 0.0055;
      player.yaw -= (t.clientX - lastLookX) * sens;
      player.pitch = THREE.MathUtils.clamp(
        player.pitch - (t.clientY - lastLookY) * sens,
        -1.45,
        1.45
      );
      lastLookX = t.clientX;
      lastLookY = t.clientY;
    }
  }
});

lookZone.addEventListener('touchend', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === lookTouchId) lookTouchId = null;
  }
});

function bindBtn(id, onDown, onUp) {
  const el = document.getElementById(id);
  el.addEventListener('touchstart', (e) => {
    e.preventDefault();
    onDown();
  });
  el.addEventListener('mousedown', onDown);
  if (onUp) {
    el.addEventListener('touchend', (e) => {
      e.preventDefault();
      onUp();
    });
    el.addEventListener('mouseup', onUp);
  }
}

bindBtn(
  'btn-shoot',
  () => {
    isFiring = true;
    fireWeapon();
  },
  () => {
    isFiring = false;
  }
);

bindBtn('btn-jump', () => {
  if (player.jumps < 2) {
    player.vel.y = 14;
    player.jumps++;
  }
});

bindBtn('btn-dash', () => {
  if (player.dashEnergy < 30) return;
  player.dashEnergy -= 30;
  const boost = loadout[activeSlot]?.dashBoost || 30;
  const fwd = new THREE.Vector3(0, 0, -1).applyAxisAngle(
    new THREE.Vector3(0, 1, 0),
    player.yaw
  );
  player.vel.addScaledVector(fwd, boost);
});

bindBtn('btn-scope', () => setScope(!isScoped));
bindBtn('btn-reload', () => reloadWeapon());

function reloadWeapon() {
  const w = loadout[activeSlot];
  if (!w || w.ammo === 'INF' || w.ammo === w.mag || isReloading) return;
  isReloading = true;
  document.getElementById('ammo-val').innerText = 'RELOAD...';
  setTimeout(() => {
    w.ammo = w.mag;
    isReloading = false;
    updateHUD();
  }, 850);
}
// --- BOTS & COMBAT ---
const bots = [];
const botGeo = new THREE.BoxGeometry(1.5, 2.7, 1.5);

function spawnBot() {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xff2a6d,
    emissive: 0x3b0414
  });
  const mesh = new THREE.Mesh(botGeo, mat);
  const a = Math.random() * Math.PI * 2;
  const d = 22 + Math.random() * 45;
  mesh.position.set(Math.cos(a) * d, 1.35, Math.sin(a) * d);
  scene.add(mesh);

  bots.push({
    mesh,
    hp: 100,
    speed: 6 + Math.random() * 4,
    dir: 1,
    timer: 0,
    stunned: 0
  });
}

function showHit() {
  const hm = document.getElementById('hitmarker');
  hm.style.opacity = '1';
  setTimeout(() => {
    hm.style.opacity = '0';
  }, 90);
}

function damageBot(bot, dmg) {
  bot.hp -= dmg;
  showHit();
  if (bot.hp <= 0) {
    scene.remove(bot.mesh);
    const idx = bots.indexOf(bot);
    if (idx > -1) bots.splice(idx, 1);
    player.kills++;
    addCoins(25);
    updateHUD();
    if (gameMode === 'bots') {
      setTimeout(spawnBot, 900);
    }
  }
}

const tracers = [];
const projectiles = [];
const raycaster = new THREE.Raycaster();

function addTracer(start, end, color) {
  const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
  const mat = new THREE.LineBasicMaterial({ color });
  const line = new THREE.Line(geo, mat);
  scene.add(line);
  tracers.push({ line, life: 0.12 });
}

function fireWeapon() {
  if (!isPlaying || isReloading) return;
  const w = loadout[activeSlot];
  const now = performance.now();
  if (now - lastShot < w.rate) return;

  if (w.ammo !== 'INF' && w.ammo <= 0) {
    reloadWeapon();
    return;
  }

  lastShot = now;
  if (w.ammo !== 'INF') w.ammo--;
  updateHUD();

  weaponGroup.position.z = -0.34;
  const muzzle = new THREE.Vector3();
  weaponGroup.getWorldPosition(muzzle);

  const remoteMeshes = Object.values(remotePlayers).map((r) => r.mesh);
  const allTargets = [...bots.map((b) => b.mesh), ...remoteMeshes];

  if (w.type === 'melee') {
    weaponGroup.rotation.x = -0.9;
    for (let i = bots.length - 1; i >= 0; i--) {
      const dist = player.pos.distanceTo(bots[i].mesh.position);
      if (dist <= w.range) {
        damageBot(bots[i], w.dmg);
      }
    }
    for (const rp of Object.values(remotePlayers)) {
      const dist = player.pos.distanceTo(rp.mesh.position);
      if (dist <= w.range) {
        showHit();
        rp.conn.send({ type: 'hit', dmg: w.dmg });
      }
    }
    return;
  }

  if (w.type === 'hitscan' || w.type === 'shotgun') {
    const count = w.pellets || 1;
    const maxRange = w.range || 140;

    for (let p = 0; p < count; p++) {
      const sx = (Math.random() - 0.5) * w.spread;
      const sy = (Math.random() - 0.5) * w.spread;
      raycaster.setFromCamera(new THREE.Vector2(sx, sy), camera);

      const hits = raycaster.intersectObjects(allTargets, false);
      let end = raycaster.ray.origin
        .clone()
        .addScaledVector(raycaster.ray.direction, maxRange);

      if (hits.length > 0 && hits.distance <= maxRange) {
        end = hits.point;
        const hitBot = bots.find((b) => b.mesh === hits.object);
        if (hitBot) damageBot(hitBot, w.dmg);

        const hitRemote = Object.values(remotePlayers).find(
          (r) => r.mesh === hits.object
        );
        if (hitRemote) {
          showHit();
          hitRemote.conn.send({ type: 'hit', dmg: w.dmg });
        }
      }
      addTracer(muzzle, end, w.color);
    }
  } else if (w.type === 'rocket' || w.type === 'bomb') {
    raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 8, 8),
      new THREE.MeshBasicMaterial({ color: w.color })
    );
    mesh.position.copy(muzzle);
    scene.add(mesh);

    let speed = 32;
    if (w.type === 'rocket') speed = 52;
    else if (w.bombType === 'shuriken') speed = 65;

    const vel = raycaster.ray.direction.clone().multiplyScalar(speed);
    const isArcBomb = w.type === 'bomb' && w.bombType !== 'shuriken';
    if (isArcBomb) vel.y += 6;

    projectiles.push({
      mesh,
      vel,
      gravity: isArcBomb ? 24 : 0,
      dmg: w.dmg,
      bombType: w.bombType || 'rocket',
      life: 2.5
    });
  }

  if (w.ammo === 0) reloadWeapon();
}

// --- MAIN LOOP ---
let prevTime = performance.now();
let syncTimer = 0;

function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min((now - prevTime) / 1000, 0.05);
  prevTime = now;

  if (isPlaying) {
    if (isFiring && loadout[activeSlot]?.auto) {
      fireWeapon();
    }

    weaponGroup.position.z += (-0.5 - weaponGroup.position.z) * 15 * dt;
    weaponGroup.rotation.x += (0 - weaponGroup.rotation.x) * 12 * dt;

    player.dashEnergy = Math.min(100, player.dashEnergy + 20 * dt);
    document.getElementById('dash-bar').style.width =
      player.dashEnergy + '%';

    camera.rotation.y = player.yaw;
    camera.rotation.x = player.pitch;

    const upAxis = new THREE.Vector3(0, 1, 0);
    const fwd = new THREE.Vector3(0, 0, -1).applyAxisAngle(
      upAxis,
      player.yaw
    );
    const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(
      upAxis,
      player.yaw
    );
    const move = new THREE.Vector3()
      .addScaledVector(fwd, joyInput.y)
      .addScaledVector(right, joyInput.x);

    player.vel.x += (move.x * 16 - player.vel.x) * 10 * dt;
    player.vel.z += (move.z * 16 - player.vel.z) * 10 * dt;
    player.vel.y -= 34 * dt;

    player.pos.addScaledVector(player.vel, dt);
    player.pos.x = THREE.MathUtils.clamp(player.pos.x, -77, 77);
    player.pos.z = THREE.MathUtils.clamp(player.pos.z, -77, 77);

    if (player.pos.y <= 2.5) {
      player.pos.y = 2.5;
      player.vel.y = 0;
      player.jumps = 0;
    }
    camera.position.copy(player.pos);

    syncTimer += dt;
    if (gameMode === 'p2p' && syncTimer >= 0.05) {
      syncTimer = 0;
      broadcast({
        type: 'move',
        x: player.pos.x,
        y: player.pos.y,
        z: player.pos.z,
        yaw: player.yaw
      });
    }

    for (const bot of bots) {
      if (bot.stunned > 0) {
        bot.stunned -= dt;
        continue;
      }
      bot.timer -= dt;
      if (bot.timer <= 0) {
        bot.dir *= -1;
        bot.timer = 1.4;
      }

      const toP = new THREE.Vector3().subVectors(
        player.pos,
        bot.mesh.position
      );
      toP.y = 0;
      const dist = toP.length();
      toP.normalize();

      const strafe = new THREE.Vector3(-toP.z, 0, toP.x).multiplyScalar(
        bot.dir
      );
      const step = toP
        .multiplyScalar(dist > 14 ? 0.5 : -0.2)
        .add(strafe)
        .normalize();

      bot.mesh.position.addScaledVector(step, bot.speed * dt);
      bot.mesh.lookAt(player.pos.x, bot.mesh.position.y, player.pos.z);
    }

    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      p.vel.y -= p.gravity * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.life -= dt;

      let hit = p.life <= 0 || p.mesh.position.y <= 0.2;
      for (const b of bots) {
        if (p.mesh.position.distanceTo(b.mesh.position) < 2.2) hit = true;
      }
      for (const rp of Object.values(remotePlayers)) {
        if (p.mesh.position.distanceTo(rp.mesh.position) < 2.2) hit = true;
      }

      if (hit) {
        if (p.bombType === 'flash') {
          const fl = document.getElementById('flash-overlay');
          fl.style.opacity = '0.75';
          setTimeout(() => {
            fl.style.opacity = '0';
          }, 120);
        }

        const radius = p.bombType === 'shuriken' ? 3.5 : 11;
        for (let j = bots.length - 1; j >= 0; j--) {
          const d = p.mesh.position.distanceTo(bots[j].mesh.position);
          if (d < radius) {
            if (p.bombType === 'flash' || p.bombType === 'smoke') {
              bots[j].stunned = 3.0;
            }
            damageBot(bots[j], p.dmg * (1 - d / radius));
          }
        }

        for (const rp of Object.values(remotePlayers)) {
          const d = p.mesh.position.distanceTo(rp.mesh.position);
          if (d < radius) {
            showHit();
            const splash = Math.round(p.dmg * (1 - d / radius));
            rp.conn.send({ type: 'hit', dmg: splash });
          }
        }

        scene.remove(p.mesh);
        projectiles.splice(i, 1);
      }
    }

    for (let i = tracers.length - 1; i >= 0; i--) {
      tracers[i].life -= dt;
      if (tracers[i].life <= 0) {
        scene.remove(tracers[i].line);
        tracers.splice(i, 1);
      }
    }
  }

  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
