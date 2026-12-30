import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** Set at build time (vite.config.ts): true on Vercel, where the image service exists. */
declare const __IMAGE_OPTIMIZER__: boolean;

// Must match "images.sizes" in vercel.json; any other width is refused.
const WIDTHS = [480, 800, 1200, 1600];

const canOptimize = (src: string) =>
  __IMAGE_OPTIMIZER__ && !/\.svg(\?|$)/.test(src) && (src.startsWith("/") || src.includes(".supabase.co/storage/"));

const optimized = (src: string, width: number) => `/_vercel/image?url=${encodeURIComponent(src)}&w=${width}&q=70`;

type ResponsiveImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & { src: string; sizes: string };

/**
 * Serves a photo at the size the screen needs instead of the multi-megabyte
 * original uploaded from a phone. If the resized copy cannot be produced it
 * falls back to the original file.
 */
export default function ResponsiveImage({ src, sizes, alt = "", loading = "lazy", ...rest }: ResponsiveImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const useOriginal = failedSrc === src || !canOptimize(src);

  // The image may already have failed before React attached onError to the
  // prerendered HTML.
  useEffect(() => {
    const image = ref.current;
    if (image && image.complete && image.naturalWidth === 0 && image.currentSrc) setFailedSrc(src);
  }, [src]);

  return (
    <img
      ref={ref}
      loading={loading}
      decoding="async"
      {...rest}
      alt={alt}
      sizes={useOriginal ? undefined : sizes}
      srcSet={useOriginal ? undefined : WIDTHS.map((width) => `${optimized(src, width)} ${width}w`).join(", ")}
      src={useOriginal ? src : optimized(src, 1200)}
      onError={() => setFailedSrc(src)}
    />
  );
}
