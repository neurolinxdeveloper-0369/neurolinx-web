import * as THREE from './node_modules/three/build/three.module.js';

const hero = document.querySelector('#home');
const stage = hero.querySelector('.hero-galaxy');
const container = stage.querySelector('.hero-galaxy-view');
const img = stage.querySelector('img');
const canvas = container.querySelector('canvas');

function start() {
  if (!img.naturalWidth) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  let animationFrameId;

  // 1. Scene, Camera, Renderer
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    48,
    1,
    0.1,
    2000
  );
  camera.position.set(0, 0, 240);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // 2. Texture Generation
  const createStarTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.12, 'rgba(255, 255, 255, 0.9)');
    gradient.addColorStop(0.35, 'rgba(195, 230, 255, 0.45)');
    gradient.addColorStop(0.7, 'rgba(125, 200, 255, 0.12)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  };

  const starTex = createStarTexture();

  // 3. Galaxy Group
  const galaxyGroup = new THREE.Group();
  scene.add(galaxyGroup);

  // 4. Color Palette
  const colorWhite = new THREE.Color('#ffffff');
  const colorCyan = new THREE.Color('#bde8ff');
  const colorIce = new THREE.Color('#7dd3fc');
  const colorGold = new THREE.Color('#ffd166');
  const colorAmber = new THREE.Color('#fb923c');

  let positions, posLogo, velocities;
  let particleCount = 0;
  let geometry, material;

  // 5. Load and Sample Logo Shape
  function buildParticles() {
    const sampleCanvas = document.createElement('canvas');
    const ctx = sampleCanvas.getContext('2d');

    const sampleWidth = 560; // Wide presence
    const imgScale = sampleWidth / img.width;
    const sampleHeight = Math.round(img.height * imgScale);

    sampleCanvas.width = sampleWidth;
    sampleCanvas.height = sampleHeight;

    ctx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
    const imgData = ctx.getImageData(0, 0, sampleWidth, sampleHeight);

    const rawLogo = [];
    const rawColors = [];
    const rawSizes = [];

    const step = Math.max(2, Math.ceil(Math.max(sampleWidth, sampleHeight) / 210));

    for (let y = 0; y < sampleHeight; y += step) {
      for (let x = 0; x < sampleWidth; x += step) {
        const idx = (y * sampleWidth + x) * 4;
        const r = imgData.data[idx];
        const g = imgData.data[idx + 1];
        const b = imgData.data[idx + 2];
        const alpha = imgData.data[idx + 3];

        const isStroke = alpha > 45 && (r > 30 || g > 30 || b > 30);

        if (isStroke) {
          const worldScale = 204 / Math.max(sampleWidth, sampleHeight);
          const baseX = (x - sampleWidth / 2) * worldScale;
          const baseY = -(y - sampleHeight / 2) * worldScale;

          const countPerPixel = Math.random() < 0.4 ? 1 : 2;

          for (let k = 0; k < countPerPixel; k++) {
            const jX = baseX + (Math.random() - 0.5) * 3.0;
            const jY = baseY + (Math.random() - 0.5) * 3.0;
            const jZ = (Math.random() - 0.5) * 28.0;

            rawLogo.push(jX, jY, jZ);

            const randCol = Math.random();
            let pColor;
            let pSize;

            if (randCol < 0.50) {
              pColor = colorWhite;
              pSize = Math.random() * 1.8 + 1.6;
            } else if (randCol < 0.75) {
              pColor = colorCyan;
              pSize = Math.random() * 2.0 + 1.8;
            } else if (randCol < 0.88) {
              pColor = colorIce;
              pSize = Math.random() * 2.2 + 1.9;
            } else if (randCol < 0.96) {
              pColor = colorGold;
              pSize = Math.random() * 2.4 + 2.0;
            } else {
              pColor = colorAmber;
              pSize = Math.random() * 2.2 + 1.9;
            }

            // Bright anchor stars
            if (Math.random() < 0.04) {
              pSize = Math.random() * 3.5 + 4.5;
              pColor = colorWhite;
            }

            rawColors.push(pColor.r, pColor.g, pColor.b);
            rawSizes.push(pSize);
          }
        }
      }
    }

    // Add ambient background stardust (~2,600 particles)
    const ambientCount = 2600;
    for (let a = 0; a < ambientCount; a++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 25 + Math.pow(Math.random(), 1.4) * 110;
      const aX = Math.cos(angle) * radius * 1.3 + (Math.random() - 0.5) * 25;
      const aY = Math.sin(angle) * radius * 0.9 + (Math.random() - 0.5) * 25;
      const aZ = (Math.random() - 0.5) * 60;

      rawLogo.push(aX, aY, aZ);

      const rand = Math.random();
      const aCol = rand < 0.45 ? colorCyan : rand < 0.75 ? colorIce : colorGold;
      rawColors.push(aCol.r, aCol.g, aCol.b);
      rawSizes.push(Math.random() * 1.5 + 0.8);
    }

    particleCount = rawLogo.length / 3;

    // Initialize coordinate arrays
    posLogo = new Float32Array(rawLogo);
    positions = posLogo.slice();
    velocities = new Float32Array(positions.length);

    geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(rawColors, 3));
    geometry.setAttribute('size', new THREE.Float32BufferAttribute(rawSizes, 1));

    // Shader Material
    material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: starTex },
        uTime: { value: 0 },
        uPointScale: { value: renderer.getPixelRatio() }
      },
      vertexShader: `
        uniform float uTime;
        uniform float uPointScale;
        attribute vec3 color;
        attribute float size;
        varying vec3 vColor;
        
        void main() {
          vColor = color;
          vec3 pos = position;

          // Subtle organic astral drift
          pos.x += sin(uTime * 0.7 + pos.y * 0.08) * 0.5;
          pos.y += cos(uTime * 0.6 + pos.x * 0.08) * 0.5;
          pos.z += sin(uTime * 0.5 + pos.z * 0.08) * 0.7;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * (255.0 / -mvPosition.z) * uPointScale;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        varying vec3 vColor;
        
        void main() {
          vec4 tex = texture2D(uTexture, gl_PointCoord);
          gl_FragColor = vec4(vColor * tex.r * 1.35, tex.a * 1.05);
        }
      `,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true
    });

    const particles = new THREE.Points(geometry, material);
    particles.frustumCulled = false;
    galaxyGroup.add(particles);
  }

  // 6. Pointer tracking
  const mouseNDC = new THREE.Vector2(-9999, -9999);
  let isDragging = false;

  function onPointerMove(event) {
    const bounds = canvas.getBoundingClientRect();
    mouseNDC.x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    mouseNDC.y = 1 - (event.clientY - bounds.top) / bounds.height * 2;
  }

  function clearPointer() {
    mouseNDC.set(-9999, -9999);
    isDragging = false;
  }

  hero.addEventListener('pointermove', onPointerMove);
  hero.addEventListener('pointerleave', clearPointer);
  hero.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('a, button')) return;
    onPointerMove(event);
    isDragging = true;
  });
  window.addEventListener('pointerup', (event) => {
    isDragging = false;
    if (event.pointerType !== 'mouse') clearPointer();
  });
  window.addEventListener('pointercancel', clearPointer);
  window.addEventListener('blur', clearPointer);

  function handleResize() {
    const { clientWidth, clientHeight } = container;
    if (!clientWidth || !clientHeight) return;
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(clientWidth, clientHeight, false);
    renderer.render(scene, camera);
  }

  new ResizeObserver(handleResize).observe(container);
  // 7. Raycaster Setup
  const raycaster = new THREE.Raycaster();
  const zPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const localMouse = new THREE.Vector3();

  // 8. Animation & Physics Loop
  const animate = () => {
    animationFrameId = requestAnimationFrame(animate);
    const elapsedTime = performance.now() / 1000;

    // Update shader time
    if (material) {
      material.uniforms.uTime.value = elapsedTime;
    }

    // Lock galaxy rotation & position
    galaxyGroup.position.set(0, 0, 0);
    galaxyGroup.rotation.set(0, 0, 0);

    // Subtle breathing scale
    const breathScale = 1.0 + Math.sin(elapsedTime * 1.8) * 0.012;
    galaxyGroup.scale.set(breathScale, breathScale, 1.0);

    // Raycast mouse
    raycaster.setFromCamera(mouseNDC, camera);
    if (raycaster.ray.intersectPlane(zPlane, hit)) {
      localMouse.copy(hit);
      galaxyGroup.worldToLocal(localMouse);
    } else {
      localMouse.set(9999, 9999, 0);
    }

    if (particleCount > 0) {
      const repelRadius = isDragging ? 100 : 48;
      const repelStrength = isDragging ? 5.2 : 1.7;
      const springFactor = 0.045;
      const damping = 0.88;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const cx = positions[i3];
        const cy = positions[i3 + 1];
        const cz = positions[i3 + 2];

        let vx = velocities[i3];
        let vy = velocities[i3 + 1];
        let vz = velocities[i3 + 2];

        // Interactive mouse wake
        const dx = cx - localMouse.x;
        const dy = cy - localMouse.y;
        const dz = cz - localMouse.z;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < repelRadius * repelRadius && distSq > 0.1) {
          const dist = Math.sqrt(distSq);
          const force = (1.0 - dist / repelRadius) * repelStrength;
          vx += (dx / dist) * force;
          vy += (dy / dist) * force;
          vz += (dz / dist) * force * 0.6;
        }

        // Elastic spring return toward the logo shape
        vx += (posLogo[i3] - cx) * springFactor;
        vy += (posLogo[i3 + 1] - cy) * springFactor;
        vz += (posLogo[i3 + 2] - cz) * springFactor;

        // Damping
        vx *= damping;
        vy *= damping;
        vz *= damping;

        // Update position
        positions[i3] = cx + vx;
        positions[i3 + 1] = cy + vy;
        positions[i3 + 2] = cz + vz;

        velocities[i3] = vx;
        velocities[i3 + 1] = vy;
        velocities[i3 + 2] = vz;
      }

      geometry.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  };

  buildParticles();
  handleResize();

  let visible = true;
  function syncAnimation() {
    cancelAnimationFrame(animationFrameId);
    if (!document.hidden && visible && !motion.matches) animate();
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncAnimation();
  }).observe(container);
  document.addEventListener('visibilitychange', syncAnimation);
  motion.addEventListener('change', syncAnimation);
  stage.classList.add('is-animated');
  syncAnimation();

}

if (img.complete) start();
else img.addEventListener('load', start, { once: true });
