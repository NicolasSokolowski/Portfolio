import { useRef, useEffect } from "react";

type Props = {
  className?: string;
  fontSize?: number;
  density?: number; // 0.5 - 1.5 multiplier for how many columns of characters
  speed?: number;
  backgroundFade?: number;
  charSet?: string;
  overlayText?: string;
};

const DEFAULT_CHARSET =
  "アァカサタナハマヤャラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function MatrixDiv({
  className = "lg:-top-10 md:-top-9 md:-left-4 sm:-top-8 sm:-left-3 -left-2 -top-6 size-full rounded-2xl overflow-hidden bg-black relative",
  fontSize = 16,
  density = 1.0,
  speed = 1.0,
  backgroundFade = 0.07,
  charSet = DEFAULT_CHARSET,
  overlayText = "CHARGEMENT..."
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let mounted = true;

    const setSize = () => {
      const parent = canvas.parentElement ?? document.body;
      const width = Math.max(1, parent.clientWidth);
      const height = Math.max(1, parent.clientHeight);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    let resizeObserver: ResizeObserver | null = null;
    try {
      resizeObserver = new ResizeObserver(() => {
        setSize();
        initColumns();
      });
      resizeObserver.observe(canvas.parentElement ?? canvas);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      window.addEventListener("resize", () => {
        setSize();
        initColumns();
      });
    }

    let columns = 0;
    let drops: number[] = [];
    const chars = charSet.split("");

    const initColumns = () => {
      const parent = canvas.parentElement ?? document.body;
      const width = Math.max(1, parent.clientWidth);
      // Adjust columns based on fontSize and density to keep spacing consistent
      columns = Math.floor((width / fontSize) * density);
      drops = new Array(columns)
        .fill(0)
        .map(() => Math.floor(Math.random() * 50));
    };

    initColumns();

    ctx.font = `${fontSize}px monospace`;
    ctx.textBaseline = "top";

    const draw = () => {
      if (!mounted) return;

      const parent = canvas.parentElement ?? document.body;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      ctx.fillStyle = `rgba(0, 0, 0, ${backgroundFade})`;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < columns; i++) {
        const x = i * fontSize + (Math.random() < 0.02 ? Math.random() * 2 : 0);
        const y = drops[i] * fontSize;

        ctx.fillStyle = "#b6ffb6";
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, x, y);

        if (drops[i] > 0 && Math.random() < 0.05) {
          ctx.fillStyle = "#8bff8b";
          ctx.fillText(
            chars[Math.floor(Math.random() * chars.length)],
            x,
            y - fontSize
          );
        }

        const velocity = 0.5 + Math.random() * 1.5;
        drops[i] = drops[i] + velocity * speed;

        if (drops[i] * fontSize > h && Math.random() > 0.975) {
          drops[i] = 0;
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      mounted = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [fontSize, density, speed, backgroundFade, charSet]);

  return (
    <div className={className}>
      <canvas ref={canvasRef} className="absolute inset-0 block" />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="animate-pulse font-matrix text-sm tracking-wider text-green-300 drop-shadow-[0_2px_6px_rgba(0,255,70,0.25)] md:text-base lg:text-xl">
          <span className="opacity-80">{overlayText}</span>
        </div>
      </div>
    </div>
  );
}
