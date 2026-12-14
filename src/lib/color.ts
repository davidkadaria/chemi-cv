// True for a colour too light to carry white text: '#ffd84a' is, '#1f3a5f'
// is not. Expects the '#rrggbb' form.
export function isLight(color: string) {
  const red = parseInt(color.slice(1, 3), 16);
  const green = parseInt(color.slice(3, 5), 16);
  const blue = parseInt(color.slice(5, 7), 16);

  // How bright the eye finds the colour, from 0 to 255.
  return 0.299 * red + 0.587 * green + 0.114 * blue > 160;
}

// A colour for text and thin lines on white paper. A dark colour is given
// back as it is. A light one ('#ffd84a') would not be read, so it is made
// darker, step by step, until it can be: the hue stays, the lightness goes.
export function onPaper(color: string) {
  let channels = [1, 3, 5].map((start) =>
    parseInt(color.slice(start, start + 2), 16),
  );
  const brightness = ([red, green, blue]: number[]) =>
    0.299 * red + 0.587 * green + 0.114 * blue;

  while (brightness(channels) > 125) {
    channels = channels.map((channel) => Math.floor(channel * 0.92));
  }
  return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}
