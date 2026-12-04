// True for a colour too light to carry white text: '#ffd84a' is, '#1f3a5f'
// is not. Expects the '#rrggbb' form.
export function isLight(color: string) {
  const red = parseInt(color.slice(1, 3), 16);
  const green = parseInt(color.slice(3, 5), 16);
  const blue = parseInt(color.slice(5, 7), 16);

  // How bright the eye finds the colour, from 0 to 255.
  return 0.299 * red + 0.587 * green + 0.114 * blue > 160;
}
