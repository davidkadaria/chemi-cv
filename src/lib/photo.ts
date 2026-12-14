// The photo of a resume is kept inside the resume itself, as text, so it
// is saved in the browser and in the data file with everything else. A
// picture straight from a phone is several megabytes; it is made small
// here before it is kept.

// The side of the kept picture, in pixels. It is printed about 3.5 cm
// wide, so this is enough for a sharp print.
const SIDE = 480;

// Cuts the picture to a square around its middle, makes it small and
// gives it back as a data URL. A file that is not a picture gives null.
export async function readPhoto(file: File): Promise<string | null> {
  if (!file.type.startsWith('image/')) return null;

  let picture: ImageBitmap;
  try {
    // 'from-image' turns a photo the way its camera held it.
    picture = await createImageBitmap(file, {
      imageOrientation: 'from-image',
    });
  } catch {
    // The browser cannot read this kind of picture.
    return null;
  }

  const side = Math.min(picture.width, picture.height);
  const canvas = document.createElement('canvas');
  canvas.width = SIDE;
  canvas.height = SIDE;

  const context = canvas.getContext('2d');
  if (!context) return null;

  // A picture with see-through parts gets white paper behind it.
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, SIDE, SIDE);
  context.drawImage(
    picture,
    (picture.width - side) / 2,
    (picture.height - side) / 2,
    side,
    side,
    0,
    0,
    SIDE,
    SIDE,
  );
  picture.close();

  return canvas.toDataURL('image/jpeg', 0.9);
}
