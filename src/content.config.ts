import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const annotationColor = z.enum(['accent', 'warning', 'danger', 'white']).default('accent');

const arrowAnnotation = z.object({
  type: z.literal('arrow'),
  from: z.tuple([z.number().min(0).max(100), z.number().min(0).max(100)]),
  to: z.tuple([z.number().min(0).max(100), z.number().min(0).max(100)]),
  label: z.string().optional(),
  color: annotationColor.optional(),
});

const boxAnnotation = z.object({
  type: z.literal('box'),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  w: z.number().min(1).max(100),
  h: z.number().min(1).max(100),
  label: z.string().optional(),
  color: annotationColor.optional(),
});

const badgeAnnotation = z.object({
  type: z.literal('badge'),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  number: z.union([z.number(), z.string()]),
  label: z.string().optional(),
  color: annotationColor.optional(),
});

export const annotationSchema = z.discriminatedUnion('type', [
  arrowAnnotation,
  boxAnnotation,
  badgeAnnotation,
]);

const stepSchema = z.object({
  title: z.string(),
  text: z.string(),
  photo: z.string(),
  photoPrompt: z.string(),
  variant: z.string().optional(),
  annotations: z.array(annotationSchema).optional().default([]),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    device: z.enum(['bambu-lab', 'falcon-2-pro']),
    category: z.enum(['Печать', 'Обслуживание', 'Лазер']),
    level: z.enum(['Новичок', 'Средний']),
    duration: z.string(),
    order: z.number().default(10),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    video: z
      .object({
        url: z.string().url(),
        label: z.string(),
        duration: z.string(),
      })
      .optional(),
    variantLabel: z.string().optional(),
    variants: z
      .array(
        z.object({
          id: z.string(),
          label: z.string(),
        })
      )
      .optional(),
    requirements: z.object({
      tools: z.array(z.string()).default([]),
      materials: z.array(z.string()).default([]),
    }),
    safety: z.array(z.string()).default([]),
    steps: z.array(stepSchema).min(1),
    commonMistakes: z
      .array(
        z.object({
          mistake: z.string(),
          fix: z.string(),
        })
      )
      .default([]),
    troubleshooting: z
      .array(
        z.object({
          problem: z.string(),
          solution: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { guides };
