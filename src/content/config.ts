import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    category: z.enum(['digital-capture', 'building-performance', 'industry']),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
    readTime: z.string().optional(),
  }),
});

const caseStudiesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    client: z.string().optional(),
    location: z.string(),
    services: z.array(z.string()),
    category: z.enum(['digital-capture', 'building-performance', 'both']),
    image: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    stats: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).optional(),
    testimonial: z.object({
      quote: z.string(),
      author: z.string(),
      role: z.string().optional(),
    }).optional(),
  }),
});

export const collections = {
  'blog': blogCollection,
  'case-studies': caseStudiesCollection,
};
