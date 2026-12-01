import * as THREE from 'three';
import { GangSwitch } from './switchLogic.ts';

/**
 * Creates a procedural brushed metal roughness/normal bump texture.
 * Zero external image dependencies.
 */
export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);

    // Fine linear horizontal brushed hairlines
    for (let i = 0; i < 4000; i++) {
      const y = Math.random() * 512;
      const x = Math.random() * 512;
      const len = 40 + Math.random() * 120;
      const alpha = 0.03 + Math.random() * 0.08;
      const isLight = Math.random() > 0.5;

      ctx.strokeStyle = isLight ? `rgba(255, 255, 255, ${alpha})` : `rgba(0, 0, 0, ${alpha})`;
      ctx.lineWidth = 0.5 + Math.random() * 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a procedural architectural plaster/wall bump texture.
 */
export function createWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#f2f4f8';
    ctx.fillRect(0, 0, 512, 512);

    // Micro-stipple plaster texture
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 16;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imgData, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an SVG path or icon drawing for gang faceplates
 */
function drawIcon(ctx: CanvasRenderingContext2D, icon: GangSwitch['icon'], cx: number, cy: number, size: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const s = size / 24;

  if (icon === 'lightbulb') {
    // Bulb silhouette
    ctx.beginPath();
    ctx.arc(0, -3 * s, 6 * s, 0.7, Math.PI - 0.7, true);
    ctx.lineTo(-3 * s, 4 * s);
    ctx.lineTo(3 * s, 4 * s);
    ctx.closePath();
    ctx.stroke();
    // Bulb base
    ctx.beginPath();
    ctx.moveTo(-2 * s, 7 * s);
    ctx.lineTo(2 * s, 7 * s);
    ctx.stroke();
  } else if (icon === 'fan') {
    // 3-blade fan
    ctx.beginPath();
    ctx.arc(0, 0, 2.5 * s, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.rotate((i * 2 * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, -6 * s, 3.5 * s, 6 * s, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  } else if (icon === 'tv') {
    // Display screen
    ctx.strokeRect(-8 * s, -6 * s, 16 * s, 11 * s);
    ctx.beginPath();
    ctx.moveTo(-4 * s, 7 * s);
    ctx.lineTo(4 * s, 7 * s);
    ctx.moveTo(0, 5 * s);
    ctx.lineTo(0, 7 * s);
    ctx.stroke();
  } else if (icon === 'snowflake') {
    // Snowflake / AC icon
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.moveTo(0, -8 * s);
      ctx.lineTo(0, 8 * s);
      ctx.moveTo(-3 * s, -5 * s);
      ctx.lineTo(0, -3 * s);
      ctx.lineTo(3 * s, -5 * s);
      ctx.stroke();
      ctx.restore();
    }
  } else if (icon === 'sparkles') {
    // Chandelier / sparkle
    ctx.beginPath();
    ctx.moveTo(0, -9 * s);
    ctx.quadraticCurveTo(0, 0, 9 * s, 0);
    ctx.quadraticCurveTo(0, 0, 0, 9 * s);
    ctx.quadraticCurveTo(0, 0, -9 * s, 0);
    ctx.quadraticCurveTo(0, 0, 0, -9 * s);
    ctx.stroke();
  } else if (icon === 'coffee') {
    // Cup
    ctx.beginPath();
    ctx.arc(0, 1 * s, 6 * s, 0, Math.PI);
    ctx.lineTo(6 * s, -4 * s);
    ctx.lineTo(-6 * s, -4 * s);
    ctx.closePath();
    ctx.stroke();
    // Handle
    ctx.beginPath();
    ctx.arc(6 * s, -1 * s, 3 * s, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  } else {
    // Default lamp / light
    ctx.beginPath();
    ctx.moveTo(-6 * s, 3 * s);
    ctx.lineTo(6 * s, 3 * s);
    ctx.lineTo(3 * s, -6 * s);
    ctx.lineTo(-3 * s, -6 * s);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 3 * s);
    ctx.lineTo(0, 8 * s);
    ctx.moveTo(-4 * s, 8 * s);
    ctx.lineTo(4 * s, 8 * s);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Creates high-resolution laser-etched faceplate label texture for a gang.
 */
const panelIcons = {
  bulb: 'M12 1a7 7 0 0 0-5 12c1 1 2 2 2 4h6c0-2 1-3 2-4A7 7 0 0 0 12 1ZM9 18h6v2H9zm1 3h4l-1 2h-2z',
  tv: 'M2 4h20v14H2z M9 8v6l6-3z M5 19h2l-1 2H4zm12 0h2l1 2h-2z',
  fan: 'M12 10c-4-3-3-9 1-9 4 0 7 4 3 6l-2 3c5-2 10 1 8 5-2 4-6 4-7 0l-2-2c2 5-1 10-5 8-4-2-4-6 0-7l2-2c-5 1-10-2-8-6 2-3 6-2 7 1z M12 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4z',
  pendant: 'M11 1h2v9c5 1 8 5 9 9H2c1-4 4-8 9-9zm-2 19h6a3 3 0 0 1-6 0z',
  chandelier: 'M6 2h12v2l-4 2v11c0 2 3 3 4 0h-2l1-7h5l1 7h-2c0 5-7 6-9 3-2 3-9 2-9-3H1l1-7h5l1 7H6c1 3 4 2 4 0V6L6 4z',
};

const panelIconOrder = ['bulb', 'tv', 'fan', 'bulb', 'pendant', 'bulb', 'chandelier', 'fan'] as const;

export function getPanelIconPath(gangId: number) {
  return panelIcons[panelIconOrder[(gangId - 1) % panelIconOrder.length] ?? 'bulb'];
}

export function createGangFaceTexture(
  gang: GangSwitch,
  isDarkTheme: boolean,
  accentColor: string,
  maxAnisotropy: number = 4,
  iconsOnly = false,
  hasArtwork = false
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx && iconsOnly) {
    const scale = 7;
    ctx.translate(256 - 12 * scale, 256 - 12 * scale);
    ctx.scale(scale, scale);
    const onColor = isDarkTheme ? '#429bff' : '#0b4d2b';
    const offColor = isDarkTheme || hasArtwork ? '#ffffff' : '#800f1a';
    const path = new Path2D(getPanelIconPath(gang.id));
    if (hasArtwork) {
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 1.6;
      ctx.lineJoin = 'round';
      ctx.stroke(path);
    }
    ctx.fillStyle = gang.isOn ? onColor : offColor;
    ctx.fill(path, 'evenodd');
  } else if (ctx) {
    // Transparent or subtle base
    ctx.clearRect(0, 0, 512, 512);

    // Subtle edge chamfer shadow guide
    ctx.strokeStyle = isDarkTheme ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, 492, 492);

    // Gang number chip at top left
    ctx.fillStyle = isDarkTheme ? 'rgba(255, 255, 255, 0.45)' : 'rgba(0, 0, 0, 0.45)';
    ctx.font = '600 24px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`0${gang.id}`, 36, 60);

    // Load indicator tag top right
    ctx.fillStyle = isDarkTheme ? 'rgba(255, 255, 255, 0.35)' : 'rgba(0, 0, 0, 0.35)';
    ctx.font = '500 20px ui-monospace, SFMono-Regular, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${gang.wattage}W`, 476, 60);

    // Central Icon: highlighted if switch is ON
    ctx.strokeStyle = gang.isOn
      ? accentColor
      : isDarkTheme
      ? 'rgba(255, 255, 255, 0.4)'
      : 'rgba(0, 0, 0, 0.35)';
    ctx.fillStyle = ctx.strokeStyle;
    drawIcon(ctx, gang.icon, 256, 210, 80);

    // Primary Gang Name
    ctx.fillStyle = gang.isOn
      ? isDarkTheme ? '#ffffff' : '#0f172a'
      : isDarkTheme ? 'rgba(255, 255, 255, 0.65)' : 'rgba(15, 23, 42, 0.65)';
    ctx.font = 'bold 32px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';

    // Ellipsize if long
    let displayName = gang.name;
    if (displayName.length > 14) {
      displayName = displayName.slice(0, 13) + '…';
    }
    ctx.fillText(displayName, 256, 310);

    // Status subtitle & dimming % if applicable
    ctx.fillStyle = gang.isOn ? accentColor : (isDarkTheme ? 'rgba(255, 255, 255, 0.35)' : 'rgba(0, 0, 0, 0.4)');
    ctx.font = '600 22px ui-monospace, SFMono-Regular, monospace';
    if (gang.isOn) {
      const stateText = gang.isDimmable ? `ACTIVE • ${gang.brightness}%` : 'ACTIVE • ON';
      ctx.fillText(stateText, 256, 350);
    } else {
      ctx.fillText('STANDBY', 256, 350);
    }

    // Touch bar guide at bottom
    ctx.fillStyle = gang.isOn ? accentColor : (isDarkTheme ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.12)');
    ctx.beginPath();
    ctx.roundRect(160, 420, 192, 10, 5);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates PCB board procedural copper traces & microchip texture.
 */
export function createPCBTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // High-tech Matte Black/Dark Green FR4 solder mask
    ctx.fillStyle = '#0f1f17';
    ctx.fillRect(0, 0, 1024, 512);

    // Copper traces
    ctx.strokeStyle = '#c69234';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';

    for (let i = 0; i < 40; i++) {
      const startX = Math.random() * 1024;
      const startY = Math.random() * 512;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      const midX = startX + (Math.random() - 0.5) * 160;
      ctx.lineTo(midX, startY);
      ctx.lineTo(midX + (Math.random() - 0.5) * 80, startY + (Math.random() - 0.5) * 120);
      ctx.stroke();

      // Via pad
      ctx.fillStyle = '#e5b358';
      ctx.beginPath();
      ctx.arc(startX, startY, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Microcontrollers & Relays markings
    ctx.fillStyle = '#1e2420';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;

    for (let c = 0; c < 8; c++) {
      const rx = 100 + (c % 4) * 230;
      const ry = c < 4 ? 120 : 340;
      // Relay rectangle
      ctx.fillRect(rx - 45, ry - 35, 90, 70);
      ctx.strokeRect(rx - 45, ry - 35, 90, 70);

      // Relay label
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`RELAY-0${c + 1}`, rx, ry);
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('16A 250VAC', rx, ry + 16);
      ctx.fillStyle = '#1e2420';
    }

    // Main MCU central chip
    ctx.fillStyle = '#141414';
    ctx.fillRect(470, 210, 84, 84);
    ctx.strokeRect(470, 210, 84, 84);
    ctx.fillStyle = '#d1d5db';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText('ARM ESP32', 512, 246);
    ctx.fillText('SMART-GANG', 512, 264);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
