// Collage layout: 9-item cycle that tiles into clean rectangles on a 12-column grid.
// wide(8x5)+tall(4x10)+std(4x5)+std(4x5) = 12x10 block; third x3 = 12x6; half x2 = 12x6.
const CYCLE = ['wide', 'tall', 'std', 'std', 'third', 'third', 'third', 'half', 'half'];

export function layoutFor(i, count) {
  if (count < 4) return 'half';
  return CYCLE[i % CYCLE.length];
}
