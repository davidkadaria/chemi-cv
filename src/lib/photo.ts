// The photo of a resume is kept inside the resume itself, as text, so it
// is saved in the browser and in the data file with everything else. A
// picture straight from a phone is several megabytes; a square is cut out
// of it and made small here before it is kept.

// The side of the kept picture, in pixels. It is printed about 3.5 cm
// wide, so this is enough for a sharp print.
const SIDE = 480;

// Which square of a picture is kept.
export type Crop = {
  // Where the square stands, from 0 (the left or the top edge) to 1 (the
  // right or the bottom edge). 0.5 is the middle.
  x: number;
  y: number;
  // 1 keeps the largest square the picture has room for; 2 keeps a square
  // of half that side, and so on.
  zoom: number;
};

export const MIDDLE: Crop = { x: 0.5, y: 0.5, zoom: 1 };
export const MOST_ZOOM = 3;

// Reads a file the visitor chose. A file that is not a picture, or one the
// browser cannot read, gives null.
export async function loadPicture(file: File): Promise<ImageBitmap | null> {
  if (!file.type.startsWith('image/')) return null;

  try {
    // 'from-image' turns a photo the way its camera held it.
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    return null;
  }
}

// The square of the picture that a crop keeps, in the pixels of the
// picture.
export function cropSquare(
  size: { width: number; height: number },
  crop: Crop,
) {
  const side = Math.min(size.width, size.height) / crop.zoom;
  return {
    left: (size.width - side) * crop.x,
    top: (size.height - side) * crop.y,
    side,
  };
}

// Draws the kept square of a picture on a canvas, filling it.
export function drawCrop(
  canvas: HTMLCanvasElement,
  picture: ImageBitmap,
  crop: Crop,
) {
  const context = canvas.getContext('2d');
  if (!context) return;

  const { left, top, side } = cropSquare(picture, crop);
  // A picture with see-through parts gets white paper behind it.
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(
    picture,
    left,
    top,
    side,
    side,
    0,
    0,
    canvas.width,
    canvas.height,
  );
}

// The kept square as a small picture, ready to be put in the resume.
export function cropPhoto(picture: ImageBitmap, crop: Crop) {
  const canvas = document.createElement('canvas');
  canvas.width = SIDE;
  canvas.height = SIDE;
  drawCrop(canvas, picture, crop);
  return canvas.toDataURL('image/jpeg', 0.9);
}
