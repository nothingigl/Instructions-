import fs from 'node:fs/promises';
import path from 'node:path';
import yaml from 'js-yaml';

const ROOT = process.cwd();
const GUIDES_DIR = path.join(ROOT, 'src', 'content', 'guides');
const CHECKLISTS_DIR = path.join(ROOT, 'checklists');
const PHOTOS_DIR = path.join(ROOT, 'public', 'photos');

const DEVICE_LABELS = {
  'bambu-lab': 'Bambu Lab (3D-принтеры)',
  'falcon-2-pro': 'Falcon 2 Pro (Лазерный станок)',
};

async function walkMarkdown(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkMarkdown(full)));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(full);
    }
  }
  return files;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  return yaml.load(match[1]);
}

async function main() {
  for (const device of Object.keys(DEVICE_LABELS)) {
    const oldDir = path.join(CHECKLISTS_DIR, device);
    await fs.rm(oldDir, { recursive: true, force: true });
  }

  const guideFiles = await walkMarkdown(GUIDES_DIR);
  const summaryByDevice = {
    'bambu-lab': [],
    'falcon-2-pro': [],
  };

  for (const file of guideFiles) {
    const raw = await fs.readFile(file, 'utf8');
    const data = parseFrontmatter(raw);
    if (!data || !data.device || !Array.isArray(data.steps)) continue;

    const slug = path.basename(file, '.md');
    const device = data.device;

    // Ensure matching photo folder exists with .gitkeep
    const photoFolder = path.join(PHOTOS_DIR, device, slug);
    await fs.mkdir(photoFolder, { recursive: true });
    const gitkeepPath = path.join(photoFolder, '.gitkeep');
    try {
      await fs.access(gitkeepPath);
    } catch {
      await fs.writeFile(gitkeepPath, '', 'utf8');
    }

    // Build checklist markdown
    const checklistDir = path.join(CHECKLISTS_DIR, device);
    await fs.mkdir(checklistDir, { recursive: true });

    const lines = [
      `# Чеклист «Что снять»: ${data.title}`,
      '',
      `- **Устройство:** ${DEVICE_LABELS[device] || device}`,
      `- **Уровень:** ${data.level} · **Время:** ${data.duration}`,
      `- **Папка для фото:** \`public/photos/${device}/${slug}/\``,
      `- **Формат кадра:** горизонтальный **4:3** (телефон держите горизонтально; скриншоты программ обрезайте примерно в 4:3)`,
      '',
      '## Список кадров по порядку',
      '',
    ];

    for (let idx = 0; idx < data.steps.length; idx++) {
      const step = data.steps[idx];
      const stepNum = String(idx + 1).padStart(2, '0');
      const photoRel = (step.photo || `/photos/${device}/${slug}/step-${stepNum}.jpg`).replace(/^\//, '');
      const fileName = path.basename(photoRel);
      const diskPath = path.join(ROOT, 'public', photoRel);
      let hasPhoto = false;
      try {
        await fs.access(diskPath);
        hasPhoto = true;
      } catch {
        hasPhoto = false;
      }
      const mark = hasPhoto ? 'x' : ' ';
      const variantLabel = step.variant
        ? (Array.isArray(data.variants)
            ? (data.variants.find((v) => v.id === step.variant)?.label || step.variant)
            : step.variant)
        : '';
      const variantSuffix = variantLabel ? ` (${variantLabel})` : '';
      lines.push(`- [${mark}] **Кадр ${idx + 1} — \`${fileName}\`** (*${step.title}*${variantSuffix})`);
      lines.push(`  - **Что снять:** ${step.photoPrompt}`);
      lines.push(`  - **Текст шага:** ${step.text}`);
      if (Array.isArray(step.annotations) && step.annotations.length > 0) {
        const annSummary = step.annotations
          .map((a) => `${a.type}${a.label ? ` («${a.label}»)` : ''}`)
          .join(', ');
        lines.push(`  - **SVG-аннотации на этом кадре:** ${annSummary} — оставьте немного свободного поля вокруг объекта.`);
      }
      lines.push('');
    }

    lines.push('---');
    lines.push('');
    lines.push('После съёмки скопируйте файлы в папку выше и запустите `npm run optimize-photos` (или `npm run build`) — сайт автоматически создаст WebP-версии и `srcset`.');
    lines.push('');

    const outFile = path.join(checklistDir, `${slug}.md`);
    await fs.writeFile(outFile, lines.join('\n'), 'utf8');

    if (summaryByDevice[device]) {
      summaryByDevice[device].push({
        order: data.order ?? 10,
        title: data.title,
        slug,
        stepsCount: data.steps.length,
      });
    }
  }

  // Generate master index checklists/README.md
  const indexLines = [
    '# Чеклисты съёмки («Что снять»)',
    '',
    'Здесь собраны списки кадров для каждой инструкции. Снимайте горизонтально в формате **4:3** и сохраняйте файлы в соответствующую папку `public/photos/<устройство>/<инструкция>/`.',
    '',
  ];

  for (const [device, items] of Object.entries(summaryByDevice)) {
    items.sort((a, b) => a.order - b.order);
    indexLines.push(`## ${DEVICE_LABELS[device] || device}`);
    indexLines.push('');
    for (const item of items) {
      indexLines.push(
        `- [${item.title}](./${device}/${item.slug}.md) — ${item.stepsCount} кадров → \`public/photos/${device}/${item.slug}/\``
      );
    }
    indexLines.push('');
  }

  await fs.writeFile(path.join(CHECKLISTS_DIR, 'README.md'), indexLines.join('\n'), 'utf8');
  console.log(`[generate-checklists] Создано чеклистов: ${guideFiles.length}`);
}

main().catch((err) => {
  console.error('[generate-checklists] Ошибка:', err);
  process.exit(1);
});
