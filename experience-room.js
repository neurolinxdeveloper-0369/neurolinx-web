import { rooms, setupPhoneControls } from './experience-controls.js';
import { setupVoice } from './experience-voice.js';
import { mountRoomAppliances } from './experience-appliances.js';

const dialog = document.querySelector('.experience-dialog');
const view = dialog.querySelector('.experience-room-view');
const tourTools = dialog.querySelector('.experience-tour-tools');
const status = dialog.querySelector('.experience-load-status');
const mobilePortrait = window.matchMedia('(max-width: 767px) and (orientation: portrait)');
const rotateHint = dialog.querySelector('.experience-rotate-hint');
let loading;

for (const link of document.querySelectorAll('a[href="#experience"]')) {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    if (dialog.open) return;
    dialog.showModal();
    updateOrientation();
  });
}

function updateOrientation() {
  const waiting = mobilePortrait.matches;
  rotateHint.hidden = !waiting;
  view.inert = waiting;
  tourTools.inert = waiting;
  if (!dialog.open || waiting || loading) return;
  status.textContent = 'Loading apartment model…';
  loading = mountTour().catch((error) => {
    console.error(error);
    status.textContent = 'The apartment could not load. Close and reopen Experience View to retry.';
    loading = undefined;
  });
}

mobilePortrait.addEventListener('change', updateOrientation);
dialog.addEventListener('cancel', () => requestAnimationFrame(() => window.scrollTo(0, 0)));

