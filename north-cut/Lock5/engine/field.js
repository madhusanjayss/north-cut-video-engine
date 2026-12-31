import { box, dot, g, path, esc } from './source/art.js'
export const amber = '#ffcf61'
export const steel = '#354859'
export const effects = `<defs>
<linearGradient id="sky" x2="0%" y2="100%"><stop stop-color="#0d182a"/><stop offset=".7" stop-color="#597184"/><stop offset="1" stop-color="#baa182"/></linearGradient>
<radialGradient id="lamp"><stop stop-color="#ffcd81" stop-opacity=".64"/><stop offset="1" stop-color="#ffbb61" stop-opacity="0"/></radialGradient>
<radialGradient id="lens" r="72%"><stop offset=".38" stop-color="#030914" stop-opacity="0"/><stop offset="1" stop-color="#02060f" stop-opacity=".85"/></radialGradient>
<linearGradient id="glass" x2="75%" y2="100%"><stop stop-color="#86b8cd"/><stop offset="1" stop-color="#273d54"/></linearGradient>
</defs>`
export function grade(content, w = 960, h = 540) {
  return (
    effects +
    content +
    box(0, 0, w, h, '#13294922', 0, 0) +
    box(0, 0, w, h, 'url(#lens)', 0, 0)
  )
}
export function caption(line, index, w = 960, h = 540) {
  const words = line.split(' ')
  const spans = words
    .map(
      (word, i) =>
        '<tspan fill="' +
        (i === index ? amber : '#f5f4eb') +
        '">' +
        esc(word) +
        '</tspan>',
    )
    .join(' ')
  return (
    '<text font-family="Arial" font-size="' +
    Math.min(h * 0.054, (w * 1.42) / line.length) +
    '" font-weight="900" text-anchor="middle" x="' +
    w / 2 +
    '" y="' +
    h * 0.917 +
    '" stroke="#081221" stroke-width="' +
    h * 0.011 +
    '" paint-order="stroke">' +
    spans +
    '</text>'
  )
}
export function jacket(color) {
  return (
    path(
      'M-29 -65 Q-51 -71 -36 -91 Q0 -108 36 -91 Q51 -72 29 -65 L18 -56 L0 -48 L-18 -56Z',
      color,
      4,
    ) +
    path('M-24 -71L0 -49L25 -71 M0 -49V-8', 'none', 2, '#a4bcc5') +
    path('M-28 -3L-20 -20H20L28 -3', 'none', 2, '#192431') +
    box(-34, -37, 14, 5, amber, 1, 0) +
    path('M-12 -52v18M12 -52v14', 'none', 2, '#e4ddc9')
  )
}
