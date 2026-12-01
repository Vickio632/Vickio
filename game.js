import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

// --- SCENE & RENDERER ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0e17);
scene.fog = new THREE.FogExp2(0x0b0e17, 0.012);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// --- LIGHTING ---
const hemiLight = new THREE.HemisphereLight(0x88ccff, 0x111625, 1.1);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
dirLight.position.set(40, 80, 30);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
scene.add(dirLight);

// --- ARENA & OBSTACLES ---
const floorGeo = new THREE.PlaneGeometry(160, 160);
const floorMat = new THREE.MeshStandardMaterial({
  color: 0x131826,
  roughness: 0.7
});
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const grid = new THREE.GridHelper(160, 40, 0x00ffcc, 0x1f293d);
grid.position.y = 0.02;
scene.add(grid);

function createBlock(x, y, z, w, h, d, color = 0x1e2638, edgeColor = 0x00ffcc) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.4,
    metalness: 0.2
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  const edges = new THREE.EdgesGeometry(geo);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: edgeColor })
  );
  mesh.add(line);
  scene.add(mesh);
}

// Outer Walls
createBlock(0, 8, -80, 160, 16, 2, 0x111624, 0xff2a6d);
createBlock(0, 8, 80, 160, 16, 2, 0x111624, 0xff2a6d);
createBlock(-80, 8, 0, 2, 16, 160, 0x111624, 0xff2a6d);
createBlock(80, 8, 0, 2, 16, 160, 0x111624, 0xff2a6d);

// Arena Cover & Platforms
createBlock(0, 2, 0, 10, 4, 10, 0x1b2336, 0x00ffcc);
createBlock(0, 5.5, 0, 4, 3, 4, 0x1b2336, 0xff2a6d);
createBlock(-22, 3, -22, 8, 6, 8);
createBlock(22, 3, -22, 8, 6, 8);
createBlock(-22, 3, 22, 8, 6, 8);
createBlock(22, 3, 22, 8, 6, 8);
createBlock(0, 1.5, -38, 18, 3, 4, 0x1b2336, 0x00ffcc);
createBlock(0, 1.5, 38, 18, 3, 4, 0x1b2336, 0x00ffcc);
createBlock(-42, 4, 0, 6, 8, 20, 0x1b2336, 0xff2a6d);
createBlock(42, 4, 0, 6, 8, 20, 0x1b2336, 0xff2a6d);

// --- FIRST PERSON WEAPON VIEWMODEL ---
const weaponGroup = new THREE.Group();
camera.add(weaponGroup);
scene.add(camera);

const gunBody = new THREE.Mesh(
  newTHREE.BoxGeometry(0.14, 0.16, 0.65),
  new THREE.MeshStandardMaterial({
    color: 0x22293a,
    metalness: 0.7,
    roughness: 0.2
  })
);
const gunStripe = new THREE.Mesh(
  new THREE.BoxGeometry(0.146, 0.03, 0.66),
  new THREE.MeshBasicMaterial({ color: 0x00ffcc })
);
gunStripe.position.y = 0.03;
weaponGroup.add(gunBody, gunStripe);
weaponGroup.position.set(0.32, -0.26, -0.5);
// --- WEAPONS ---
const weapons = [
  {
    name: 'PULSE RIFLE',
    damage: 28,
    fireRate: 110,
    mag: 30,
    ammo: 30,
    spread: 0.015,
    auto: true,
    color: 0x00ffcc,
    type: 'hitscan'
  },
  {
    name: 'RAIL SNIPER',
    damage: 110,
    fireRate: 850,
    mag: 5,
    ammo: 5,
    spread: 0.001,
    auto: false,
    color: 0x38bdf8,
    type: 'hitscan'
  },
  {
    name: 'PLASMA LAUNCHER',
    damage: 120,
    fireRate: 750,
    mag: 4,
    ammo: 4,
    spread: 0.01,
    auto: false,
    color: 0xff2a6d,
    type: 'rocket'
  }
];

let currentWep = 0;
let lastShot = 0;
let isFiring = false;
let isScoped = false;
let isReloading = false;

function switchWeapon(idx) {
  if (isReloading) return;
  currentWep = idx;
  const w = weapons[currentWep];
  gunStripe.material.color.setHex(w.color);
  const nameEl = document.getElementById('weapon-name');
  nameEl.innerText = w.name;
  nameEl.style.color = '#' + w.color.toString(16).padStart(6, '0');
  updateHUD();
  setScope(false);
}

function setScope(active) {
  isScoped = active && currentWep === 1;
  camera.fov = isScoped ? 30 : 75;
  camera.updateProjectionMatrix();
  const scopeEl = document.getElementById('scope-overlay');
  scopeEl.style.display = isScoped ? 'block' : 'none';
  weaponGroup.visible = !isScoped;
}

// --- CONTROLS & PLAYER PHYSICS ---
const controls = new PointerLockControls(camera, document.body);
const overlay = document.getElementById('overlay');
const hud = document.getElementById('hud');

