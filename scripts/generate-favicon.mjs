import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = readFileSync(join(root, "public", "favicon.svg"), "utf8");

const sizes = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "apple-touch-icon.png", size: 180 },
];

for (const { name, size } of sizes) {
  const png = new Resvg(svg, {
    fitTo: { mode: "width", value: size },
    background: "#050507",
  }).render().asPng();

  writeFileSync(join(root, "public", name), png);
}

const icon32 = readFileSync(join(root, "public", "favicon-32x32.png"));
const icon16 = readFileSync(join(root, "public", "favicon-16x16.png"));

function createIco(images) {
  const count = images.length;
  const headerSize = 6;
  const entrySize = 16;
  const offset = headerSize + entrySize * count;
  let cursor = offset;
  const entries = images.map(({ width, height, data }) => {
    const entry = {
      width: width === 256 ? 0 : width,
      height: height === 256 ? 0 : height,
      colorCount: 0,
      reserved: 0,
      planes: 1,
      bitCount: 32,
      bytesInRes: data.length,
      imageOffset: cursor,
    };
    cursor += data.length;
    return entry;
  });

  const buffer = Buffer.alloc(cursor);
  buffer.writeUInt16LE(0, 0);
  buffer.writeUInt16LE(1, 2);
  buffer.writeUInt16LE(count, 4);

  entries.forEach((entry, index) => {
    const base = headerSize + index * entrySize;
    buffer.writeUInt8(entry.width, base);
    buffer.writeUInt8(entry.height, base + 1);
    buffer.writeUInt8(entry.colorCount, base + 2);
    buffer.writeUInt8(entry.reserved, base + 3);
    buffer.writeUInt16LE(entry.planes, base + 4);
    buffer.writeUInt16LE(entry.bitCount, base + 6);
    buffer.writeUInt32LE(entry.bytesInRes, base + 8);
    buffer.writeUInt32LE(entry.imageOffset, base + 12);
  });

  images.forEach((image, index) => {
    image.data.copy(buffer, entries[index].imageOffset);
  });

  return buffer;
}

writeFileSync(
  join(root, "public", "favicon.ico"),
  createIco([
    { width: 16, height: 16, data: icon16 },
    { width: 32, height: 32, data: icon32 },
  ]),
);

console.log("Generated favicon PNG and ICO assets.");