async function mountTour() {
  const [THREE, { GLTFLoader }, { RoomEnvironment }, { MeshoptDecoder }] = await Promise.all([
    import('three'),
    import('./node_modules/three/examples/jsm/loaders/GLTFLoader.js'),
    import('./node_modules/three/examples/jsm/environments/RoomEnvironment.js'),
    import('./node_modules/three/examples/jsm/libs/meshopt_decoder.module.js'),
  ]);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.13;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  const model = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('apartment-optimized.glb', (event) => {
    if (event.total && event.loaded >= event.total) status.textContent = 'Preparing the apartment…';
    else if (event.total) status.textContent = `Loading apartment model… ${Math.floor(event.loaded / event.total * 100)}%`;
  });
  const scene = model.scene;
  scene.background = new THREE.Color('#282527');
  const environment = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(environment, 0.04).texture;
  scene.environmentIntensity = 1.04;
  environment.dispose();
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight('#f3f5ff', '#a89a8e', 1.2));
  const daylight = new THREE.DirectionalLight('#fff3df', 1.25);
  daylight.position.set(-6.15, 2.64, 2.05);
  daylight.target.position.set(1, 0.15, 1.35);
  daylight.castShadow = true;
  daylight.shadow.mapSize.set(1536, 1536);
  daylight.shadow.normalBias = 0.025;
  Object.assign(daylight.shadow.camera, { left: -4.3, right: 4.3, top: 3.4, bottom: -3.4, near: 0.05, far: 16 });
  scene.add(daylight, daylight.target);
  const diningBounce = new THREE.PointLight('#ffe7cf', 3, 8);
  diningBounce.position.set(-0.4, 2.45, 2.6);
  scene.add(diningBounce);
  const tunedMaterials = new Set();
  const anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  scene.traverse((object) => {
    if (!object.isMesh) return;
    object.receiveShadow = true;
    object.castShadow = !object.material.transparent;
    const material = object.material;
    if (!material.isMeshStandardMaterial || tunedMaterials.has(material)) return;
    tunedMaterials.add(material);
    if (/^Wood(?:049|0035|_Floor_039)$/.test(material.name)) {
      material.color.multiply(new THREE.Color().setRGB(1.14, 1.13, 1.12));
      material.roughness *= 0.89;
    } else if (material.name === 'Marble_015') {
      material.color.multiply(new THREE.Color().setRGB(1.08, 1.06, 1.03));
      material.roughness *= 0.74;
      material.envMapIntensity = 1.12;
    } else if (/^CouchSet_Material_(?:1|5|9|10002)_0/.test(object.name)) {
      material.color.multiply(new THREE.Color().setRGB(0.95, 1.05, 1.15));
      material.roughness = 0.96;
    } else {
      return;
    }
    for (const texture of [material.map, material.normalMap, material.roughnessMap]) {
      if (!texture) continue;
      texture.anisotropy = anisotropy;
      texture.needsUpdate = true;
    }
  });
  renderer.shadowMap.needsUpdate = true;
  const bounds = new THREE.Box3().setFromObject(scene);
  const artwork = await new THREE.ImageLoader().loadAsync('assets/8s-ganesh-gold.png').catch(console.error);
  const panelPlacements = {
    living: [-1.64, 1.69, 4.33, Math.PI],
    kitchen: [-3.18, 1.78, -1.29, 0],
    work: [6.33, 1.56, 1.35, -Math.PI / 2],
    bedroom: [11.73, 1.55, 2.39, Math.PI],
  };
  const panels = Object.fromEntries(Object.entries(panelPlacements).map(([id, placement]) =>
    [id, mountWallPanel(THREE, scene, rooms[id], placement, id === 'living' ? artwork : null)],
  ));
  const panelFaces = Object.values(panels).map(({ face }) => face);
  const panelRooms = new Map(Object.entries(panels).map(([id, { face }]) => [face, id]));
  const phone = createPhone(THREE);
  const tablePosition = new THREE.Vector3(-3.70, 0.515, 2.40);
  const tableRemote = createTableRemote(THREE);
  tableRemote.position.set(-3.86, 0.515, 2.39);
  tableRemote.rotation.y = 0.24;
  scene.add(tableRemote);
  const alexaSpeaker = createTableSpeaker(THREE);
  alexaSpeaker.group.position.set(-3.62, 0.521, 2.12);
  scene.add(alexaSpeaker.group);
  const carriedScene = new THREE.Scene();
  carriedScene.environment = scene.environment;
  const carriedCamera = new THREE.PerspectiveCamera(66, 1, 0.035, 2);
  const phoneApp = view.querySelector('.experience-phone-app');
  const handheld = view.querySelector('.experience-held-remote');
  const previewCamera = new THREE.PerspectiveCamera(66, 1, 0.035, 80);
  const previews = new Map();
  let carryingPhone = false;
  placePhoneOnTable();
  const start = new THREE.Vector3(0.45, bounds.min.y + 1.68, 3.65);
  const camera = new THREE.PerspectiveCamera(66, 1, 0.035, 80);
  camera.position.copy(start);
  camera.rotation.order = 'YXZ';
  const initialYaw = Math.PI / 2 - 0.38;
  const initialPitch = -0.055;
  const roomViews = {
    living: { x: start.x, z: start.z, yaw: initialYaw, pitch: initialPitch },
    kitchen: { x: -2.06, z: 0.68, yaw: 0.04, pitch: -0.16 },
    work: { x: 3.6, z: 1.35, yaw: -0.57, pitch: -0.14 },
    bedroom: { x: 10.45, z: 1.84, yaw: -1.48, pitch: -0.13 },
  };
  let yaw = initialYaw;
  let pitch = initialPitch;
  let targetYaw = yaw;
  let targetPitch = pitch;
  const targetPosition = camera.position.clone();
  const pitchRange = 1.42;
  let drag;
  const livingDevices = mountLivingDevices(THREE, scene, panels.living.group.position);
  const appliances = mountRoomAppliances(THREE, scene, () => { renderer.shadowMap.needsUpdate = true; });
  const phoneControls = setupPhoneControls(phoneApp, (id, index, enabled) => {
    panels[id].set(index, enabled);
    if (id === 'living') livingDevices.set(index, enabled);
    appliances.set(id, index, enabled);
    draw();
    if (livingDevices.spinning || appliances.moving) scheduleMotion();
  }, (id) => {
    if (!previews.has(id)) {
      const room = roomViews[id];
      const preview = document.createElement('canvas');
      preview.width = 420;
      preview.height = 210;
      const source = renderer.domElement;
      previewCamera.aspect = camera.aspect;
      previewCamera.updateProjectionMatrix();
      previewCamera.position.set(room.x, start.y, room.z);
      previewCamera.rotation.set(room.pitch, room.yaw, 0, 'YXZ');
      renderer.render(scene, previewCamera);
      const height = Math.min(source.height, source.width / 2);
      preview.getContext('2d').drawImage(source, (source.width - height * 2) / 2, (source.height - height) / 2,
        height * 2, height, 0, 0, 420, 210);
      previews.set(id, preview.toDataURL('image/jpeg', 0.84));
      draw();
    }
    return previews.get(id);
  }, handheld, () => tourTools.querySelector('[data-alexa]').click());

  function draw() {
    if (!dialog.open || !view.clientWidth || !view.clientHeight) return;
    camera.rotation.set(pitch, yaw, 0);
    renderer.render(scene, camera);
    positionHotspots();
    if (carryingPhone) {
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.render(carriedScene, carriedCamera);
      renderer.autoClear = true;
    }
  }

  function resize() {
    const { clientWidth, clientHeight } = view;
    if (!clientWidth || !clientHeight) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2, 3840 / clientWidth, 2160 / clientHeight));
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    carriedCamera.aspect = camera.aspect;
    carriedCamera.updateProjectionMatrix();
    if (carryingPhone) {
      const depth = 0.167;
      const halfHeight = depth * Math.tan(THREE.MathUtils.degToRad(carriedCamera.fov / 2));
      const pixelsPerMeter = clientHeight / (2 * halfHeight);
      const width = 0.071 * pixelsPerMeter;
      const height = 0.146 * pixelsPerMeter;
      const centerX = clientWidth - width / 2 - 22;
      const centerY = clientHeight / 2;
      phone.position.set((centerX - clientWidth / 2) / pixelsPerMeter, 0, -depth - 0.004);
      phoneApp.style.cssText = `width:${width}px;height:${height}px;left:${centerX - width / 2}px;top:${centerY - height / 2}px`;
    }
    renderer.setSize(clientWidth, clientHeight, false);
    draw();
  }

  function look(horizontal, vertical) {
    targetYaw += horizontal;
    targetPitch = THREE.MathUtils.clamp(targetPitch + vertical, -pitchRange, pitchRange);
    scheduleMotion();
  }

  const canvas = renderer.domElement;
  const phoneRay = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label', 'Walkable 3D apartment');
  canvas.setAttribute('aria-describedby', 'experience-tour-hint');
  canvas.addEventListener('pointerdown', (event) => {
    if (drag || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, distance: 0 };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag.distance += Math.hypot(dx, dy);
    if (drag.distance > 5) look(dx * 0.004, dy * 0.004);
    drag.x = event.clientX;
    drag.y = event.clientY;
  });
  canvas.addEventListener('pointerup', (event) => {
    if (drag?.id !== event.pointerId || drag.distance > 5) return;
    const rect = canvas.getBoundingClientRect();
    pointer.set(2 * (event.clientX - rect.left) / rect.width - 1, 1 - 2 * (event.clientY - rect.top) / rect.height);
    phoneRay.setFromCamera(pointer, camera);
    const panelHit = phoneRay.intersectObjects(panelFaces, false)[0];
    if (panelHit?.uv && panelHit.distance < 2.5) {
      const room = panelRooms.get(panelHit.object);
      const index = panels[room].switchAt(panelHit.uv);
      if (index !== -1) phoneControls.toggle(room, index);
      return;
    }
    if (!carryingPhone && phoneRay.intersectObject(phone, true).length) pickPhone();
    else if (handheld.hidden && phoneRay.intersectObject(tableRemote, true).length) pickRemote();
    else if (phoneRay.intersectObject(alexaSpeaker.group, true).length) alexaButton.click();
  });
  canvas.addEventListener('lostpointercapture', () => { drag = undefined; });

  const movementKeys = {
    ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
    ArrowUp: 'forward', KeyW: 'forward', ArrowDown: 'back', KeyS: 'back',
  };
  const walkSteps = { left: [-1, 0], right: [1, 0], forward: [0, 1], back: [0, -1] };
  function walk(direction, step = 0.18) {
    const [side, forward] = walkSteps[direction];
    const { x, z } = targetPosition;
    targetPosition.x = THREE.MathUtils.clamp(
      x + step * (side * Math.cos(yaw) - forward * Math.sin(yaw)), bounds.min.x + 0.25, bounds.max.x - 0.25,
    );
    targetPosition.z = THREE.MathUtils.clamp(
      z - step * (side * Math.sin(yaw) + forward * Math.cos(yaw)), -1.22, 4.15,
    );
    scheduleMotion();
  }
  const held = new Map();
  let frame = 0;
  let lastTime = 0;
  function scheduleMotion() {
    if (!frame) frame = requestAnimationFrame(walkFrame);
  }
  function walkFrame(time) {
    if (!dialog.open) { stopWalking(); return; }
    const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = time;
    const active = new Set(held.values());
    for (const direction of active) walk(direction, dt * 1.6 / active.size);
    const damp = (value, target) => Math.abs(value - target) < 0.0005
      ? target
      : THREE.MathUtils.damp(value, target, 14, dt);
    yaw = damp(yaw, targetYaw);
    pitch = damp(pitch, targetPitch);
    livingDevices.tick(dt);
    appliances.tick(dt);
    camera.position.x = damp(camera.position.x, targetPosition.x);
    camera.position.z = damp(camera.position.z, targetPosition.z);
    draw();
    frame = 0;
    if (livingDevices.spinning || appliances.moving || held.size || !camera.position.equals(targetPosition) || yaw !== targetYaw || pitch !== targetPitch) scheduleMotion();
    else lastTime = 0;
  }
  function hold(id, direction) {
    if (held.has(id)) return;
    held.set(id, direction);
    walk(direction, 0.09);
  }
  function stopWalking() {
    held.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    targetPosition.copy(camera.position);
    targetYaw = yaw;
    targetPitch = pitch;
  }
  dialog.addEventListener('close', stopWalking);
  window.addEventListener('blur', stopWalking);
  dialog.addEventListener('keydown', (event) => {
    if (event.target instanceof HTMLSelectElement) return;
    const direction = movementKeys[event.code];
    if (!direction || event.altKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    hold(event.code, direction);
  });
  window.addEventListener('keyup', (event) => held.delete(event.code));
  canvas.addEventListener('wheel', (event) => {
    if (event.ctrlKey) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? view.clientHeight : 1;
    const delta = event.deltaY * unit;
    walk(delta < 0 ? 'forward' : 'back', Math.min(Math.abs(delta) * 0.0022, 0.35));
  }, { passive: false });
  for (const button of tourTools.querySelectorAll('[data-walk]')) {
    button.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      button.setPointerCapture(event.pointerId);
      hold(event.pointerId, button.dataset.walk);
    });
    button.addEventListener('lostpointercapture', (event) => held.delete(event.pointerId));
    button.addEventListener('click', (event) => {
      if (event.detail === 0) walk(button.dataset.walk);
    });
  }

  const roomSelector = view.querySelector('.experience-room-selector');
  const roomSelect = roomSelector.querySelector('select');
  const alexaButton = tourTools.querySelector('[data-alexa]');
  const stopAlexa = setupVoice(alexaButton, tourTools.querySelector('[data-alexa-status]'),
    () => roomSelect.value, phoneControls.toggle, (listening) => {
      alexaSpeaker.setListening(listening);
      draw();
    });
  dialog.addEventListener('close', () => stopAlexa());
  const livingActions = view.querySelector('.experience-living-actions');
  const pickButton = livingActions.querySelector('[data-pick-phone]');
  const pickRemoteButton = livingActions.querySelector('[data-pick-remote]');
  const putButton = view.querySelector('[data-put-phone]');
  function placePhoneOnTable() {
    scene.add(phone);
    phone.position.copy(tablePosition);
    phone.rotation.set(-Math.PI / 2, 0, 0.31);
  }
  function pickPhone() {
    if (carryingPhone) return;
    carryingPhone = true;
    carriedScene.add(phone);
    phone.rotation.set(0, 0, 0);
    phoneApp.hidden = false;
    pickButton.hidden = true;
    putButton.hidden = false;
    resize();
    canvas.focus();
  }
  function putPhoneDown() {
    if (!carryingPhone) return;
    carryingPhone = false;
    phoneApp.hidden = true;
    placePhoneOnTable();
    pickButton.hidden = false;
    putButton.hidden = true;
    draw();
  }
  pickButton.addEventListener('click', pickPhone);
  function pickRemote() {
    phoneControls.showRemote(roomSelect.value);
    handheld.hidden = false;
    tableRemote.visible = false;
    pickRemoteButton.hidden = true;
    handheld.querySelector('[data-put-remote]').focus();
    draw();
  }
  function putRemoteDown() {
    handheld.hidden = true;
    tableRemote.visible = true;
    pickRemoteButton.hidden = false;
    draw();
  }
  pickRemoteButton.addEventListener('click', pickRemote);
  handheld.querySelector('[data-put-remote]').addEventListener('click', () => {
    putRemoteDown();
    pickRemoteButton.focus();
  });
  putButton.addEventListener('click', () => {
    putPhoneDown();
    canvas.focus();
  });
  dialog.addEventListener('close', putPhoneDown);
  dialog.addEventListener('close', putRemoteDown);
  function enterRoom(name) {
    const room = roomViews[name];
    if (!room) return;
    stopWalking();
    yaw = targetYaw = room.yaw;
    pitch = targetPitch = room.pitch;
    camera.position.set(room.x, start.y, room.z);
    targetPosition.copy(camera.position);
    roomSelect.value = name;
    if (!handheld.hidden) phoneControls.showRemote(name);
    draw();
  }
  roomSelect.addEventListener('change', () => enterRoom(roomSelect.value));
  for (const button of roomSelector.querySelectorAll('[data-room-step]')) {
    button.addEventListener('click', () => {
      const count = roomSelect.options.length;
      const next = (roomSelect.selectedIndex + Number(button.dataset.roomStep) + count) % count;
      enterRoom(roomSelect.options[next].value);
    });
  }

  tourTools.querySelector('[data-reset-view]').addEventListener('click', () => {
    enterRoom('living');
    canvas.focus();
  });
  const panelButton = livingActions.querySelector('[data-panel-view]');
  const hotspot = new THREE.Vector3();
  function positionHotspots() {
    const place = (button, position) => {
      hotspot.copy(position).project(camera);
      const visible = hotspot.z >= -1 && hotspot.z <= 1 && Math.abs(hotspot.x) < 0.87 && Math.abs(hotspot.y) < 0.84;
      button.style.left = visible ? `${(hotspot.x + 1) * 50}%` : '';
      button.style.top = visible ? `${(1 - hotspot.y) * 50}%` : '';
      button.classList.toggle('is-near-object', visible);
    };
    const panelPosition = panels[roomSelect.value].group.position;
    place(panelButton, hotspot.copy(panelPosition).setY(panelPosition.y - panels[roomSelect.value].height / 2));
    if (!carryingPhone) place(pickButton, tablePosition);
    if (handheld.hidden) place(pickRemoteButton, tableRemote.position);
    pickButton.hidden = carryingPhone;
  }
  panelButton.hidden = false;
  panelButton.addEventListener('click', () => {
    const { group } = panels[roomSelect.value];
    stopWalking();
    yaw = targetYaw = group.rotation.y;
    pitch = targetPitch = 0;
    camera.position.copy(group.position);
    camera.position.x += Math.sin(yaw) * 0.5;
    camera.position.z += Math.cos(yaw) * 0.5;
    targetPosition.copy(camera.position);
    draw();
    canvas.focus();
  });

  view.append(canvas);
  status.hidden = true;
  tourTools.hidden = false;
  roomSelector.hidden = false;
  livingActions.hidden = false;
  resize();
  new ResizeObserver(resize).observe(view);
  dialog.addEventListener('focusin', () => { if (livingDevices.spinning || appliances.moving) scheduleMotion(); });
}

