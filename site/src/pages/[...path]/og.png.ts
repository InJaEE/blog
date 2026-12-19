import { Resvg } from '@resvg/resvg-js';
import { inventory } from '../../lib/seo';
import { drawTitle } from '../../lib/share';

export async function getStaticPaths() {
  return (await inventory()).map(({ path, title }) => ({
    params: { path: path.slice(0, -1) || undefined }, props: { title },
  }));
}

export function GET({ props }: { props: { title: string } }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#17191c"/>
    <path d="M80 126H1120M80 508H1120" stroke="#424852" stroke-width="2"/>
    ${drawTitle('InJaEE', 30, 86, '#9dc4fa')}
    ${drawTitle(props.title, 68, 338, '#f2f4f8')}
    ${drawTitle('백인재   /   Frontend Developer', 28, 574, '#bdc3ce')}
  </svg>`;
  const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
