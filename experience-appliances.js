export function mountRoomAppliances(THREE, scene, updateShadows) {
  scene.updateMatrixWorld(true);
  const dark = new THREE.MeshStandardMaterial({ color: '#292526', roughness: 0.43 });
  const cream = new THREE.MeshStandardMaterial({ color: '#e4e0d6', roughness: 0.48 });
  const box = (material, dimensions, position, parent = scene) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...dimensions), material);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  };
  const point = (position, color = '#ffe0bd', range = 3) => {
    const light = new THREE.PointLight(color, 0, range);
    light.position.set(...position);
    scene.add(light);
    return light;
  };
  const lightSwitch = (position, power, color, range) => {
    const light = point(position, color, range);
    return (on) => { light.intensity = on ? power : 0; };
  };
  const glowSwitch = (name, color, power, darkenWhenOff = false) => {
    const mesh = scene.getObjectByName(name);
    if (!mesh?.material?.emissive) return () => {};
    mesh.material = mesh.material.clone();
    const originalColor = mesh.material.color.clone();
    mesh.material.emissive.set(color);
    const set = (on) => {
      mesh.material.emissiveIntensity = on ? power : 0;
      if (darkenWhenOff) mesh.material.color.copy(originalColor).multiplyScalar(on ? 1 : 0.025);
    };
    set(false);
    return set;
  };

  const kitchenHood = glowSwitch('Hood_Light_0', '#badfff', 2);
  const hoodLight = lightSwitch([-0.95, 1.47, -1.06], 1.7, '#e1efff', 1.5);
  const monitor = glowSwitch('Office+Desk_Screen_0', '#4caaf0', 0.85, true);
  const monitorGlow = lightSwitch([5.06, 1.03, -0.17], 0.65, '#abd9ff', 1.25);
  const desk = [4.65, 0.91, -0.69];
  const lamp = new THREE.Group();
  lamp.position.set(...desk);
  scene.add(lamp);
  box(dark, [0.12, 0.018, 0.095], [0, 0, 0], lamp);
  box(dark, [0.017, 0.25, 0.017], [0, 0.12, 0], lamp);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.079, 0.085, 24), dark);
  shade.position.set(0, 0.25, 0.025);
  lamp.add(shade);
  const bulb = new THREE.MeshBasicMaterial({ color: '#a39c88' });
  box(bulb, [0.055, 0.008, 0.055], [0, 0.205, 0.025], lamp);
  const deskLight = lightSwitch([desk[0], desk[1] + 0.17, desk[2] + 0.08], 2.2, '#ffe1a0', 1.5);

  const fanPosition = [11.75, 2.46, 0.72];
  const fan = new THREE.Group();
  fan.position.set(...fanPosition);
  scene.add(fan);
  box(dark, [0.04, 0.21, 0.04], [fanPosition[0], fanPosition[1] + 0.11, fanPosition[2]]);
  fan.add(new THREE.Mesh(new THREE.CylinderGeometry(0.067, 0.067, 0.07, 20), cream));
  for (let index = 0; index < 3; index++) {
    const blade = new THREE.Group();
    blade.rotation.y = index * Math.PI * 2 / 3;
    box(dark, [0.39, 0.017, 0.107], [0.24, 0, 0], blade);
    fan.add(blade);
  }
  const ac = new THREE.Group();
  ac.position.set(13.72, 2.32, 1.24);
  ac.rotation.y = -Math.PI / 2;
  scene.add(ac);
  box(cream, [0.64, 0.16, 0.12], [0, 0, 0], ac);
  box(dark, [0.57, 0.023, 0.008], [0, -0.043, 0.063], ac);
  const acIndicator = new THREE.MeshBasicMaterial({ color: '#303632' });
  box(acIndicator, [0.026, 0.012, 0.005], [0.24, 0.026, 0.063], ac);
  const bedside = glowSwitch('BedDecors_Light_0', '#ffdaa0', 1.6);
  const bedsideLight = lightSwitch([13.49, 1.04, 1.58], 2.4, '#ffd1a0', 2);

  const curtains = setupCurtains(THREE, scene, updateShadows);
  let fanOn = false;
  const switches = {
    living: {
      5: (on) => curtains.set('living', on),
      7: lightSwitch([-4.85, 1.62, 1.54], 5),
    },
    kitchen: {
      0: lightSwitch([-1.8, 2.42, 0.25], 9),
      1: lightSwitch([-2.48, 1.52, -0.96], 4.5, '#fff1d6', 2),
      2: lightSwitch([-0.55, 2.02, 2.32], 5.5),
      3: (on) => { kitchenHood(on); hoodLight(on); },
    },
    work: {
      0: lightSwitch([4.6, 2.35, 0.2], 7),
      1: (on) => { deskLight(on); bulb.color.set(on ? '#fff0b7' : '#a39c88'); },
      2: (on) => { monitor(on); monitorGlow(on); },
      3: lightSwitch([5.45, 1.1, 0.35], 2.8, '#a1c4ff', 2.2),
    },
    bedroom: {
      0: lightSwitch([11.8, 2.51, 1.48], 9),
      1: (on) => { bedside(on); bedsideLight(on); },
      2: (on) => { fanOn = on; },
      3: (on) => acIndicator.color.set(on ? '#32c8ff' : '#303632'),
      4: lightSwitch([12.3, 2.57, -0.55], 5),
      5: (on) => curtains.set('bedroom', on),
      6: lightSwitch([13.38, 1.44, -0.25], 3, '#fff0cf', 1.8),
      7: lightSwitch([12.8, 0.25, 1.82], 0.95, '#ffc985', 1.5),
    },
  };
  return {
    set(room, index, enabled) { switches[room][index]?.(enabled); },
    get moving() { return fanOn || curtains.moving; },
    tick(dt) {
      if (fanOn) fan.rotation.y += 9 * dt;
      curtains.tick(dt);
    },
  };
}

