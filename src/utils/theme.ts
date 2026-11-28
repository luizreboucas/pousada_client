// Mesmo cálculo de cores usado pelo render final do protótipo.
function channels(hex: string) { return [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16)); }
function mix(a: string, b: string, p: number) {
  const target = channels(b);
  return '#' + channels(a).map((value, i) => Math.round(value * (1 - p) + target[i]! * p).toString(16).padStart(2, '0')).join('');
}
function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((value) => { const c = value / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; });
  return .2126 * r! + .7152 * g! + .0722 * b!;
}
const foreground = (hex: string) => luminance(hex) > .179 ? '#000000' : '#FFFFFF';
function legible(color: string, background: string) {
  let c = color;
  for (let i = 0; i < 16; i++) {
    const values = [luminance(c), luminance(background)].sort((a, b) => a - b);
    if ((values[1]! + .05) / (values[0]! + .05) >= 4.5) break;
    c = mix(c, foreground(background), .15);
  }
  return c;
}

export function themeProperties(brand = '#1E5F91', accent = '#A85E31', surface = '#FFFFFF') {
  if (![brand, accent, surface].every((value) => /^#[\da-f]{6}$/i.test(value))) return themeProperties();
  const text = foreground(surface);
  const soft = mix(brand, surface, .93);
  return {
    brand, accent, surface, background: '#F1F5F8',
    'on-brand': foreground(brand), 'on-accent': foreground(accent),
    'brand-soft': soft, 'brand-ink': legible(mix(brand, text, .6), soft),
    text: legible('#202B25', surface), 'page-text': '#26312B',
    muted: legible(mix(text, surface, .62), surface), line: mix(surface, text, .11),
    hover: mix(surface, text, .04), subtle: mix(surface, text, .02), focus: text,
    'control-line': mix(text, surface, .55), rail: brand, 'rail-ink': legible('#FFFFFF', brand),
    'rail-selected': mix(brand, '#FFFFFF', .18), 'chat-ground': mix('#F5F8FB', brand, .025),
    'waiting-ink': luminance(surface) < .18 ? '#EACB89' : '#785916', 'accent-ink': legible(accent, surface),
  };
}
