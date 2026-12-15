import { useEffect, useRef } from "react";

export function HeroSilk() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let image: ImageData | undefined;
    let frame = 0;
    let visible = false;
    let lastPaint = 0;
    let phase = 0;

    function paint(time: number) {
      if (!image) return;
      const { width, height, data } = image;
      let pixel = 0;

      for (let y = 0; y < height; y++) {
        const v = (y / height) * 2;
        for (let x = 0; x < width; x++) {
          const u = (x / width) * 2;
          const fold = v + 0.03 * Math.sin(8 * u - time);
          const diagonal = u + fold;
          const silk =
            0.6 +
            0.4 *
              Math.sin(
                5 * (diagonal + Math.cos(3 * u + 5 * fold) + 0.02 * time) +
                  0.6 * Math.sin(20 * (diagonal - 0.1 * time)),
              );

          data[pixel++] = 126;
          data[pixel++] = 145;
          data[pixel++] = 177;
          data[pixel++] = 32 * silk * silk;
        }
      }

      context?.putImageData(image, 0, 0);
    }

    function animate(now: number) {
      if (now - lastPaint >= 32) {
        if (lastPaint) phase += Math.min(now - lastPaint, 50) * 0.00045;
        lastPaint = now;
        paint(phase);
      }
      frame = requestAnimationFrame(animate);
    }

    function syncMotion() {
      cancelAnimationFrame(frame);
      lastPaint = 0;
      if (visible && !motion.matches) frame = requestAnimationFrame(animate);
    }

    const resize = new ResizeObserver(([{ contentRect }]) => {
      // Keep the texture soft and cap the work per frame on large displays.
      const scale = 240 / Math.max(contentRect.width, contentRect.height, 240);
      canvas.width = Math.max(1, Math.round(contentRect.width * scale));
      canvas.height = Math.max(1, Math.round(contentRect.height * scale));
      image = context.createImageData(canvas.width, canvas.height);
      paint(phase);
    });
    resize.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    });
    intersection.observe(canvas);
    motion.addEventListener("change", syncMotion);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full mask-[radial-gradient(ellipse_at_center,transparent_10%,black_80%)]"
    />
  );
}
