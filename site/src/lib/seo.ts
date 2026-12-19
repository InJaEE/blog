import { href, publishedPosts } from './content';
import { site } from './site';

export function absolute(path = '') {
  return new URL(href(path), import.meta.env.SITE).href;
}

export const author = {
  '@type': 'Person',
  '@id': absolute('resume/') + '#person',
  name: '백인재',
  alternateName: 'InJaEE',
  jobTitle: '프론트엔드 개발자',
  url: absolute('resume/'),
  sameAs: [site.github, site.linkedin],
};

export const titles = {
  home: site.name,
  resume: '프론트엔드 개발자 백인재 이력서',
  articles: '개발 글 목록',
  tags: '주제별 글 목록',
};

export async function inventory(): Promise<Array<{ path: string; title: string; modified?: Date }>> {
  const posts = await publishedPosts();
  const tags = [...new Set(posts.flatMap(p => p.data.tags))].sort();
  return [
    ...(site.navigation.find(item => item.path === '')?.enabled ? [{ path: '', title: titles.home }] : []),
    { path: 'resume/', title: titles.resume },
    ...(posts.length && site.navigation.find(item => item.path === 'articles/')?.enabled ? [{ path: 'articles/', title: titles.articles }] : []),
    ...(tags.length ? [{ path: 'tags/', title: titles.tags }] : []),
    ...tags.map(tag => ({ path: 'tags/' + tag + '/', title: '#' + tag })),
    ...posts.map(({ id, data }) => ({
      path: 'posts/' + id + '/', title: data.title, modified: data.updated ?? data.date,
    })),
  ];
}