document.getElementById('play-btn').addEventListener('click', () => {
  controls.lock();
});

controls.addEventListener('lock', () => {
  overlay.style.display = 'none';
  hud.style.display = 'block';
});

controls.addEventListener('unlock', () => {
  overlay.style.display = 'flex';
  hud.style.display = 'none';
  setScope(false);
});

const keys = {};
document.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'Digit1') switchWeapon(0);
  if (e.code === 'Digit2') switchWeapon(1);
  if (e.code === 'Digit3') switchWeapon(2);
  if (e.code === 'KeyR') reloadWeapon();
  if (e.code === 'Space') jump();
  if (e.code === 'ShiftLeft') dash();
});

document.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

document.addEventListener('mousedown', (e) => {
  if (!controls.isLocked) return;
  if (e.button === 0) {
    isFiring = true;
    shoot();
  }
  if (e.button === 2) setScope(true);
});

document.addEventListener('mouseup', (e) => {
  if (e.button === 0) isFiring = false;
  if (e.button === 2) setScope(false);
});

document.addEventListener('contextmenu', (e) => e.preventDefault());

const player = {
  pos: new THREE.Vector3(0, 2.5, 55),
  vel: new THREE.Vector3(),
  height: 2.5,
  jumps: 0,
  dashEnergy: 100,
  health: 100,
  kills: 0,
  streak: 0
};
camera.position.copy(player.pos);

function jump() {
  if (!controls.isLocked || player.jumps >= 2) return;
  player.vel.y = 13.5;
  player.jumps++;
}

function dash() {
  if (!controls.isLocked || player.dashEnergy < 35) return;
  player.dashEnergy -= 35;
  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  forward.y = 0;
  forward.normalize();
  player.vel.addScaledVector(forward, 32);
}

function reloadWeapon() {
  const w = weapons[currentWep];
  if (isReloading || w.ammo === w.mag) return;
  isReloading = true;
  document.getElementById('ammo-val').innerText = 'RELOADING...';
  weaponGroup.rotation.x = -0.7;

  setTimeout(() => {
    w.ammo = w.mag;
    isReloading = false;
    weaponGroup.rotation.x = 0;
    updateHUD();
  }, 900);
}
// --- ENEMY BOTS ---
const bots = [];
const botGeo = new THREE.BoxGeometry(1.4, 2.6, 1.4);

function spawnBot() {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xff2a6d,
    emissive: 0x440518
  });
  const mesh = new THREE.Mesh(botGeo, mat);
  const angle = Math.random() * Math.PI * 2;
  const dist = 25 + Math.random() * 42;
  mesh.position.set(Math.cos(angle) * dist, 1.3, Math.sin(angle) * dist);
  mesh.castShadow = true;
  scene.add(mesh);

  bots.push({
    mesh,
    hp: 100,
    speed: 7 + Math.random() * 4,
    strafeDir: Math.random() > 0.5 ? 1 : -1,
    changeTimer: 0
  });
}

for (let i = 0; i < 7; i++) spawnBot();

// --- PROJECTILES & TRACERS ---
const tracers = [];
const rockets = [];

function createTracer(start, end, color) {
  const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity: 0.9
  });
  const line = new THREE.Line(geo, mat);
  scene.add(line);
  tracers.push({ line, life: 0.12 });
}

function showHitmarker() {
  const hm = document.getElementById('hitmarker');
  hm.style.opacity = '1';
  setTimeout(() => {
    hm.style.opacity = '0';
  }, 100);
}

function damageBot(bot, amount) {
  bot.hp -= amount;
  showHitmarker();
  bot.mesh.material.emissive.setHex(0xffffff);

  setTimeout(() => {
    if (bot.mesh) bot.mesh.material.emissive.setHex(0x440518);
  }, 60);

  if (bot.hp <= 0) {
    scene.remove(bot.mesh);
    const idx = bots.indexOf(bot);
    if (idx > -1) bots.splice(idx, 1);
    player.kills++;
    player.streak++;
    updateHUD();
    setTimeout(spawnBot, 1000);
  }
}

// --- SHOOTING LOGIC ---
const raycaster = new THREE.Raycaster();

function shoot() {
  if (!controls.isLocked || isReloading) return;
  const w = weapons[currentWep];
  const now = performance.now();
  if (now - lastShot < w.fireRate) return;
  if (w.ammo <= 0) {
    reloadWeapon();
    return;
  }

  lastShot = now;
  w.ammo--;
  updateHUD();

  weaponGroup.position.z = -0.36;
  weaponGroup.rotation.x = 0.08;

  const spreadX = (Math.random() - 0.5) * w.spread;
  const spreadY = (Math.random() - 0.5) * w.spread;
  raycaster.setFromCamera(new THREE.Vector2(spreadX, spreadY), camera);

  const muzzlePos = new THREE.Vector3();
  weaponGroup.getWorldPosition(muzzlePos);

  if (w.type === 'hitscan') {
    const botMeshes = bots.map((b) => b.mesh);
    const hits = raycaster.intersectObjects(botMeshes, false);
    let endPoint = raycaster.ray.origin
      .clone()
      .addScaledVector(raycaster.ray.direction, 140);

    if (hits.length > 0) {
      endPoint = hits[0].point;
      const hitBot = bots.find((b) => b.mesh === hits[0].object);
      if (hitBot) damageBot(hitBot, w.damage);
    }
    createTracer(muzzlePos, endPoint, w.color);
  } else if (w.type === 'rocket') {
    const rocketMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff2a6d })
    );
    rocketMesh.position.copy(muzzlePos);
    scene.add(rocketMesh);
    rockets.push({
      mesh: rocketMesh,
      vel: raycaster.ray.direction.clone().multiplyScalar(55),
      life: 3.0
    });
  }

  if (w.ammo === 0) reloadWeapon();
}

