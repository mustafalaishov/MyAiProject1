import sharp from "sharp";
import { randomBytes } from "crypto";
import { mkdir, writeFile, readFile, unlink } from "fs/promises";
import path from "path";
import { MAX_IMAGE_BYTES } from "./constants";
export const NAME_RE = /^[a-f0-9]{32}\.webp$/;
const dir = () => path.resolve(process.env.UPLOAD_DIR ?? "./uploads");
function sniff(b: Buffer) {
  if (b.length > 12 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return true; // jpeg
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return true; // png
  return b.length > 12 && b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP";
}
/** Verifies type by MIME + magic bytes, re-encodes to WebP (strips EXIF), saves under a random name. */
export async function saveImage(file: File): Promise<string> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("type");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("size");
  const buf = Buffer.from(await file.arrayBuffer());
  if (!sniff(buf)) throw new Error("type");
  const out = await sharp(buf, { limitInputPixels: 50_000_000 }).rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  const name = `${randomBytes(16).toString("hex")}.webp`;
  await mkdir(dir(), { recursive: true });
  await writeFile(path.join(dir(), name), out);
  return name;
}
export async function readImage(name: string) {
  if (!NAME_RE.test(name)) return null;
  try { return await readFile(path.join(dir(), name)); } catch { return null; }
}
export async function removeImages(names: string[]) {
  await Promise.all(names.filter((n) => NAME_RE.test(n)).map((n) => unlink(path.join(dir(), n)).catch(() => {})));
}