function mountLivingDevices(THREE, scene, wall) {
  const dark = new THREE.MeshStandardMaterial({ color: '#24262a', roughness: 0.38 });
  const ivory = new THREE.MeshStandardMaterial({ color: '#e9e7de', roughness: 0.45 });
  function box(parent, material, dimensions, position) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...dimensions), material);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }

  const tvX = wall.x + 0.85;
  box(scene, dark, [0.85, 0.48, 0.045], [tvX, 1.51, wall.z - 0.035]);
  const display = new THREE.MeshBasicMaterial({ color: '#080a0d' });
  box(scene, display, [0.82, 0.45, 0.006], [tvX, 1.51, wall.z - 0.06]);
  const tvGlow = new THREE.PointLight('#72bfed', 0, 1.5);
  tvGlow.position.set(tvX, 1.51, wall.z - 0.14);
  scene.add(tvGlow);

  box(scene, ivory, [0.65, 0.17, 0.12], [tvX, 2.22, wall.z - 0.07]);
  box(scene, dark, [0.59, 0.025, 0.008], [tvX, 2.175, wall.z - 0.133]);
  const acIndicator = new THREE.MeshBasicMaterial({ color: '#29302d' });
  box(scene, acIndicator, [0.031, 0.013, 0.005], [tvX + 0.25, 2.23, wall.z - 0.132]);

  const fan = new THREE.Group();
  fan.position.set(-2.7, 2.38, 2.55);
  scene.add(fan);
  box(scene, dark, [0.045, 0.17, 0.045], [-2.7, 2.48, 2.55]);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.068, 0.056, 24), dark);
  fan.add(hub);
  for (let index = 0; index < 3; index++) {
    const blade = new THREE.Group();
    blade.rotation.y = index * Math.PI * 2 / 3;
    box(blade, dark, [0.34, 0.016, 0.105], [0.22, 0, 0]);
    fan.add(blade);
  }
  let spinning = false;
  const lights = new Map();
  for (const [index, x, y, z] of [[0, -3, 2.25, 3.3], [4, -2, 2.48, 2.2], [6, -0.4, 2.2, 2.1]]) {
    const light = new THREE.PointLight('#ffd9ab', 0, 3);
    light.position.set(x, y, z);
    scene.add(light);
    lights.set(index, light);
  }
  return {
    get spinning() { return spinning; },
    set(index, enabled) {
      if (index === 1) {
        display.color.set(enabled ? '#2486bc' : '#080a0d');
        tvGlow.intensity = enabled ? 2 : 0;
      } else if (index === 2) {
        spinning = enabled;
      } else if (index === 3) {
        acIndicator.color.set(enabled ? '#32c8ff' : '#29302d');
      }
      if (lights.has(index)) lights.get(index).intensity = enabled ? 6 : 0;
    },
    tick(dt) {
      if (spinning) fan.rotation.y += dt * 9;
    },
  };
}

