import { copyFile, mkdir, readdir, rename, stat } from "node:fs/promises";
import path from "node:path";

// Makes smaller copies of every photo, so phones do not download large files.
// next.config.mjs runs this before each build and each "npm run dev". New photos
// in src/assets/photos are picked up by themselves.

export const WIDTHS = [240, 480, 828, 1440];

const from = path.join(process.cwd(), "src/assets/photos");
const to = path.join(process.cwd(), "public/photos");

const time = (file) => stat(file).then(({ mtimeMs }) => mtimeMs, () => 0);

export async function makePhotos() {
  await mkdir(to, { recursive: true });
  const sharp = await import("sharp").then((module) => module.default, () => null);
  if (!sharp) console.warn("sharp is missing, so photos keep their full size.");

  for (const file of await readdir(from)) {
    const source = path.join(from, file);
    const { name } = path.parse(file);

    for (const width of WIDTHS) {
      const target = path.join(to, `${name}-${width}.webp`);
      if ((await time(target)) > (await time(source))) continue;

      // Written under another name first, so a half-made photo is never used.
      const draft = `${target}.${process.pid}`;
      if (sharp) {
        await sharp(source)
          .rotate()
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 74 })
          .toFile(draft);
      } else {
        await copyFile(source, draft);
      }
      await rename(draft, target);
    }
  }
}
