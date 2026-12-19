// Use the site's own Korean glyphs so macOS and Linux builds need no OS fonts.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { create, type Font } from 'fontkit';

const folder = join(process.cwd(), 'node_modules/@fontsource-variable/noto-sans-kr/files');
const fonts = new Map<number, Font>();
const files = readdirSync(folder).filter(file => /-wght-normal\.woff2$/.test(file));

function glyph(char: string) {
  const point = char.codePointAt(0)!;
  while (!fonts.has(point) && files.length) {
    const face = create(readFileSync(join(folder, files.pop()!))) as Font;
    const font = face.getVariation({ wght: 600 });
    for (const code of face.characterSet) fonts.set(code, font);
  }
  const font = fonts.get(point) ?? fonts.get(63)!;
  return font.glyphForCodePoint(fonts.has(point) ? point : 63);
}

export function drawTitle(text: string, size: number, baseline: number, fill: string) {
  const lines: string[] = [];
  let line = '', width = 0;
  const scale = size / 1000;
  for (const char of text.normalize('NFC')) {
    const advance = glyph(char).advanceWidth * scale;
    if (width + advance > 1040) {
      if (lines.length === 2) {
        line = Array.from(line).slice(0, -3).join('') + '…';
        break;
      }
      lines.push(line);
      line = '';
      width = 0;
    }
    if (!line && char === ' ') continue;
    line += char;
    width += advance;
  }
  lines.push(line);
  return lines.map((row, i) => {
    const y = baseline + (i - (lines.length - 1) / 2) * size * 1.35;
    let x = 0;
    const paths = Array.from(row, char => {
      const g = glyph(char);
      const path = '<path transform="translate(' + x + ' 0)" d="' + g.path.toSVG() + '"/>';
      x += g.advanceWidth;
      return path;
    });
    return `<g fill="${fill}" transform="translate(80 ${y}) scale(${scale} -${scale})">${paths.join('')}</g>`;
  }).join('');
}
