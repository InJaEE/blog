import rss from '@astrojs/rss';
import { publishedPosts } from '../lib/content';
import { absolute } from '../lib/seo';
import { site } from '../lib/site';

export async function GET() {
  return rss({
    title: site.name, description: site.description, site: absolute(),
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: '<language>ko-KR</language><atom:link href="' + absolute('rss.xml') + '" rel="self" type="application/rss+xml"/>',
    items: (await publishedPosts()).map(({ id, data }) => ({
      title: data.title, description: data.description, link: absolute('posts/' + id + '/'),
      pubDate: data.date, categories: data.tags,
    })),
  });
}
