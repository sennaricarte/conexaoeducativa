import rss from '@astrojs/rss';
import { SITE } from '../lib/site';
import { getGuiasPublicados, urlGuia } from '../lib/guias';

export async function GET(context: { site?: URL }) {
  const guias = await getGuiasPublicados();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: guias.map((g) => ({
      title: g.data.title,
      description: g.data.description,
      pubDate: g.data.publishedAt,
      link: urlGuia(g),
      categories: [g.data.editoria, ...g.data.tags],
    })),
    customData: '<language>pt-BR</language>',
  });
}