function setupCurtains(THREE, scene, updateShadows) {
  const pieces = { living: [], bedroom: [] };
  const progress = { living: 0, bedroom: 0 };
  const target = { ...progress };
  const point = new THREE.Vector3();
  scene.traverse((mesh) => {
    if (!mesh.isMesh || !/^Curtatins_(?:White1|_97\.001)_0/.test(mesh.name)) return;
    const geometry = mesh.geometry.clone();
    const positions = geometry.attributes.position;
    const inverse = mesh.matrixWorld.clone().invert();
    const groups = { living: [], bedroom: [] };
    for (let index = 0; index < positions.count; index++) {
      point.fromBufferAttribute(positions, index).applyMatrix4(mesh.matrixWorld);
      if (point.x < -6.25 && point.z > 0.7 && point.z < 3.05) groups.living.push([index, point.clone()]);
      if (point.x > 9.8 && point.x < 13.3 && point.z < -1.17) groups.bedroom.push([index, point.clone()]);
    }
    for (const room of Object.keys(groups)) {
      if (groups[room].length) pieces[room].push({ geometry, inverse, vertices: groups[room] });
    }
    mesh.geometry = geometry;
  });
  const ranges = { living: [0.7, 2.99, 'z'], bedroom: [9.88, 13.2, 'x'] };
  return {
    set(room, open) { target[room] = Number(open); },
    get moving() { return Object.keys(progress).some((room) => progress[room] !== target[room]); },
    tick(dt) {
      for (const [room, [low, high, axis]] of Object.entries(ranges)) {
        if (progress[room] === target[room]) continue;
        const damped = THREE.MathUtils.damp(progress[room], target[room], 4.8, dt);
        const amount = Math.abs(damped - target[room]) < 0.004 ? target[room] : damped;
        progress[room] = amount;
        for (const { geometry, inverse, vertices } of pieces[room]) {
          const positions = geometry.attributes.position;
          for (const [index, original] of vertices) {
            point.copy(original);
            const edge = original[axis] < (low + high) / 2 ? low : high;
            point[axis] = THREE.MathUtils.lerp(original[axis], edge, amount * 0.83);
            point.applyMatrix4(inverse);
            positions.setXYZ(index, point.x, point.y, point.z);
          }
          positions.needsUpdate = true;
        }
        if (amount === target[room]) updateShadows();
      }
    },
  };
}
