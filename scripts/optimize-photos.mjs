import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PHOTOS_DIR = path.join(ROOT, 'public', 'photos');
const OPTIMIZED_DIR = path.join(ROOT, 'public', 'photos-optimized');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'photo-manifest.json');

const SUPPORTED_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const TARGET_WIDTHS = [640, 960, 1280];

async function pathExists(target) {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

async function walkFiles(dir) {
  if (!(await pathExists(dir))) return [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(fullPath)));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (SUPPORTED_EXT.has(ext)) {
        files.push(fullPath);
      }
    }
  }
  return files;
}

function toPosix(filePath) {
  return filePath.split(path.sep).join('/');
}

async function optimizeImage(sourcePath) {
  const relFromPhotos = path.relative(PHOTOS_DIR, sourcePath);
  const parsed = path.parse(relFromPhotos);
  const relDir = parsed.dir;
  const baseName = parsed.name;

  const outDir = path.join(OPTIMIZED_DIR, relDir);
  await fs.mkdir(outDir, { recursive: true });

  const sourceStat = await fs.stat(sourcePath);
  const metadata = await sharp(sourcePath).rotate().metadata();
  const origWidth = metadata.width || 1280;
  const origHeight = metadata.height || 960;

  const widthsToGenerate = TARGET_WIDTHS.filter((w) => w < origWidth);
  if (widthsToGenerate.length === 0 || origWidth <= TARGET_WIDTHS[TARGET_WIDTHS.length - 1]) {
    widthsToGenerate.push(origWidth);
  }
  const uniqueWidths = [...new Set(widthsToGenerate)].sort((a, b) => a - b);

  const srcsetEntries = [];
  let defaultWebp = '';

  for (const width of uniqueWidths) {
    const outFileName = `${baseName}-${width}w.webp`;
    const outPath = path.join(outDir, outFileName);
    let needsBuild = true;

    if (await pathExists(outPath)) {
      const outStat = await fs.stat(outPath);
      if (outStat.mtimeMs >= sourceStat.mtimeMs) {
        needsBuild = false;
      }
    }

    if (needsBuild) {
      await sharp(sourcePath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(outPath);
    }

    const publicUrl = `/photos-optimized/${toPosix(path.join(relDir, outFileName))}`;
    srcsetEntries.push(`${publicUrl} ${width}w`);
    if (width <= 960 || !defaultWebp) {
      defaultWebp = publicUrl;
    }
  }

  const originalUrl = `/photos/${toPosix(relFromPhotos)}`;
  const stemKey = toPosix(path.join(relDir, baseName));

  return {
    originalUrl,
    stemKey,
    record: {
      original: originalUrl,
      width: origWidth,
      height: origHeight,
      defaultWebp,
      webpSrcset: srcsetEntries.join(', '),
    },
  };
}

async function main() {
  await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true });
  const files = await walkFiles(PHOTOS_DIR);
  const manifest = {};

  for (const file of files) {
    try {
      const result = await optimizeImage(file);
      manifest[result.originalUrl] = result.record;
      manifest[result.stemKey] = result.record;
    } catch (err) {
      console.warn(`[optimize-photos] Пропущен файл ${file}: ${err.message}`);
    }
  }

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`[optimize-photos] Обработано реальных фото: ${files.length}`);
}

main().catch((err) => {
  console.error('[optimize-photos] Ошибка:', err);
  process.exit(1);
});
