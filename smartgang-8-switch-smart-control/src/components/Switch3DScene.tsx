import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  GangSwitch,
  SwitchFinish,
  SWITCH_FINISHES,
} from '../utils/switchLogic.ts';
import {
  createBrushedMetalTexture,
  createWallTexture,
  createGangFaceTexture,
  createPCBTexture,
} from '../utils/proceduralTextures.ts';

const faceplateOverlays = {
  none: '',
  light: 'rgba(255, 255, 255, 0.28)',
  dark: 'rgba(18, 25, 36, 0.38)',
  black: 'rgba(0, 0, 0, 0.68)',
};

export type FaceplateOverlay = keyof typeof faceplateOverlays;

interface Switch3DSceneProps {
  gangs: GangSwitch[];
  onToggleGang: (id: number) => void;
  finish: SwitchFinish;
  explodedFactor: number; // 0 to 1
  cameraPreset: 'front' | 'isometric' | 'side' | 'macro';
  soundEnabled: boolean;
  transparentBackdrop?: boolean;
  resetVersion?: number;
  iconsOnly?: boolean;
  expandedView?: boolean;
  faceplateArtwork?: HTMLImageElement;
  faceplateOverlay?: FaceplateOverlay;
  assemblyScale?: readonly [number, number, number];
  faceplateScale?: readonly [number, number];
  closedHousing?: boolean;
  lockRotation?: boolean;
  zoom?: number;
}

// Pre-allocated scratch objects for zero-GC animation loop
const _vec3 = new THREE.Vector3();
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _raycaster = new THREE.Raycaster();
const _mouse = new THREE.Vector2();
const FACEPLATE_WIDTH = 4.56;
const FACEPLATE_HEIGHT = 2.36;
const STACKED_PANEL_GAP = 0.075;

interface GangMeshRef {
  id: number;
  group: THREE.Group;
  rockerMesh: THREE.Mesh;
  labelMesh: THREE.Mesh;
  ledMesh: THREE.Mesh;
  ledMaterial: THREE.MeshBasicMaterial;
  labelMaterial: THREE.MeshStandardMaterial | THREE.MeshBasicMaterial;
  baseZ: number;
  targetRotationX: number;
  currentRotationX: number;
}

