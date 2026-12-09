import { useEffect, useRef, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';

const SIZE = 72;
const SCALE = 2; // draw at 2x for sharp foil on retina screens

/**
 * Gold foil coin that wipes away under the pointer, revealing what is underneath, the
 * "scratch to reveal our date" trick from trending digital wedding invites.
 */
export const ScratchReveal = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const strokes = useRef(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const s = SIZE * SCALE;
    const foil = ctx.createLinearGradient(0, 0, s, s);
    foil.addColorStop(0, '#9c6f24');
    foil.addColorStop(0.3, '#f4dc97');
    foil.addColorStop(0.5, '#c4923c');
    foil.addColorStop(0.72, '#fbeab8');
    foil.addColorStop(1, '#a57728');
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, s, s);
    // fine glitter so it reads as foil, not flat paint
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.5})`;
      ctx.fillRect(Math.random() * s, Math.random() * s, 1.5, 1.5);
    }
    ctx.fillStyle = 'rgba(90,55,10,0.55)';
    ctx.font = `600 ${11 * SCALE}px Manrope, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦', s / 2, s / 2);
  }, []);

  const scratch = (e: PointerEvent<HTMLCanvasElement>) => {
    if (done || (e.pointerType !== 'mouse' && e.buttons === 0)) return;
    const canvas = e.currentTarget;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // works under CSS zoom: map from the canvas's on-screen box to its pixels
    const box = canvas.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * canvas.width;
    const y = ((e.clientY - box.top) / box.height) * canvas.height;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 11 * SCALE, 0, Math.PI * 2);
    ctx.fill();

    // every few strokes, check how much foil is gone and clear the rest once mostly revealed
    if (++strokes.current % 6 === 0) {
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let clear = 0;
      for (let i = 3; i < data.length; i += 16) if (data[i] === 0) clear++;
      if (clear / (data.length / 16) > 0.5) setDone(true);
    }
  };

  return (
    <span className="relative block select-none overflow-hidden rounded-full" style={{ width: SIZE, height: SIZE }}>
      <span className="flex h-full w-full items-center justify-center rounded-full border border-[#d4af6a]/60 bg-[#2a0716]">{children}</span>
      <canvas
        ref={ref}
        width={SIZE * SCALE}
        height={SIZE * SCALE}
        onPointerMove={scratch}
        onPointerDown={(e) => {
          e.preventDefault(); // a drag should scratch, not select the text around it
          scratch(e);
        }}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full cursor-grab touch-none rounded-full transition-opacity duration-700 ${done ? 'pointer-events-none opacity-0' : ''}`}
      />
    </span>
  );
};
