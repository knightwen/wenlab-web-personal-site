// Convert the physical polyface meshes in the SPACE GASS ASCII DXF exports.
import { createReadStream } from "node:fs";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const output = "public/models/spacegass";
await mkdir(output, { recursive: true });

function linearChannel(byte) {
  const srgb = byte / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

function trueColor(value) {
  // SPACE GASS can write a signed color value. The low 24 bits hold RGB.
  return value === undefined ? undefined : Number(value) & 0xffffff;
}

async function convert(file) {
  const vertices = [], groups = new Map(), lookup = new Map();
  const edgeIndices = [], visibleEdges = new Set();
  const min = [Infinity, Infinity, Infinity], max = min.map(() => -Infinity);
  let local = [], meshLayer, meshColor, entity = "", data = {}, inEntities = false;
  let unit, section = "", pairs = 0, code, carry = "";
  function finish() {
    if (entity === "SECTION") inEntities = data[2] === "ENTITIES";
    if (entity === "ENDSEC") inEntities = false;
    if (!inEntities) return;
    if (entity === "POLYLINE") {
      meshLayer = undefined;
      if (!(Number(data[70]) & 64)) return;
      local = [];
      meshLayer = data[8];
      meshColor = trueColor(data[420]);
    } else if (entity === "SEQEND") {
      meshLayer = undefined;
    } else if (entity === "VERTEX" && meshLayer !== undefined) {
      if (data[71] !== undefined) {
        const color = trueColor(data[420]) ?? meshColor ?? meshLayer;
        if (!groups.has(color)) groups.set(color, []);
        const indices = groups.get(color);
        const corners = [71, 72, 73, 74].map(k => Number(data[k] || 0)).filter(Boolean);
        const face = corners.map(i => local[Math.abs(i) - 1]);
        if (face.includes(undefined)) throw Error("Invalid polyface index in " + file);
        for (let i = 0; i < face.length; i++) {
          // A negative DXF index hides the edge starting at that corner.
          const start = face[i];
          const end = face[(i + 1) % face.length];
          if (corners[i] < 0 || start === end) continue;
          const key = `${Math.min(start, end)},${Math.max(start, end)}`;
          if (visibleEdges.has(key)) continue;
          visibleEdges.add(key);
          edgeIndices.push(start, end);
        }
        for (let i = 2; i < face.length; i++) {
          const tri = [face[0], face[i - 1], face[i]];
          if (new Set(tri).size === 3) indices.push(...tri);
        }
      } else {
        // DXF millimetres, Z up -> glTF metres, Y up.
        const point = [Number(data[10]), Number(data[30]), -Number(data[20])].map(n => Math.fround(n / 1000));
        if (!point.every(Number.isFinite)) throw Error("Invalid vertex in " + file);
        const key = point.join(",");
        if (!lookup.has(key)) {
          lookup.set(key, vertices.length / 3);
          vertices.push(...point);
          point.forEach((v, i) => { min[i] = Math.min(min[i], v); max[i] = Math.max(max[i], v); });
        }
        local.push(lookup.get(key));
      }
    }
  }
  for await (const chunk of createReadStream(path.join("DXF", file), { encoding: "latin1", highWaterMark: 1 << 20 })) {
    const lines = (carry + chunk).split("\n");
    carry = lines.pop();
    for (const line of lines) {
      if (pairs++ % 2 === 0) { code = Number(line); continue; }
      const value = line.trim();
      if (code === 9) section = value;
      if (section === "$INSUNITS" && code === 70) { unit = Number(value); section = ""; }
      if (code === 0) { finish(); entity = value; data = {}; }
      else if (entity === "SECTION" || inEntities) data[code] = value;
    }
  }
  finish();
  if (!vertices.length || unit !== 4) throw Error("Unexpected geometry or DXF units: " + file);
  const chunks = [], bufferViews = [], accessors = [], materials = [], primitives = [];
  let bytes = 0;
  function accessor(array, componentType, type, target, bounds = {}) {
    const buf = Buffer.from(array.buffer);
    bufferViews.push({ buffer: 0, byteOffset: bytes, byteLength: buf.length, target });
    const padding = (4 - buf.length % 4) % 4;
    chunks.push(buf, Buffer.alloc(padding)); bytes += buf.length + padding;
    accessors.push({ bufferView: bufferViews.length - 1, componentType, type, count: array.length / (type === "VEC3" ? 3 : 1), ...bounds });
    return accessors.length - 1;
  }
  const POSITION = accessor(Float32Array.from(vertices), 5126, "VEC3", 34962, { min, max });
  for (const [colorKey, faces] of groups) {
    if (!faces.length) continue;
    const wide = vertices.length / 3 > 65535;
    const id = accessor(wide ? Uint32Array.from(faces) : Uint16Array.from(faces), wide ? 5125 : 5123, "SCALAR", 34963);
    const color = typeof colorKey === "number"
      ? [linearChannel((colorKey >> 16) & 255), linearChannel((colorKey >> 8) & 255), linearChannel(colorKey & 255), 1]
      : /plate/i.test(colorKey) ? [0.54, 0.65, 0.72, 1] : [0.35, 0.53, 0.69, 1];
    materials.push({ doubleSided: true, pbrMetallicRoughness: { baseColorFactor: color, metallicFactor: 0, roughnessFactor: 0.7 } });
    primitives.push({ attributes: { POSITION }, indices: id, material: materials.length - 1 });
  }
  if (!primitives.length) throw Error("No faces in " + file);
  if (edgeIndices.length) {
    const wide = vertices.length / 3 > 65535;
    const indices = accessor(wide ? Uint32Array.from(edgeIndices) : Uint16Array.from(edgeIndices), wide ? 5125 : 5123, "SCALAR", 34963);
    materials.push({
      extensions: { KHR_materials_unlit: {} },
      pbrMetallicRoughness: { baseColorFactor: [0.08, 0.08, 0.08, 1] },
    });
    primitives.push({ attributes: { POSITION }, indices, material: materials.length - 1, mode: 1 });
  }
  const doc = { asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0 }], meshes: [{ primitives }], materials, accessors, bufferViews, buffers: [{ byteLength: bytes }] };
  if (edgeIndices.length) doc.extensionsUsed = ["KHR_materials_unlit"];
  const json = Buffer.from(JSON.stringify(doc));
  const jsonSize = Math.ceil(json.length / 4) * 4;
  const glb = Buffer.concat([Buffer.alloc(20), json, Buffer.alloc(jsonSize-json.length, 32), Buffer.alloc(8), ...chunks]);
  glb.write("glTF"); glb.writeUInt32LE(2, 4); glb.writeUInt32LE(glb.length, 8);
  glb.writeUInt32LE(jsonSize, 12); glb.write("JSON", 16); glb.writeUInt32LE(bytes, 20+jsonSize); glb.write("BIN\0", 24+jsonSize);
  const slug = path.parse(file).name.toLowerCase().replace(/&/g, "and").replace(/plateform/g, "platform").replaceAll(" ", "-");
  await writeFile(path.join(output, slug + ".glb"), glb);
  console.log(file, glb.length, "bytes;", [...groups].map(([l,f]) => l + "=" + f.length/3).join(", "));
}
const requestedFiles = process.argv.slice(2);
const files = requestedFiles.length ? requestedFiles : (await readdir("DXF")).filter(f => /\.dxf$/i.test(f));
for (const file of files) await convert(file);