function createTableSpeaker(THREE) {
  const group = new THREE.Group();
  group.name = 'Tabletop Alexa speaker';
  const shell = new THREE.Mesh(
    new THREE.LatheGeometry([
      [0, 0], [0.061, 0], [0.068, 0.004], [0.071, 0.013],
      [0.071, 0.032], [0.067, 0.041], [0.061, 0.045], [0, 0.045],
    ].map(([x, y]) => new THREE.Vector2(x, y)), 48),
    new THREE.MeshStandardMaterial({ color: '#25272a', roughness: 0.86 }),
  );
  const ringMaterial = new THREE.MeshBasicMaterial({ color: '#37434a' });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.0018, 8, 64), ringMaterial);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.043;
  const buttonMaterial = new THREE.MeshStandardMaterial({ color: '#73787d', roughness: 0.68 });
  for (const x of [-0.022, 0, 0.022]) {
    const key = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.001, 12), buttonMaterial);
    key.position.set(x, 0.0454, 0);
    group.add(key);
  }
  group.add(shell, ring);
  return {
    group,
    setListening(listening) { ringMaterial.color.set(listening ? '#35d7ff' : '#37434a'); },
  };
}

function createTableRemote(THREE) {
  const remote = new THREE.Group();
  const face = new THREE.Shape();
  face.moveTo(-0.023, -0.084);
  face.lineTo(0.023, -0.084);
  face.lineTo(0.023, 0.084);
  face.lineTo(-0.023, 0.084);
  face.closePath();
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(face, {
    depth: 0.007, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 3,
  }), new THREE.MeshStandardMaterial({ color: '#212225', roughness: 0.54 }));
  body.rotation.x = -Math.PI / 2;
  remote.add(body);
  const key = (x, z, color, radius = 0.004) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.003, 14),
      new THREE.MeshStandardMaterial({ color, roughness: 0.45 }));
    mesh.position.set(x, 0.008, z);
    remote.add(mesh);
  };
  key(-0.013, -0.066, '#d3382e', 0.005);
  ['#cc443c', '#52925b', '#d0a738', '#3865bd'].forEach((color, index) => key(-0.015 + index * 0.01, -0.045, color));
  key(0, -0.016, '#121316', 0.013);
  for (let index = 0; index < 8; index++) {
    key(-0.013 + index % 3 * 0.013, 0.019 + Math.floor(index / 3) * 0.016, '#111213');
  }
  return remote;
}

