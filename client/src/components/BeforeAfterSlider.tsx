import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { MoveHorizontal } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import { useLanguage } from "@/lib/i18n";

type BeforeAfterSliderProps = {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  label: string;
  /**
   * "cover" (default) crops each photo to fill the frame — the original,
   * safe behaviour for ordinary landscape photos.
   * "contain" shows the full photo with a softened backdrop of itself
   * filling the rest of the frame — use this only for projects that include
   * portrait (9:16-style) photos, since forcing those into "cover" crops
   * away most of the image.
   */
  fit?: "cover" | "contain";
  /** Rendered width hint for the browser, same syntax as <img sizes>. */
  sizes?: string;
};

export default function BeforeAfterSlider({ before, after, beforeAlt, afterAlt, label, fit = "cover", sizes = "(max-width: 900px) 100vw, 800px" }: BeforeAfterSliderProps) {
  const { lang } = useLanguage();
  const sliderRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const rafRef = useRef<number | null>(null);
  const pendingClientX = useRef<number | null>(null);

  const dismissHint = () => setShowHint(false);
  const applyPosition = (clientX: number) => {
    const element = sliderRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    setPosition(Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100)));
  };
  const updatePosition = useCallback((clientX: number) => {
    pendingClientX.current = clientX;
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (pendingClientX.current !== null) applyPosition(pendingClientX.current);
    });
  }, []);
  useEffect(() => () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current); }, []);

  const stopDrag = () => setDragging(false);
  const startDrag = (event: PointerEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dismissHint();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updatePosition(event.clientX);
  };
  const moveDrag = (event: PointerEvent<HTMLElement>) => {
    if (!dragging) return;
    event.preventDefault();
    updatePosition(event.clientX);
  };
  const handleSurfacePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("button, input")) return;
    startDrag(event);
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    dismissHint();
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((current) => Math.max(4, current - 5));
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((current) => Math.min(96, current + 5));
    }
    if (event.key === "Home") setPosition(4);
    if (event.key === "End") setPosition(96);
  };

  const beforeLabelOpacity = Math.max(0.22, Math.min(1, position / 50));
  const afterLabelOpacity = Math.max(0.22, Math.min(1, (100 - position) / 50));
  const beforeLabelActive = position >= 50;
  const afterLabelActive = position <= 50;
  const isContain = fit === "contain";

  // Some jobs only have photos of the finished work, uploaded to both fields.
  // Dragging between two identical pictures makes no sense, so show one.
  if (before === after) {
    return (
      <div className={`before-after-slider before-after-slider--single${isContain ? " before-after-slider--contain" : ""}`}>
        {isContain && <ResponsiveImage className="before-after-slider__blur-bg" src={after} sizes="200px" aria-hidden="true" />}
        <ResponsiveImage className="before-after-slider__image" src={after} alt={afterAlt} sizes={sizes} />
      </div>
    );
  }

  return (
    <div
      ref={sliderRef}
      className={`before-after-slider${dragging ? " is-dragging" : ""}${isContain ? " before-after-slider--contain" : ""}`}
      onPointerDownCapture={handleSurfacePointerDown}
      onPointerMove={moveDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
    >
      <div className="before-after-slider__layer before-after-slider__layer--after">
        {isContain && <ResponsiveImage className="before-after-slider__blur-bg" src={after} sizes="200px" aria-hidden="true" />}
        <ResponsiveImage className="before-after-slider__image before-after-slider__image--after" src={after} alt={afterAlt} sizes={sizes} />
      </div>
      <div className="before-after-slider__before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <div className="before-after-slider__layer">
          {isContain && <ResponsiveImage className="before-after-slider__blur-bg" src={before} sizes="200px" aria-hidden="true" />}
          <ResponsiveImage className="before-after-slider__image" src={before} alt={beforeAlt} sizes={sizes} />
        </div>
      </div>
      <div className="before-after-slider__divider" style={{ left: `${position}%` }} aria-hidden="true" />
      <span className={`before-after-slider__label before-after-slider__label--before${beforeLabelActive ? " is-active" : " is-muted"}`} style={{ opacity: beforeLabelOpacity }}>{lang === "en" ? "BEFORE" : "ÖNCE"}</span>
      <span className={`before-after-slider__label before-after-slider__label--after${afterLabelActive ? " is-active" : " is-muted"}`} style={{ opacity: afterLabelOpacity }}>{lang === "en" ? "AFTER" : "SONRA"}</span>
      {showHint && <span className="before-after-slider__hint"><MoveHorizontal size={14} aria-hidden="true" /><span className="before-after-slider__hint-long">{lang === "en" ? "Drag left or right" : "Tutarak sağa-sola sürükleyin"}</span><span className="before-after-slider__hint-short">{lang === "en" ? "Drag" : "Sürükleyin"}</span></span>}
      <button
        className="before-after-slider__handle"
        style={{ left: `${position}%` }}
        type="button"
        role="slider"
        aria-label={lang === "en" ? `${label} before and after comparison` : `${label} önce ve sonra karşılaştırması`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(position)}
        onKeyDown={handleKeyDown}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
      >
        <span aria-hidden="true">↔</span>
      </button>
    </div>
  );
}
