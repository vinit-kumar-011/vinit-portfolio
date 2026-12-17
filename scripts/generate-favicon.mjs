/**
 * Generate the multi-resolution `src/app/favicon.ico` from the VINIT. mark.
 *
 * The mark is the same artwork as `src/app/icon.svg` (a dark rounded square, an
 * off-white chevron and an amber dot), rasterised here instead of reusing a
 * binary so the icon stays reproducible and reviewable in the repo:
 *
 *   rect   64x64, radius 14, #090B10
 *   chevron  M16 18 h7.2 l8.6 20.4 L40.4 18 H48 L36.2 48 h-7.8 Z, #F5F3F0
 *   dot    circle (50.5, 46) r4, #FFA15C
 *
 * Dependency-free on purpose: Node's zlib is the only thing required, so the
 * script runs anywhere the repo does. Re-run after changing the brand mark:
 *
 *   node scripts/generate-favicon.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = resolve(ROOT, "src/app/favicon.ico");
const PREVIEWS = resolve(ROOT, "tests/shots");
const SIZES = [16, 32, 48, 64];
const SUPERSAMPLE = 8;

// --- artwork -----------------------------------------------------------------

const ARTWORK = { width: 64, height: 64, radius: 14 };
const CHEVRON = [
  [16, 18],
  [23.2, 18],
  [31.8, 38.4],
  [40.4, 18],
  [48, 18],
  [36.2, 48],
  [28.4, 48],
];
const DOT = { x: 50.5, y: 46, r: 4 };
const COLORS = {
  plate: [9, 11, 16], // #090B10
  chevron: [245, 243, 240], // #F5F3F0
  dot: [255, 161, 92], // #FFA15C
};

// --- geometry ----------------------------------------------------------------

function roundedRectSDF(x, y, width, height, radius) {
  const qx = Math.abs(x - width / 2) - (width / 2 - radius);
  const qy = Math.abs(y - height / 2) - (height / 2 - radius);
  return (
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius
  );
}

function pointInPolygon(x, y, vertices) {
  let inside = false;
  for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
    const [xi, yi] = vertices[i];
    const [xj, yj] = vertices[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function distanceToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / length)) : 0;
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function polygonSDF(x, y, vertices) {
  let distance = Infinity;
  for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
    const [xi, yi] = vertices[i];
    const [xj, yj] = vertices[j];
    distance = Math.min(distance, distanceToSegment(x, y, xi, yi, xj, yj));
  }
  return pointInPolygon(x, y, vertices) ? -distance : distance;
}

/** Source-over blend on premultiplied values, all channels in the 0..1 range. */
function over(dst, color, alpha) {
  const outAlpha = alpha + dst[3] * (1 - alpha);
  if (outAlpha <= 0) return [0, 0, 0, 0];
  const mixed = [0, 1, 2].map(
    (channel) => (color[channel] / 255) * alpha + dst[channel] * (1 - alpha),
  );
  return [...mixed, outAlpha];
}

// --- rasterise ---------------------------------------------------------------