export const Switch3DScene: React.FC<Switch3DSceneProps> = ({
  gangs,
  onToggleGang,
  finish,
  explodedFactor,
  cameraPreset,
  transparentBackdrop = false,
  resetVersion = 0,
  iconsOnly = false,
  expandedView = false,
  faceplateArtwork,
  faceplateOverlay = 'none',
  assemblyScale,
  faceplateScale,
  closedHousing = false,
  lockRotation = false,
  zoom = 1,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const assemblyScaleRef = useRef(assemblyScale);
  assemblyScaleRef.current = assemblyScale;
  const faceplateScaleRef = useRef(faceplateScale);
  faceplateScaleRef.current = faceplateScale;
  const lockRotationRef = useRef(lockRotation);
  lockRotationRef.current = lockRotation;
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const hasArtwork = Boolean(faceplateArtwork);

  // Mutable refs to pass props into stable render loop
  const gangsRef = useRef(gangs);
  gangsRef.current = gangs;

  const onToggleGangRef = useRef(onToggleGang);
  onToggleGangRef.current = onToggleGang;

  const finishRef = useRef(finish);
  finishRef.current = finish;

  const explodedRef = useRef(explodedFactor);
  explodedRef.current = explodedFactor;

  const cameraPresetRef = useRef(cameraPreset);
  cameraPresetRef.current = cameraPreset;
  const resetVersionRef = useRef(resetVersion);
  resetVersionRef.current = resetVersion;
  const expandedViewRef = useRef(expandedView);
  expandedViewRef.current = expandedView;

  const gangMeshesRef = useRef<GangMeshRef[]>([]);
  const layerGroupsRef = useRef<{
    wall: THREE.Group;
    rearBoard: THREE.Group | null;
    pcb: THREE.Group;
    chassis: THREE.Group;
    faceplate: THREE.Group;
    gangsLayer: THREE.Group;
  } | null>(null);

  const materialsRef = useRef<{
    plate: THREE.MeshPhysicalMaterial;
    bezel: THREE.MeshStandardMaterial;
    rocker: THREE.MeshPhysicalMaterial;
    pcb: THREE.MeshStandardMaterial;
    brushedTexture: THREE.CanvasTexture;
  } | null>(null);

  // Hover state
  const hoveredGangIdRef = useRef<number | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const isHeadless =
      typeof navigator !== 'undefined' &&
      (navigator.webdriver || /HeadlessChrome/i.test(navigator.userAgent));

    // Scene & Camera
    const scene = new THREE.Scene();
    if (!transparentBackdrop) scene.background = new THREE.Color(0x080b11);
    scene.fog = new THREE.Fog(0x080b11, 8, 22);

    // Dynamic camera distance based on viewport aspect ratio
    const aspect = width / height;
    const baseZ = aspect < 1.2 ? Math.min(13, 7.5 / Math.max(0.6, aspect)) : 7.4;
    const camera = new THREE.PerspectiveCamera(36, aspect, 0.1, 50);
    camera.position.set(0, 0, baseZ);

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isHeadless,
      alpha: transparentBackdrop,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isHeadless ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isHeadless;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Studio Environment Reflection via RoomEnvironment & PMREMGenerator
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Studio 3-Point Lighting Rig
    // 1. Warm Key Light
    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.2);
    keyLight.position.set(3.5, 4.5, 5);
    keyLight.castShadow = !isHeadless;
    if (!isHeadless) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 15;
      keyLight.shadow.camera.left = -3;
      keyLight.shadow.camera.right = 3;
      keyLight.shadow.camera.top = 2.5;
      keyLight.shadow.camera.bottom = -2.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // 2. Cool Fill Light
    const fillLight = new THREE.DirectionalLight(0x7dd3fc, 0.7);
    fillLight.position.set(-4, -1, 3);
    scene.add(fillLight);

    // 3. Cool/Warm Hemisphere Fill
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.6);
    scene.add(hemiLight);

    // 4. Subtle Specular Rim Light from above
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.9);
    rimLight.position.set(0, 6, -2);
    scene.add(rimLight);

    // Procedural Textures
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const brushedTex = createBrushedMetalTexture();
    const wallTex = createWallTexture();
    const pcbTex = createPCBTexture();

    // Materials based on initial finish
    const curFinish = SWITCH_FINISHES[finishRef.current];

    const plateMat = new THREE.MeshPhysicalMaterial({
      color: curFinish.plateColor,
      roughness: curFinish.plateRoughness,
      metalness: curFinish.plateMetalness,
      clearcoat: iconsOnly ? 1 : 0.4,
      clearcoatRoughness: 0.1,
      roughnessMap: iconsOnly ? null : brushedTex,
    });

    const bezelMat = new THREE.MeshStandardMaterial({
      color: curFinish.bezelColor,
      roughness: curFinish.bezelRoughness,
      metalness: curFinish.bezelMetalness,
      bumpMap: brushedTex,
      bumpScale: 0.002,
    });

    const rockerMat = new THREE.MeshPhysicalMaterial({
      color: curFinish.rockerColor,
      roughness: curFinish.rockerRoughness,
      metalness: curFinish.rockerMetalness,
      clearcoat: 0.25,
      clearcoatRoughness: 0.15,
    });

    const pcbMat = new THREE.MeshStandardMaterial({
      map: pcbTex,
      roughness: 0.45,
      metalness: 0.65,
    });

    materialsRef.current = {
      plate: plateMat,
      bezel: bezelMat,
      rocker: rockerMat,
      pcb: pcbMat,
      brushedTexture: brushedTex,
    };

    // Root Assembly Group
    const rootAssembly = new THREE.Group();
    scene.add(rootAssembly);

    // Distinct Procedural Layers for Exploded View:
    // 1. Wall Mount Group
    const wallGroup = new THREE.Group();
    rootAssembly.add(wallGroup);

    // Wall plane with architectural bump
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x181c24,
      roughness: 0.95,
      metalness: 0.05,
      bumpMap: wallTex,
      bumpScale: 0.008,
    });
    const wallMesh = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), wallMat);
    wallMesh.position.z = -0.7;
    wallMesh.receiveShadow = !isHeadless;
    if (!transparentBackdrop) wallGroup.add(wallMesh);
    else {
      wallMesh.geometry.dispose();
      wallMat.dispose();
    }

    // Wall Inset Electrical Backbox (Flush Gang Mounting Box)
    const boxMat = new THREE.MeshStandardMaterial({
      color: 0x272e3b,
      roughness: 0.8,
      metalness: 0.2,
    });
    const boxMesh = new THREE.Mesh(new THREE.BoxGeometry(4.7, 2.5, 0.4), boxMat);
    boxMesh.position.z = iconsOnly ? -0.75 : -0.5;
    wallGroup.add(boxMesh);
    const outputLabels = gangsRef.current.map((_, index) => `L${index + 1}`);
    const assembledBox = closedHousing ? new THREE.Group() : null;
    if (assembledBox) {
      rootAssembly.add(assembledBox);
      const banks = [
        { left: -1.72, pitch: 0.21, labels: ['L', 'N'], input: true },
        { left: -0.93, pitch: Math.min(0.29, 2.85 / outputLabels.length), labels: outputLabels, input: false },
      ];
      const plastic = new THREE.MeshStandardMaterial({ color: 0x45823c, roughness: 0.64 });
      const screw = new THREE.MeshStandardMaterial({ color: 0xc3c9cf, metalness: 0.65, roughness: 0.38 });
      const recess = new THREE.MeshBasicMaterial({ color: 0x101513 });

      function addHousingBlock(width: number, height: number, depth: number, x: number, y: number, z: number, material: THREE.Material) {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
        mesh.position.set(x, y, z);
        assembledBox!.add(mesh);
      }

      addHousingBlock(4.15, 1.66, 0.72, 0, 0.175, -0.34, boxMat);
      addHousingBlock(4.15, 0.35, 0.15, 0, -0.83, -0.055, boxMat);
      const redWire = new THREE.MeshStandardMaterial({ color: 0xcd262b, roughness: 0.45 });
      const blackWire = new THREE.MeshStandardMaterial({ color: 0x131419, roughness: 0.45 });

      function addWire(material: THREE.Material, points: [number, number, number][]) {
        const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
        assembledBox!.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.029, 8, false), material));
      }

      let wallEdge = -2.075;
      for (const bank of banks) {
        const bankWidth = bank.pitch * bank.labels.length;
        addHousingBlock(bank.left - wallEdge, 0.35, 0.57, (bank.left + wallEdge) / 2, -0.83, -0.415, boxMat);
        wallEdge = bank.left + bankWidth;
        const labelsCanvas = document.createElement('canvas');
        labelsCanvas.width = bank.labels.length * 96;
        labelsCanvas.height = 64;
        const context = labelsCanvas.getContext('2d');
        if (context) {
          context.fillStyle = '#fafafa';
          context.font = 'bold 36px sans-serif';
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          bank.labels.forEach((label, index) => context.fillText(label, index * 96 + 48, 32));
          const ink = new THREE.CanvasTexture(labelsCanvas);
          ink.colorSpace = THREE.SRGBColorSpace;
          const plate = new THREE.Mesh(new THREE.PlaneGeometry(bankWidth, 0.13),
            new THREE.MeshBasicMaterial({ map: ink, transparent: true, depthWrite: false }));
          plate.rotation.x = Math.PI / 2;
          plate.position.set(bank.left + bankWidth / 2, -1.007, -0.09);
          assembledBox.add(plate);
        }
        bank.labels.forEach((_, index) => {
          const x = bank.left + (index + 0.5) * bank.pitch;
          const cell = bank.pitch - 0.022;
          addHousingBlock(cell, 0.25, 0.46, x, -0.805, -0.412, plastic);
          const head = new THREE.Mesh(new THREE.CylinderGeometry(0.063, 0.063, 0.018, 16), screw);
          head.position.set(x, -0.938, -0.41);
          assembledBox.add(head);
          addHousingBlock(0.091, 0.003, 0.015, x, -0.948, -0.41, recess);
          const port = new THREE.Mesh(new THREE.CircleGeometry(0.054, 16), recess);
          port.rotation.y = Math.PI;
          port.position.set(x, -0.825, -0.643);
          assembledBox.add(port);
          if (bank.input) {
            const neutral = index === 1;
            addWire(neutral ? blackWire : redWire, [
              [x, -0.825, -0.64],
              [x, -0.89, -0.92],
              [x - 0.15, -1.45, -1.03],
              [x - 0.15, -1.55, -1.03],
            ]);
          } else {
            addWire(redWire, [
              [x, -0.825, -0.64], [x, -0.9, -0.85], [x, -1.25, -0.98],
            ]);
            addHousingBlock(0.15, 0.16, 0.12, x, -1.32, -0.98, recess);
            addWire(blackWire, [
              [x, -1.37, -0.98], [x, -1.53, -0.99], [x, -1.75, -1.03],
            ]);
          }
        });
      }
      addHousingBlock(2.075 - wallEdge, 0.35, 0.57, (wallEdge + 2.075) / 2, -0.83, -0.415, boxMat);
    }

    // Soft Radial Contact Shadow plane directly behind faceplate
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(128, 128, 30, 128, 128, 128);
      grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
      grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.3)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 3.6), shadowMat);
    contactShadow.position.z = -0.48;
    if (!transparentBackdrop) wallGroup.add(contactShadow);
    else {
      contactShadow.geometry.dispose();
      shadowMat.dispose();
    }

    // 2. Internal PCB Layer Group (Circuit board, relays, MCU, grounding brackets)
    const pcbGroup = new THREE.Group();
    rootAssembly.add(pcbGroup);

    const pcbBoard = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.2, 0.04), pcbMat);
    pcbBoard.position.z = -0.25;
    pcbBoard.castShadow = !isHeadless;
    pcbGroup.add(pcbBoard);

    const rearBoard = iconsOnly ? new THREE.Group() : null;
    if (rearBoard) {
      rearBoard.position.z = -0.51;
      rootAssembly.add(rearBoard);

      const green = new THREE.MeshStandardMaterial({ color: 0x16744a, roughness: 0.56 });
      const terminal = new THREE.MeshStandardMaterial({ color: 0x83b655, roughness: 0.55 });
      const black = new THREE.MeshStandardMaterial({ color: 0x202328, roughness: 0.67 });
      const yellow = new THREE.MeshStandardMaterial({ color: 0xe9bd22, roughness: 0.48 });
      const blue = new THREE.MeshStandardMaterial({ color: 0x146db2, roughness: 0.42 });
      const metal = new THREE.MeshStandardMaterial({ color: 0xc5cbd0, metalness: 0.65, roughness: 0.3 });
      const ink = new THREE.MeshStandardMaterial({ color: 0x70b68d, roughness: 0.8 });

      function block(width: number, height: number, depth: number, x: number, y: number, z: number, material: THREE.Material) {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
        mesh.position.set(x, y, z);
        rearBoard!.add(mesh);
      }

      function cylinder(radius: number, depth: number, x: number, y: number, z: number, material: THREE.Material) {
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth, 20), material);
        mesh.rotation.x = Math.PI / 2;
        mesh.position.set(x, y, z);
        rearBoard!.add(mesh);
      }

      block(4.27, 1.51, 0.045, 0, 0, 0, green);
      const outputPitch = Math.min(0.335, 2.7 / outputLabels.length);
      block(outputPitch * outputLabels.length, 0.32, 0.17, -0.11, -0.49, 0.108, terminal);
      for (let index = 0; index < outputLabels.length; index++) {
        const x = -0.11 + (index + 0.5 - outputLabels.length / 2) * outputPitch;
        block(outputPitch * 0.8, 0.46, 0.145, x, 0.01, 0.095, black);
        cylinder(0.065, 0.012, x, -0.49, 0.198, metal);
        block(0.09, 0.014, 0.004, x, -0.49, 0.206, black);
        block(0.011, 0.16, 0.002, x, 0.31, 0.024, ink);
      }
      block(0.36, 0.3, 0.17, -1.82, -0.45, 0.108, terminal);
      block(0.32, 0.38, 0.18, -1.77, 0.27, 0.113, yellow);
      block(0.25, 0.2, 0.155, -1.54, 0.51, 0.1, yellow);
      cylinder(0.105, 0.11, -1.84, -0.06, 0.077, blue);
      for (const x of [-0.84, -0.24, 0.36]) {
        cylinder(0.089, 0.16, x, 0.51, 0.104, black);
        cylinder(0.077, 0.012, x, 0.51, 0.19, metal);
      }
      block(0.29, 0.24, 0.045, 1.57, 0.11, 0.046, black);
      block(0.23, 0.41, 0.11, 1.78, -0.35, 0.078, black);
      for (const x of [-1.99, 1.99]) {
        for (const y of [-0.62, 0.62]) cylinder(0.074, 0.027, x, y, 0.037, metal);
      }
    }

    // 3. Structural Steel Sub-Chassis Mounting Frame
    const chassisGroup = new THREE.Group();
    chassisGroup.visible = !iconsOnly;
    rootAssembly.add(chassisGroup);

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x5a6372,
      roughness: 0.3,
      metalness: 0.85,
    });
    const subChassis = new THREE.Mesh(new THREE.BoxGeometry(4.55, 2.35, 0.06), steelMat);
    subChassis.position.z = -0.08;
    chassisGroup.add(subChassis);

    // 4. Front Faceplate & Outer Bezel Trim
    const faceplateGroup = new THREE.Group();
    rootAssembly.add(faceplateGroup);

    // Luxury Chamfered Bezel
    const bezelMesh = new THREE.Mesh(new THREE.BoxGeometry(4.68, 2.48, 0.1), bezelMat);
    bezelMesh.position.z = 0.05;
    bezelMesh.visible = !iconsOnly;
    bezelMesh.castShadow = !isHeadless;
    bezelMesh.receiveShadow = !isHeadless;
    faceplateGroup.add(bezelMesh);

    const stackedFaceplates = iconsOnly && gangsRef.current.length === 16;
    const nonReflectivePlate = closedHousing ? new THREE.MeshBasicMaterial({ color: 0x14171d, toneMapped: false }) : null;
    const faceplates: THREE.Mesh[] = [];
    const plateHeight = stackedFaceplates ? (FACEPLATE_HEIGHT - STACKED_PANEL_GAP) / 2 : FACEPLATE_HEIGHT;
    const plateGeometry = new THREE.BoxGeometry(FACEPLATE_WIDTH, plateHeight, 0.08);
    const plateOffset = (plateHeight + STACKED_PANEL_GAP) / 2;
    for (const y of stackedFaceplates ? [plateOffset, -plateOffset] : [0]) {
      const plate = new THREE.Mesh(plateGeometry, plateMat);
      plate.position.set(0, y, 0.09);
      plate.castShadow = !isHeadless;
      faceplateGroup.add(plate);
      faceplates.push(plate);
    }
    if (stackedFaceplates) {
      const seamCover = new THREE.Mesh(
        new THREE.BoxGeometry(FACEPLATE_WIDTH, STACKED_PANEL_GAP + 0.02, 0.035),
        new THREE.MeshBasicMaterial({ color: 0x090b0e }),
      );
      seamCover.position.z = 0.106;
      faceplateGroup.add(seamCover);
    }
    const plateCorners = [
      new THREE.Vector3(-FACEPLATE_WIDTH / 2, -FACEPLATE_HEIGHT / 2, 0.13),
      new THREE.Vector3(-FACEPLATE_WIDTH / 2, FACEPLATE_HEIGHT / 2, 0.13),
      new THREE.Vector3(FACEPLATE_WIDTH / 2, -FACEPLATE_HEIGHT / 2, 0.13),
      new THREE.Vector3(FACEPLATE_WIDTH / 2, FACEPLATE_HEIGHT / 2, 0.13),
    ];

    // Gang Separation Divider Ribs (4 columns x 2 rows = 8 switch positions)
    const dividerMat = new THREE.MeshStandardMaterial({
      color: 0x0a0c10,
      roughness: 0.5,
      metalness: 0.4,
    });
    // Horizontal divider
    const hDivider = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.03, 0.03), dividerMat);
    hDivider.position.set(0, 0, 0.14);
    hDivider.visible = !iconsOnly;
    faceplateGroup.add(hDivider);
    // Vertical dividers
    for (let c = 1; c <= 3; c++) {
      const vDivider = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.1, 0.03), dividerMat);
      vDivider.position.set(-2.15 + c * 1.075, 0, 0.14);
      vDivider.visible = !iconsOnly;
      faceplateGroup.add(vDivider);
    }

    // 5. Gangs Layer (8 Tactile Rocker / Capacitive Touch Modules)
    const gangsGroup = new THREE.Group();
    (iconsOnly ? faceplateGroup : rootAssembly).add(gangsGroup);

    // Store layer groups for exploded view animation
    layerGroupsRef.current = {
      wall: wallGroup,
      rearBoard,
      pcb: pcbGroup,
      chassis: chassisGroup,
      faceplate: faceplateGroup,
      gangsLayer: gangsGroup,
    };

    const visibleGangs = gangsRef.current;
    const columns = visibleGangs.length <= 4 ? 2 : 4;
    const rows = Math.ceil(visibleGangs.length / columns);
    const colXs = Array.from({ length: columns }, (_, col) => (col + 0.5) * 4.28 / columns - 2.14);
    const rowYs = Array.from({ length: rows }, (_, row) => 1.04 - (row + 0.5) * 2.08 / rows);
    const iconScale = Math.min(1, 2 / rows);
    const gangWidth = 0.98 * iconScale;
    const gangHeight = 0.94 * iconScale;
    const gangDepth = 0.06;

    if (iconsOnly) {
      const springMaterial = new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: 0.72, roughness: 0.27 });
      const padMaterial = new THREE.MeshStandardMaterial({ color: 0x9b571e, metalness: 0.65, roughness: 0.35 });
      const turns = 6;
      const segments = turns * 24;
      const points = Array.from({ length: segments + 1 }, (_, index) => {
        const progress = index / segments;
        const angle = progress * Math.PI * 2 * turns;
        const radius = THREE.MathUtils.lerp(0.105, 0.22, progress);
        return new THREE.Vector3(radius * Math.cos(angle), radius * Math.sin(angle), progress * 0.27);
      });
      const springGeometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), segments, 0.012, 8, false);
      const padGeometry = new THREE.RingGeometry(0.077, 0.134, 32);

      for (const x of colXs) {
        for (const y of rowYs) {
          const pad = new THREE.Mesh(padGeometry, padMaterial);
          pad.position.set(x, y, -0.219);
          const spring = new THREE.Mesh(springGeometry, springMaterial);
          spring.position.set(x, y, -0.208);
          pcbGroup.add(pad, spring);
        }
      }
    }

    const gangMeshList: GangMeshRef[] = [];

    for (let i = 0; i < visibleGangs.length; i++) {
      const gangData = visibleGangs[i];
      const col = i % columns;
      const row = Math.floor(i / columns);
      const posX = colXs[col];
      const posY = rowYs[row];

      const gangModule = new THREE.Group();
      gangModule.position.set(posX, posY, iconsOnly ? 0.132 : 0.13);
      gangModule.userData = { gangId: gangData.id };
      gangsGroup.add(gangModule);

      // Gang Rocker/Touch Physical Plate
      const rockerGeo = new THREE.BoxGeometry(gangWidth, gangHeight, gangDepth);
      const rockerMesh = new THREE.Mesh(rockerGeo, rockerMat);
      rockerMesh.castShadow = !isHeadless;
      rockerMesh.receiveShadow = !isHeadless;
      rockerMesh.visible = !iconsOnly;
      rockerMesh.userData = { gangId: gangData.id };
      gangModule.add(rockerMesh);

      // Dual-state Glowing LED status indicator (Bottom line indicator on the rocker)
      const ledGeo = new THREE.BoxGeometry(0.55, 0.04, 0.015);
      const initialLedColor = gangData.isOn ? curFinish.accentColor : '#1e293b';
      const ledMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(initialLedColor),
      });
      const ledMesh = new THREE.Mesh(ledGeo, ledMat);
      ledMesh.position.set(0, -0.34, gangDepth / 2 + 0.01);
      ledMesh.visible = !iconsOnly;
      gangModule.add(ledMesh);

      // Procedural Laser-etched Face Texture
      const isDark = iconsOnly ? curFinish.id === 'obsidian' : curFinish.id !== 'polar_white';
      const faceTex = createGangFaceTexture(gangData, isDark, curFinish.accentColor, maxAniso, iconsOnly);
      const labelMat = iconsOnly ? new THREE.MeshBasicMaterial({
        map: faceTex,
        transparent: true,
        toneMapped: false,
      }) : new THREE.MeshStandardMaterial({
        map: faceTex,
        transparent: true,
        roughness: 0.35,
        metalness: 0.1,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });

      const labelMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(gangWidth * 0.95, gangHeight * 0.95),
        labelMat
      );
      labelMesh.position.set(0, 0, iconsOnly ? 0 : gangDepth / 2 + 0.005);
      labelMesh.userData = { gangId: gangData.id };
      gangModule.add(labelMesh);

      gangMeshList.push({
        id: gangData.id,
        group: gangModule,
        rockerMesh,
        labelMesh,
        ledMesh,
        ledMaterial: ledMat,
        labelMaterial: labelMat,
        baseZ: 0.13,
        targetRotationX: gangData.isOn ? -0.06 : 0.06,
        currentRotationX: gangData.isOn ? -0.06 : 0.06,
      });
    }

    gangMeshesRef.current = gangMeshList;

    // Pre-warm shaders
    renderer.compile(scene, camera);

    // Interactive Raycasting & Pointer Tracking
    let isPointerDown = false;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let hasMovedMuch = false;

    // Orbit angles
    let targetAzimuth = 0;
    let currentAzimuth = 0;
    let targetElevation = 0;
    let currentElevation = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      hasMovedMuch = false;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isPointerDown) {
        const dx = e.clientX - pointerStartX;
        const dy = e.clientY - pointerStartY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
          hasMovedMuch = true;
        }
        if (!lockRotationRef.current) {
          targetAzimuth += dx * 0.005;
          targetElevation += dy * 0.005;
          if (!closedHousing) targetElevation = Math.max(-0.6, Math.min(0.6, targetElevation));
        }
        pointerStartX = e.clientX;
        pointerStartY = e.clientY;
      } else {
        // Raycast hover check
        _raycaster.setFromCamera(_mouse, camera);
        const clickableMeshes = gangMeshesRef.current.map((g) => iconsOnly ? g.labelMesh : g.rockerMesh);
        const intersects = _raycaster.intersectObjects(clickableMeshes);
        if (intersects.length > 0) {
          const hitId = intersects[0].object.userData.gangId;
          hoveredGangIdRef.current = hitId;
          renderer.domElement.style.cursor = 'pointer';
        } else {
          hoveredGangIdRef.current = null;
          renderer.domElement.style.cursor = lockRotationRef.current ? 'default' : 'grab';
        }
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isPointerDown) return;
      if (!hasMovedMuch) {
        // Direct gang tap / click detection!
        const rect = renderer.domElement.getBoundingClientRect();
        _mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        _mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        _raycaster.setFromCamera(_mouse, camera);
        const clickableMeshes = gangMeshesRef.current.map((g) => iconsOnly ? g.labelMesh : g.rockerMesh);
        const intersects = _raycaster.intersectObjects(clickableMeshes);
        if (intersects.length > 0) {
          const clickedId = intersects[0].object.userData.gangId;
          if (clickedId) {
            onToggleGangRef.current(clickedId);
          }
        }
      }
      isPointerDown = false;
      renderer.domElement.style.cursor = hoveredGangIdRef.current ? 'pointer' : lockRotationRef.current ? 'default' : 'grab';
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = lockRotationRef.current ? 'default' : 'grab';
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop with Exponential Damping & Headless Throttling
    let animationFrameId: number;
    let lastTime = performance.now();
    let lastRenderTime = 0;

    let appliedResetVersion = resetVersionRef.current;
    const animate = (time: number) => {
      // In headless CPU environment, throttle to 5fps (every 200ms) to ensure zero screenshot stalls
      if (isHeadless && time - lastRenderTime < 200) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }
      lastRenderTime = time;

      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      // Camera preset interpolation with aspect-ratio adaptive distance
      const curAspect = camera.aspect;
      const zoomFactor = curAspect < 1.2 ? Math.min(1.8, 1.15 / Math.max(0.6, curAspect)) : 1.0;

      const preset = cameraPresetRef.current;
      if (preset === 'front') {
        _targetPos.set(0, 0, 7.2 * zoomFactor);
        _targetLook.set(0, 0, 0);
      } else if (preset === 'isometric') {
        _targetPos.set(2.8 * zoomFactor, 1.8 * zoomFactor, 6.2 * zoomFactor);
        _targetLook.set(0, 0, 0);
      } else if (preset === 'side') {
        _targetPos.set(4.5 * zoomFactor, 0.4 * zoomFactor, 4.2 * zoomFactor);
        _targetLook.set(0, 0, 0);
      } else if (preset === 'macro') {
        _targetPos.set(-0.6, 0.4, 3.6);
        _targetLook.set(-0.54, 0.52, 0.1);
      }
      if (iconsOnly && (preset === 'front' || preset === 'isometric')) {
        _targetPos.multiplyScalar(0.9 + explodedRef.current * 0.1);
      }

      const zoomBoost = 0.25 * Math.min(1, curAspect / 1.5) * (1 - explodedRef.current);
      const preferredZoom = expandedViewRef.current && preset !== 'macro' ? 1 + zoomBoost : 1;

      // Smooth orbit drag integration
      if (appliedResetVersion !== resetVersionRef.current) {
        appliedResetVersion = resetVersionRef.current;
        targetAzimuth = targetElevation = 0;
      }
      if (lockRotationRef.current) targetAzimuth = targetElevation = 0;
      currentAzimuth = THREE.MathUtils.damp(currentAzimuth, targetAzimuth, 9, dt);
      currentElevation = THREE.MathUtils.damp(currentElevation, targetElevation, 9, dt);

      rootAssembly.rotation.y = currentAzimuth;
      rootAssembly.rotation.x = currentElevation;
      const scale = assemblyScaleRef.current;
      if (scale) rootAssembly.scale.set(...scale);
      const [frontX, frontY] = faceplateScaleRef.current ?? [1, 1];
      faceplateGroup.scale.set(frontX, frontY, 1);

      // Smooth camera position damping
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 6, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 6, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 6, dt);
      camera.lookAt(_targetLook);

      // Exploded View kinematics
      const exp = explodedRef.current;
      if (assembledBox) {
        const closed = exp <= 0.001;
        const faceMaterial = finishRef.current === 'obsidian' && nonReflectivePlate ? nonReflectivePlate : plateMat;
        for (const plate of faceplates) plate.material = faceMaterial;
        assembledBox.visible = closed;
        boxMesh.visible = !closed;
        pcbGroup.visible = !closed;
        if (rearBoard) rearBoard.visible = !closed;
      }
      const layers = layerGroupsRef.current;
      if (layers) {
        // Smoothly offset layers along Z axis based on explodedFactor
        layers.wall.position.z = THREE.MathUtils.damp(layers.wall.position.z, -exp * (iconsOnly ? 2.35 : 1.4), 8, dt);
        if (layers.rearBoard) {
          layers.rearBoard.position.z = THREE.MathUtils.damp(layers.rearBoard.position.z, -0.51 - exp * 1.45, 8, dt);
        }
        layers.pcb.position.z = THREE.MathUtils.damp(layers.pcb.position.z, -exp * 0.7, 8, dt);
        layers.chassis.position.z = THREE.MathUtils.damp(layers.chassis.position.z, -exp * 0.2, 8, dt);
        layers.faceplate.position.z = THREE.MathUtils.damp(layers.faceplate.position.z, exp * (iconsOnly ? 1.2 : 0.5), 8, dt);
        if (!iconsOnly) {
          layers.gangsLayer.position.z = THREE.MathUtils.damp(layers.gangsLayer.position.z, exp * 1.3, 8, dt);
        }
      }

      let fitZoom = Infinity;
      if (iconsOnly && preset !== 'macro') {
        camera.updateMatrixWorld();
        faceplateGroup.updateWorldMatrix(true, false);
        let extent = 0;
        for (const corner of plateCorners) {
          _vec3.copy(corner).applyMatrix4(faceplateGroup.matrixWorld).project(camera);
          extent = Math.max(extent, Math.abs(_vec3.x), Math.abs(_vec3.y));
        }
        if (extent > 0) fitZoom = camera.zoom * 0.91 / extent;
      }
      const targetZoom = Math.min(preferredZoom, fitZoom) * zoomRef.current;
      if (camera.zoom !== targetZoom) {
        const nextZoom = THREE.MathUtils.damp(camera.zoom, targetZoom, 8, dt);
        camera.zoom = Math.min(fitZoom * Math.max(1, zoomRef.current), Math.abs(nextZoom - targetZoom) < 0.001 ? targetZoom : nextZoom);
        camera.updateProjectionMatrix();
      }

      // Animate individual gang rockers (subtle tilt and depression)
      const curGangs = gangsRef.current;
      const finishConf = SWITCH_FINISHES[finishRef.current];

      if (!iconsOnly) gangMeshesRef.current.forEach((gMesh) => {
        const gangData = curGangs.find((g) => g.id === gMesh.id);
        if (gangData) {
          // Tilt rocker: slight negative X rotation when ON, positive when OFF
          const targetRot = gangData.isOn ? -0.07 : 0.07;
          gMesh.currentRotationX = THREE.MathUtils.damp(gMesh.currentRotationX, targetRot, 14, dt);
          gMesh.rockerMesh.rotation.x = gMesh.currentRotationX;
          gMesh.labelMesh.rotation.x = gMesh.currentRotationX;

          // LED glow intensity & color
          const isHovered = hoveredGangIdRef.current === gMesh.id;
          if (gangData.isOn) {
            gMesh.ledMaterial.color.set(finishConf.accentColor);
          } else if (isHovered) {
            gMesh.ledMaterial.color.set('#38bdf8');
          } else {
            gMesh.ledMaterial.color.set('#1e293b');
          }
        }
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      resizeObserver.disconnect();

      // Dispose geometries & materials
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material?.dispose();
          }
        }
      });

      brushedTex.dispose();
      nonReflectivePlate?.dispose();
      plateMat.dispose();
      wallTex.dispose();
      pcbTex.dispose();
      renderer.dispose();

      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
    };
  }, []);

  useEffect(() => {
    const faceplate = layerGroupsRef.current?.faceplate;
    if (!faceplate || !faceplateArtwork) return;

    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = Math.round(canvas.width * FACEPLATE_HEIGHT / FACEPLATE_WIDTH);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { naturalWidth, naturalHeight } = faceplateArtwork;
    const scale = Math.max(canvas.width / naturalWidth, canvas.height / naturalHeight);
    const width = naturalWidth * scale;
    const height = naturalHeight * scale;
    ctx.drawImage(faceplateArtwork, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    if (faceplateOverlay !== 'none') {
      ctx.fillStyle = faceplateOverlays[faceplateOverlay];
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    if (iconsOnly && gangsRef.current.length === 16) {
      const gap = canvas.height * STACKED_PANEL_GAP / FACEPLATE_HEIGHT;
      ctx.clearRect(0, (canvas.height - gap) / 2, canvas.width, gap);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshBasicMaterial({ map: texture, alphaTest: 0.01, toneMapped: false });
    const geometry = new THREE.PlaneGeometry(FACEPLATE_WIDTH, FACEPLATE_HEIGHT);
    const print = new THREE.Mesh(geometry, material);
    print.position.z = 0.131;
    faceplate.add(print);

    return () => {
      print.removeFromParent();
      geometry.dispose();
      material.dispose();
      texture.dispose();
    };
  }, [faceplateArtwork, faceplateOverlay, iconsOnly]);

  // Update gang textures and LED colors when gangs or finish change
  useEffect(() => {
    const curFinish = SWITCH_FINISHES[finish];
    const isDark = iconsOnly ? finish === 'obsidian' : finish !== 'polar_white';

    // Update base materials
    if (materialsRef.current) {
      materialsRef.current.plate.color.set(curFinish.plateColor);
      materialsRef.current.plate.roughness = curFinish.plateRoughness;
      materialsRef.current.plate.metalness = curFinish.plateMetalness;

      materialsRef.current.bezel.color.set(curFinish.bezelColor);
      materialsRef.current.bezel.roughness = curFinish.bezelRoughness;
      materialsRef.current.bezel.metalness = curFinish.bezelMetalness;

      materialsRef.current.rocker.color.set(curFinish.rockerColor);
      materialsRef.current.rocker.roughness = curFinish.rockerRoughness;
      materialsRef.current.rocker.metalness = curFinish.rockerMetalness;
    }

    // Refresh each gang's canvas label texture
    gangMeshesRef.current.forEach((gMesh) => {
      const gangData = gangs.find((g) => g.id === gMesh.id);
      if (gangData) {
        const oldTex = gMesh.labelMaterial.map;
        const newTex = createGangFaceTexture(gangData, isDark, curFinish.accentColor, undefined, iconsOnly, hasArtwork);
        gMesh.labelMaterial.map = newTex;
        gMesh.labelMaterial.needsUpdate = true;
        if (oldTex) oldTex.dispose();
      }
    });
  }, [gangs, finish, iconsOnly, hasArtwork]);

  return <div ref={mountRef} className="w-full h-full relative select-none" data-testid="switch-3d-viewport" />;
};
