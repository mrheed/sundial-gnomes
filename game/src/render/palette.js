// One warm palette for the whole garden: lawn greens, terracotta, parchment and the two team colours.
export const PAL = {
  ink: '#2b1d10',
  parchment: '#f6e7c4',
  parchmentDark: '#e8d2a2',
  wood: '#6a4426',
  woodDark: '#4a2e18',
  woodLight: '#8a5a32',
  gold: '#ffcf4a',
  gnome: '#4fc3ff',
  gnomeDark: '#1f6fa8',
  pest: '#ff5a46',
  pestDark: '#a8261a',
  good: '#5fd068',
  bad: '#ff5a46',
  time: '#ffb84a',
  wet: '#4aa8ff',
  white: '#fffaf0',
  grassA: '#88bd52',
  grassB: '#7db149',
  font: "'Trebuchet MS', 'Segoe UI', 'DejaVu Sans', Verdana, sans-serif",
};

export function font(size, weight = 'bold') {
  return `${weight} ${size}px ${PAL.font}`;
}