function render(size) {
  const scale = size / ARTWORK.width;
  const grid = size * SUPERSAMPLE;
  const premultiplied = new Float64Array(grid * grid * 4);

  for (let row = 0; row < grid; row += 1) {
    for (let column = 0; column < grid; column += 1) {
      const x = ((column + 0.5) / grid) * ARTWORK.width;
      const y = ((row + 0.5) / grid) * ARTWORK.height;
      const coverage = (signedDistance) => Math.max(0, Math.min(1, 0.5 - signedDistance * scale));

      let pixel = [0, 0, 0, 0];
      pixel = over(
        pixel,
        COLORS.plate,
        coverage(roundedRectSDF(x, y, ARTWORK.width, ARTWORK.height, ARTWORK.radius)),
      );
      pixel = over(pixel, COLORS.chevron, coverage(polygonSDF(x, y, CHEVRON)));
      pixel = over(
        pixel,
        COLORS.dot,
        coverage(Math.hypot(x - DOT.x, y - DOT.y) - DOT.r),
      );

      const index = (row * grid + column) * 4;
      premultiplied[index] = pixel[0];
      premultiplied[index + 1] = pixel[1];
      premultiplied[index + 2] = pixel[2];
      premultiplied[index + 3] = pixel[3];
    }
  }

  const rgba = Buffer.alloc(size * size * 4);
  const samples = SUPERSAMPLE * SUPERSAMPLE;
  for (let row = 0; row < size; row += 1) {
    for (let column = 0; column < size; column += 1) {
      let red = 0;
      let green = 0;
      let blue = 0;
      let alpha = 0;
      for (let ky = 0; ky < SUPERSAMPLE; ky += 1) {
        for (let kx = 0; kx < SUPERSAMPLE; kx += 1) {
          const index = ((row * SUPERSAMPLE + ky) * grid + column * SUPERSAMPLE + kx) * 4;
          red += premultiplied[index];
          green += premultiplied[index + 1];
          blue += premultiplied[index + 2];
          alpha += premultiplied[index + 3];
        }
      }
      red /= samples;
      green /= samples;
      blue /= samples;
      alpha /= samples;

      const out = (row * size + column) * 4;
      rgba[out] = alpha > 0 ? Math.round((red / alpha) * 255) : 0;
      rgba[out + 1] = alpha > 0 ? Math.round((green / alpha) * 255) : 0;
      rgba[out + 2] = alpha > 0 ? Math.round((blue / alpha) * 255) : 0;
      rgba[out + 3] = Math.round(alpha * 255);
    }
  }
  return rgba;
}

// --- PNG ---------------------------------------------------------------------

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let value = n;
    for (let bit = 0; bit < 8; bit += 1) {
      value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }
    table[n] = value >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let value = 0xffffffff;
  for (const byte of buffer) value = CRC_TABLE[(value ^ byte) & 0xff] ^ (value >>> 8);
  return (value ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([length, body, crc]);
}

function encodePng(rgba, size) {
  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  for (let row = 0; row < size; row += 1) {
    raw[row * stride] = 0; // filter: none
    rgba.copy(raw, row * stride + 1, row * size * 4, (row + 1) * size * 4);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8; // bit depth
  header[9] = 6; // colour type: truecolour with alpha
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk("IHDR", header),
    pngChunk("IDAT", deflateSync(raw, { level: 9 })),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

// --- ICO ---------------------------------------------------------------------

function encodeIco(entries) {
  const directory = Buffer.alloc(16 * entries.length);
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(entries.length, 4);

  let offset = header.length + directory.length;
  entries.forEach((entry, index) => {
    const at = index * 16;
    directory[at] = entry.size >= 256 ? 0 : entry.size;
    directory[at + 1] = entry.size >= 256 ? 0 : entry.size;
    directory[at + 2] = 0; // palette entries
    directory[at + 3] = 0; // reserved
    directory.writeUInt16LE(1, at + 4); // colour planes
    directory.writeUInt16LE(32, at + 6); // bits per pixel
    directory.writeUInt32LE(entry.buffer.length, at + 8);
    directory.writeUInt32LE(offset, at + 12);
    offset += entry.buffer.length;
  });

  return Buffer.concat([header, directory, ...entries.map((entry) => entry.buffer)]);
}

// --- write -------------------------------------------------------------------

const images = SIZES.map((size) => ({ size, buffer: encodePng(render(size), size) }));
writeFileSync(OUTPUT, encodeIco(images));

mkdirSync(PREVIEWS, { recursive: true });
for (const image of images) {
  writeFileSync(resolve(PREVIEWS, `favicon-preview-${image.size}.png`), image.buffer);
}

console.log(`wrote ${OUTPUT}`);
console.log(
  images.map((image) => `  ${image.size}x${image.size}  ${image.buffer.length} bytes`).join("\n"),
);
