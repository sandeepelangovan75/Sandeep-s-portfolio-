import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

function createCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  key: string,
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

export function getMarbleTexture(variant: 'ivory' | 'dark' = 'ivory', repeat = 4): THREE.CanvasTexture {
  const key = `marble_${variant}_${repeat}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = variant === 'ivory' ? '#EAE0CD' : '#1E1918';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle tile joints
  ctx.strokeStyle = variant === 'ivory' ? 'rgba(130, 108, 72, 0.25)' : 'rgba(201, 154, 54, 0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Organic mineral veining
  for (let v = 0; v < 28; v++) {
    ctx.beginPath();
    const startX = (v * 97) % 512;
    const startY = (v * 53) % 512;
    ctx.moveTo(startX, startY);
    for (let s = 1; s <= 5; s++) {
      ctx.lineTo(
        (startX + s * 38 + Math.sin(v + s) * 24) % 512,
        (startY + s * 29 + Math.cos(v * s) * 18) % 512,
      );
    }
    ctx.strokeStyle =
      variant === 'ivory'
        ? 'rgba(182, 148, 92, 0.18)'
        : 'rgba(201, 154, 54, 0.12)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  return finalizeTexture(key, canvas, repeat, repeat);
}

export function getHerringboneTexture(repeat = 4): THREE.CanvasTexture {
  const key = `herringbone_${repeat}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = '#241B18';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 32) {
    for (let x = 0; x < 512; x += 64) {
      const shade = ((x + y) / 32) % 2 === 0 ? '#2D221D' : '#1E1613';
      ctx.fillStyle = shade;
      ctx.fillRect(x + 1, y + 1, 62, 30);
      ctx.strokeStyle = 'rgba(0,0,0,0.45)';
      ctx.strokeRect(x, y, 64, 32);
    }
  }

  return finalizeTexture(key, canvas, repeat, repeat);
}

export function getSignboardTexture(
  title: string,
  subtitle?: string,
  variant: 'gold-obsidian' | 'cherry-gold' = 'gold-obsidian',
): THREE.CanvasTexture {
  const key = `sign_${variant}_${title}_${subtitle || ''}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(1024, 256);
  ctx.fillStyle = variant === 'cherry-gold' ? '#5E1522' : '#191413';
  ctx.fillRect(0, 0, 1024, 256);

  // Outer gold border
  ctx.strokeStyle = '#C99A36';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, 996, 228);
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 972, 204);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#E8C56E';

  if (subtitle) {
    ctx.font = 'bold 64px Georgia, serif';
    ctx.fillText(title, 512, 106);
    ctx.fillStyle = '#F0E5D0';
    ctx.font = '600 28px sans-serif';
    ctx.fillText(subtitle, 512, 178);
  } else {
    ctx.font = 'bold 78px Georgia, serif';
    ctx.fillText(title, 512, 128);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

export function getCrestBannerTexture(letter = 'S'): THREE.CanvasTexture {
  const key = `banner_${letter}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(256, 512);
  ctx.fillStyle = '#781D2D';
  ctx.fillRect(0, 0, 256, 512);

  // Gold side trim
  ctx.fillStyle = '#C99A36';
  ctx.fillRect(0, 0, 10, 512);
  ctx.fillRect(246, 0, 10, 512);
  ctx.fillRect(0, 0, 256, 12);

  // Crest circle
  ctx.strokeStyle = '#E0B758';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(128, 256, 68, 0, Math.PI * 2);
  ctx.stroke();

  // Crown accent
  ctx.fillStyle = '#E0B758';
  ctx.beginPath();
  ctx.moveTo(92, 174);
  ctx.lineTo(106, 146);
  ctx.lineTo(128, 166);
  ctx.lineTo(150, 146);
  ctx.lineTo(164, 174);
  ctx.closePath();
  ctx.fill();

  // Monogram
  ctx.font = 'bold 92px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, 128, 264);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}
