import { getCollection, type CollectionEntry } from 'astro:content';

export type Guia = CollectionEntry<'guias'>;

export async function getGuiasPublicados(): Promise<Guia[]> {
  const guias = await getCollection('guias', ({ data }) => !data.draft);
  return guias.sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );
}

export const urlGuia = (guia: Guia) => `/guias/${guia.id}/`;
