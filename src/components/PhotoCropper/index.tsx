'use client';

import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { useDictionary } from '@/lib/dictionary';
import {
  MIDDLE,
  MOST_ZOOM,
  cropPhoto,
  cropSquare,
  drawCrop,
} from '@/lib/photo';
import type { Crop } from '@/lib/photo';
import './PhotoCropper.css';

// The side of the picture the visitor moves, in pixels of the canvas. It
// is drawn smaller on a phone by the styles.
const VIEW = 480;

type PhotoCropperProps = {
  // The dialog is open while there is a picture.
  picture: ImageBitmap | null;
  onDone: (photo: string) => void;
  onCancel: () => void;
};

// Asks which square of a chosen picture to keep: the visitor drags the
// picture under a round window and makes it larger with a slider. What is
// seen in the window is what is printed.
export function PhotoCropper({ picture, onDone, onCancel }: PhotoCropperProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  // The browser's own dialog: it keeps the focus inside and closes on Esc.
  useEffect(() => {
    if (picture) dialog.current?.showModal();
    else dialog.current?.close();
  }, [picture]);

  return (
    <dialog ref={dialog} className="PhotoCropper" onClose={onCancel}>
      {/* Every picture gets a box of its own, which begins at the middle. */}
      {picture && (
        <CropBox picture={picture} onDone={onDone} onCancel={onCancel} />
      )}
    </dialog>
  );
}

type CropBoxProps = {
  picture: ImageBitmap;
  onDone: (photo: string) => void;
  onCancel: () => void;
};

function CropBox({ picture, onDone, onCancel }: CropBoxProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.personal.photo;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [crop, setCrop] = useState<Crop>(MIDDLE);
  // Where the pointer was when it last moved, while the picture is held.
  const held = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (canvas.current) drawCrop(canvas.current, picture, crop);
  }, [picture, crop]);

  function move(event: PointerEvent<HTMLCanvasElement>) {
    if (!held.current || !canvas.current) return;

    // How far the pointer went, in pixels of the screen.
    const dx = event.clientX - held.current.x;
    const dy = event.clientY - held.current.y;
    held.current = { x: event.clientX, y: event.clientY };

    // The picture follows the pointer. A pixel of the screen is this many
    // pixels of the picture.
    const { side } = cropSquare(picture, crop);
    const scale = side / canvas.current.getBoundingClientRect().width;
    const roomX = picture.width - side;
    const roomY = picture.height - side;
    const within = (value: number) => Math.min(1, Math.max(0, value));

    setCrop({
      ...crop,
      x: roomX > 0 ? within(crop.x - (dx * scale) / roomX) : 0.5,
      y: roomY > 0 ? within(crop.y - (dy * scale) / roomY) : 0.5,
    });
  }

  return (
    <div className="PhotoCropper__box">
      <h2 className="PhotoCropper__title">{labels.cropTitle}</h2>
      <p className="PhotoCropper__text">{labels.cropText}</p>

      <div className="PhotoCropper__window">
        <canvas
          ref={canvas}
          className="PhotoCropper__picture"
          width={VIEW}
          height={VIEW}
          onPointerDown={(event) => {
            held.current = { x: event.clientX, y: event.clientY };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={move}
          onPointerUp={() => (held.current = null)}
          onPointerCancel={() => (held.current = null)}
        />
      </div>

      <label className="PhotoCropper__zoom">
        <span>{labels.zoom}</span>
        <input
          type="range"
          min={1}
          max={MOST_ZOOM}
          step={0.01}
          value={crop.zoom}
          onChange={(event) =>
            setCrop({ ...crop, zoom: Number(event.target.value) })
          }
        />
      </label>

      <div className="PhotoCropper__actions">
        <button
          type="button"
          className="PhotoCropper__button"
          onClick={onCancel}
        >
          {labels.cancel}
        </button>
        <button
          type="button"
          className="PhotoCropper__button PhotoCropper__button--primary"
          onClick={() => onDone(cropPhoto(picture, crop))}
        >
          {labels.use}
        </button>
      </div>
    </div>
  );
}
