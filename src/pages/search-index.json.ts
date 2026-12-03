import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { DEVICES } from '../data/devices';
import { getGuideUrl, sortGuides } from '../utils/guides';

export const GET: APIRoute = async () => {
  const allGuides = sortGuides(await getCollection('guides'));

  const index = allGuides.map((guide) => {
    const device = DEVICES[guide.data.device];
    const stepsText = guide.data.steps.map((s) => `${s.title} ${s.text}`).join(' ');
    return {
      title: guide.data.title,
      url: getGuideUrl(guide),
      deviceName: device.name,
      deviceSlug: device.slug,
      category: guide.data.category,
      level: guide.data.level,
      duration: guide.data.duration,
      summary: guide.data.summary,
      searchText: [
        guide.data.title,
        guide.data.summary,
        device.name,
        device.subtitle,
        device.software,
        guide.data.category,
        guide.data.level,
        guide.data.tags.join(' '),
        stepsText,
      ]
        .join(' ')
        .toLowerCase(),
    };
  });

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
