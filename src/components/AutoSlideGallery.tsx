import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AutoSlideGalleryProps {
  images: string[];
  alt: string;
  intervalMs?: number;
  initialDelayMs?: number;
  showArrows?: boolean;
  showDots?: boolean;
  dotsPosition?: 'bottom-center' | 'top-center';
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  imgClassName?: string;
}

export default function AutoSlideGallery({
  images,
  alt,
  intervalMs = 3500,
  initialDelayMs = 0,
  showArrows = false,
  showDots = true,
  dotsPosition = 'bottom-center',
  loading = 'lazy',
  fetchPriority = 'auto',
  imgClassName = 'w-full h-full object-cover object-center',
}: AutoSlideGalleryProps) {
  const uniqueImages = images.filter(Boolean);
  const count = uniqueImages.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Reset to first slide whenever image set changes (e.g., switching case study slug)
  const key = uniqueImages.join('|');
  useEffect(() => {
    setActiveIndex(0);
  }, [key]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (count <= 1 || isPaused) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % count);
      }, intervalMs);
    }, initialDelayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [count, isPaused, intervalMs, initialDelayMs, key]);

  if (count === 0) return null;

  return (
    <div
      className="relative w-full h-full overflow-hidden group/slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {uniqueImages.map((src, idx) => {
        const isActive = idx === activeIndex;
        return (
          <img
            key={`${src}-${idx}`}
            src={src}
            alt={`${alt} — Slide ${idx + 1}`}
            width={1200}
            height={675}
            loading={idx === 0 ? loading : 'lazy'}
            fetchPriority={idx === 0 ? fetchPriority : 'low'}
            decoding="async"
            referrerPolicy="no-referrer"
            aria-hidden={!isActive}
            className={`absolute inset-0 will-change-[opacity] transition-opacity duration-700 ease-in-out ${imgClassName} ${
              isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
            }`}
          />
        );
      })}

      {/* Optional Prev/Next Arrows (Detail Hero) */}
      {showArrows && count > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/65 hover:bg-black/80 md:backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover/slider:opacity-100 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next slide"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/65 hover:bg-black/80 md:backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover/slider:opacity-100 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Subtle Slide Indicator Dots */}
      {showDots && count > 1 && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/55 md:backdrop-blur-md ${
            dotsPosition === 'top-center' ? 'top-4' : 'bottom-4'
          }`}
          role="tablist"
          aria-label="Gallery slides"
        >
          {uniqueImages.map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show slide ${idx + 1}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