function createPhone(THREE) {
  const phone = new THREE.Group();
  const rim = new THREE.Shape();
  const x = 0.038;
  const y = 0.077;
  const r = 0.009;
  rim.moveTo(-x + r, -y);
  rim.lineTo(x - r, -y);
  rim.quadraticCurveTo(x, -y, x, -y + r);
  rim.lineTo(x, y - r);
  rim.quadraticCurveTo(x, y, x - r, y);
  rim.lineTo(-x + r, y);
  rim.quadraticCurveTo(-x, y, -x, y - r);
  rim.lineTo(-x, -y + r);
  rim.quadraticCurveTo(-x, -y, -x + r, -y);
  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(rim, { depth: 0.007, bevelSize: 0.0009, bevelThickness: 0.0009, bevelSegments: 3 }),
    new THREE.MeshStandardMaterial({ color: '#796455', roughness: 0.26, metalness: 0.72 }),
  );
  body.position.z = -0.004;
  const display = document.createElement('canvas');
  display.width = 380;
  display.height = 770;
  const ctx = display.getContext('2d');
  const pill = (color, x, y, width, height, radius) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  };
  pill('#111113', 0, 0, 380, 770, 42);
  pill('#fdfdfd', 8, 8, 364, 754, 35);
  pill('#0a0a0c', 147, 20, 86, 23, 12);
  pill('#253341', 213, 27, 8, 8, 4);
  pill('#acadaf', 124, 746, 132, 5, 3);
  ctx.fillStyle = '#141417';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('9:41', 34, 39);
  for (let bar = 0; bar < 4; bar++) {
    ctx.fillRect(289 + bar * 5, 38 - (bar + 1) * 3, 3, (bar + 1) * 3);
  }
  ctx.strokeStyle = '#141417';
  ctx.strokeRect(322, 27, 21, 11);
  ctx.fillRect(324, 29, 15, 7);
  ctx.fillRect(344, 30, 2, 5);
  const texture = new THREE.CanvasTexture(display);
  texture.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.075, 0.153),
    new THREE.MeshBasicMaterial({ map: texture, alphaTest: 0.5, toneMapped: false }),
  );
  screen.position.z = 0.004;
  phone.add(body, screen);
  for (const [side, height, length] of [[-1, 0.044, 0.009], [-1, 0.027, 0.014], [-1, 0.009, 0.014], [1, 0.025, 0.023]]) {
    const button = new THREE.Mesh(new THREE.BoxGeometry(0.002, length, 0.003), body.material);
    button.position.set(side * x, height, 0);
    phone.add(button);
  }
  return phone;
}