function updateHUD() {
  const w = weapons[currentWep];
  document.getElementById('ammo-val').innerText = `${w.ammo} / ${w.mag}`;
  document.getElementById('kills-val').innerText = player.kills;
  document.getElementById('streak-val').innerText = player.streak;
  document.getElementById('health-val').innerText = Math.max(
    0,
    Math.ceil(player.health)
  );
}
// --- MAIN GAME LOOP ---
let prevTime = performance.now();

function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min((now - prevTime) / 1000, 0.05);
  prevTime = now;

  if (controls.isLocked) {
    if (isFiring && weapons[currentWep].auto) shoot();

    weaponGroup.position.z += (-0.5 - weaponGroup.position.z) * 15 * dt;
    weaponGroup.rotation.x += (0 - weaponGroup.rotation.x) * 15 * dt;

    player.dashEnergy = Math.min(100, player.dashEnergy + 22 * dt);
    document.getElementById('dash-bar').style.width = player.dashEnergy + '%';

    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3()
      .crossVectors(forward, camera.up)
      .normalize();
    const moveDir = new THREE.Vector3();

    if (keys['KeyW']) moveDir.add(forward);
    if (keys['KeyS']) moveDir.sub(forward);
    if (keys['KeyD']) moveDir.add(right);
    if (keys['KeyA']) moveDir.sub(right);
    if (moveDir.lengthSq() > 0) moveDir.normalize();

    const moveSpeed = 16;
    player.vel.x += (moveDir.x * moveSpeed - player.vel.x) * 10 * dt;
    player.vel.z += (moveDir.z * moveSpeed - player.vel.z) * 10 * dt;
    player.vel.y -= 34 * dt;

    player.pos.addScaledVector(player.vel, dt);
    player.pos.x = THREE.MathUtils.clamp(player.pos.x, -77, 77);
    player.pos.z = THREE.MathUtils.clamp(player.pos.z, -77, 77);

    if (player.pos.y <= player.height) {
      player.pos.y = player.height;
      player.vel.y = 0;
      player.jumps = 0;
    }
    camera.position.copy(player.pos);

    // Update Bots
    for (const bot of bots) {
      bot.changeTimer -= dt;
      if (bot.changeTimer <= 0) {
        bot.strafeDir *= -1;
        bot.changeTimer = 1.2 + Math.random() * 1.5;
      }
      const toPlayer = new THREE.Vector3().subVectors(
        player.pos,
        bot.mesh.position
      );
      toPlayer.y = 0;
      const dist = toPlayer.length();
      toPlayer.normalize();

      const strafe = new THREE.Vector3(
        -toPlayer.z,
        0,
        toPlayer.x
      ).multiplyScalar(bot.strafeDir);

      const botMove = toPlayer
        .multiplyScalar(dist > 14 ? 0.6 : -0.3)
        .add(strafe);
      bot.mesh.position.addScaledVector(botMove.normalize(), bot.speed * dt);
      bot.mesh.position.x = THREE.MathUtils.clamp(bot.mesh.position.x, -76, 76);
      bot.mesh.position.z = THREE.MathUtils.clamp(bot.mesh.position.z, -76, 76);
      bot.mesh.lookAt(player.pos.x, bot.mesh.position.y, player.pos.z);
    }

    // Update Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.mesh.position.addScaledVector(r.vel, dt);
      r.life -= dt;

      let exploded =
        r.life <= 0 ||
        r.mesh.position.y <= 0.2 ||
        Math.abs(r.mesh.position.x) > 78 ||
        Math.abs(r.mesh.position.z) > 78;

      for (const bot of bots) {
        if (r.mesh.position.distanceTo(bot.mesh.position) < 2.2) {
          exploded = true;
        }
      }

      if (exploded) {
        for (let j = bots.length - 1; j >= 0; j--) {
          const d = r.mesh.position.distanceTo(bots[j].mesh.position);
          if (d < 9) damageBot(bots[j], 120 * (1 - d / 9));
        }
        scene.remove(r.mesh);
        rockets.splice(i, 1);
      }
    }

    // Update Tracers
    for (let i = tracers.length - 1; i >= 0; i--) {
      tracers[i].life -= dt;
      tracers[i].line.material.opacity = tracers[i].life / 0.12;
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
