import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Coleção de guias, pronta para a onda 1 do plano de lançamento.
// Cada guia é um .md em src/content/guias/, publicado texto a texto
// com aprovação prévia. Guia em rascunho usa draft: true e não entra
// nas páginas nem no RSS.
const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    editoria: z.enum([
      'bolsas-e-acesso',
      'escola-e-faculdade',
      'cursos-e-carreira',
      'familia-e-aprendizagem',
      'professor-e-escola',
    ]),
    // Autor real, definido por Senna. Sem valor padrão: guia sem autor
    // identificado não passa no build de propósito.
    author: z.string(),
    reviewer: z.string().optional(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    // Data da última conferência da fonte primária (selo "Conferido em").
    conferidoEm: z.coerce.date().optional(),
    image: z.string().optional(),
    imageCredit: z.string().optional(),
    sourceName: z.string().optional(),
    sourceUrl: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    sponsored: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guias };