function mountWallPanel(THREE, scene, room, placement, artwork) {
  const surface = document.createElement('canvas');
  surface.width = 1024;
  surface.height = 1024;
  const ctx = surface.getContext('2d');
  const active = new Set();
  const centers = room.devices.map((_, index) => artwork
    ? [344 + (index % 4) * 112, 790 + Math.floor(index / 4) * 108]
    : [Math.floor(1024 / (room.devices.length === 4 ? 2 : 4) * ((index % (room.devices.length === 4 ? 2 : 4)) + 0.5)), 335 + Math.floor(index / (room.devices.length === 4 ? 2 : 4)) * 350]);
  const group = new THREE.Group();
  group.name = `${room.name} ${room.devices.length}S acrylic panel`;
  group.position.set(...placement.slice(0, 3));
  group.rotation.y = placement[3];
  const panelWidth = artwork ? 0.23 : room.devices.length === 4 ? 0.13 : 0.22;
  const panelHeight = artwork ? 0.235 : room.devices.length === 4 ? 0.13 : 0.14;
  function roundedFrame(width, height, radius) {
    const x = width / 2;
    const y = height / 2;
    const shape = new THREE.Shape();
    shape.moveTo(-x + radius, -y);
    shape.lineTo(x - radius, -y);
    shape.quadraticCurveTo(x, -y, x, -y + radius);
    shape.lineTo(x, y - radius);
    shape.quadraticCurveTo(x, y, x - radius, y);
    shape.lineTo(-x + radius, y);
    shape.quadraticCurveTo(-x, y, -x, y - radius);
    shape.lineTo(-x, -y + radius);
    shape.quadraticCurveTo(-x, -y, -x + radius, -y);
    return shape;
  }
  const trim = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedFrame(panelWidth + 0.003, panelHeight + 0.003, 0.009), {
      depth: 0.011, bevelEnabled: true, bevelSize: 0.0008, bevelThickness: 0.0008, bevelSegments: 2,
    }),
    new THREE.MeshStandardMaterial({ color: '#73747a', metalness: 0.86, roughness: 0.2 }),
  );
  const texture = new THREE.CanvasTexture(surface);
  texture.colorSpace = THREE.SRGBColorSpace;
  function paint() {
    const finish = ctx.createLinearGradient(0, 0, 920, 680);
    finish.addColorStop(0, '#555253');
    finish.addColorStop(0.31, room.finish);
    finish.addColorStop(1, '#080809');
    ctx.fillStyle = finish;
    ctx.fillRect(0, 0, 1024, 1024);
    if (artwork) {
      const scale = Math.min(620 / artwork.naturalWidth, 675 / artwork.naturalHeight);
      const width = artwork.naturalWidth * scale;
      const height = artwork.naturalHeight * scale;
      ctx.drawImage(artwork, (1024 - width) / 2, 365 - height / 2, width, height);
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = artwork ? '72px sans-serif' : '148px sans-serif';
    for (const [index, [x, y]] of centers.entries()) {
      ctx.fillStyle = active.has(index) ? '#35a8ff' : '#fff0da';
      ctx.fillText(room.devices[index][1], x, y);
    }
    texture.needsUpdate = true;
  }
  paint();
  const faceGeometry = new THREE.ShapeGeometry(roundedFrame(panelWidth, panelHeight, 0.008));
  const positions = faceGeometry.attributes.position;
  const uv = faceGeometry.attributes.uv;
  for (let index = 0; index < positions.count; index++) {
    uv.setXY(index, positions.getX(index) / panelWidth + 0.5, positions.getY(index) / panelHeight + 0.5);
  }
  const face = new THREE.Mesh(
    faceGeometry,
    new THREE.MeshPhysicalMaterial({
      map: texture, emissiveMap: texture, emissive: '#fff', emissiveIntensity: 0.35,
      color: '#fff', roughness: 0.22, clearcoat: 0.85, clearcoatRoughness: 0.16,
    }),
  );
  face.position.z = 0.0122;
  group.add(trim, face);
  scene.add(group);
  return {
    group,
    face,
    height: panelHeight,
    set(index, enabled) {
      if (enabled) active.add(index);
      else active.delete(index);
      paint();
    },
    switchAt(uv) {
      const columnRadius = artwork ? 54 : room.devices.length === 4 ? 230 : 120;
      const rowRadius = artwork ? 52 : 155;
      return centers.findIndex(([x, y]) => Math.abs(uv.x * 1024 - x) < columnRadius
        && Math.abs((1 - uv.y) * 1024 - y) < rowRadius);
    },
  };
}
