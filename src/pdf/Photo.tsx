import { Image } from '@react-pdf/renderer';

type PhotoProps = {
  // A data URL, or the address of a picture.
  src: string;
  // The width and the height, in points.
  size: number;
  // How round the corners are, in points. Half of the size gives a circle.
  radius: number;
};

// The photo of the person. It is cut to a square when it is chosen, so
// here it only gets its size and its corners.
export function Photo({ src, size, radius }: PhotoProps) {
  return (
    // eslint-disable-next-line jsx-a11y/alt-text
    <Image
      src={src}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        objectFit: 'cover',
      }}
    />
  );
}
