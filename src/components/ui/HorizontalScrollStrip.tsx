import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface HorizontalScrollStripProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  /**
   * CSS color matching the immediate container background so left/right edge
   * fades blend seamlessly (e.g. '#FFFFFF', '#0B1324', or 'transparent').
   */
  fadeColor?: string;
  /** Show subtle floating prev/next arrow buttons on overflow (desktop & touch). */
  showArrows?: boolean;
  /** Pixels to scroll per arrow click (defaults to 70% of visible width, min 180). */
  stepPx?: number;
  /** Accessible label for the scroll region / arrow buttons. */
  ariaLabel?: string;
  role?: string;
  /** Fixed element rendered outside the scroll area on the left (never clipped). */
  leading?: React.ReactNode;
  /** Fixed element rendered outside the scroll area on the right (never clipped). */
  trailing?: React.ReactNode;
  /** Optional tone override for arrow buttons when container background differs from global theme. */
  tone?: 'auto' | 'light' | 'dark';
}

export const HorizontalScrollStrip: React.FC<HorizontalScrollStripProps> = ({
  children,
  className = '',
  contentClassName = '',
  fadeColor,
  showArrows = true,
  stepPx,
  ariaLabel,
  role,
  leading,
  trailing,
  tone = 'auto',
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({ isDown: false, startX: 0, startScrollLeft: 0, moved: false });

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(maxScroll > 2 && el.scrollLeft < maxScroll - 2);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    updateScrollState();

    const onScroll = () => updateScrollState();
    el.addEventListener('scroll', onScroll, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateScrollState());
      resizeObserver.observe(el);
    }

    let mutationObserver: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(() => updateScrollState());
      mutationObserver.observe(el, { childList: true, subtree: true });
    }

    window.addEventListener('resize', updateScrollState);

    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScrollState);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [updateScrollState]);

  // Translate vertical mouse wheel into smooth horizontal scroll when overflowing.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 2) return;

      const absY = Math.abs(e.deltaY);
      const absX = Math.abs(e.deltaX);
      if (absY <= absX || absY < 1) return;

      const scrollingRight = e.deltaY > 0;
      const atStart = el.scrollLeft <= 1;
      const atEnd = el.scrollLeft >= maxScroll - 1;

      // Allow parent container to continue scrolling naturally once at an edge.
      if ((scrollingRight && atEnd) || (!scrollingRight && atStart)) {
        return;
      }

      e.preventDefault();
      el.scrollLeft += e.deltaY;
      updateScrollState();
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [updateScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = stepPx ?? Math.max(180, Math.round(el.clientWidth * 0.68));
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;

    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const el = scrollerRef.current;
    if (!drag.isDown || !el) return;

    const deltaX = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(deltaX) > 6) {
      drag.moved = true;
      setIsDragging(true);
    }
    if (drag.moved) {
      el.scrollLeft = drag.startScrollLeft - deltaX;
      updateScrollState();
    }
  };

  const endDrag = () => {
    if (!dragStateRef.current.isDown) return;
    const wasMoved = dragStateRef.current.moved;
    dragStateRef.current.isDown = false;
    setIsDragging(false);
    if (wasMoved) {
      // Keep moved flag through the imminent click event so drag-release never activates a child button/link.
      window.setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 0);
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.moved = false;
    }
  };

  const arrowSurfaceClass =
    tone === 'dark'
      ? 'bg-[#0F2040]/95 hover:bg-[#17305E] border-blue-200/20 text-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.45)]'
      : tone === 'light'
        ? 'bg-white/95 hover:bg-[#F3F8FE] border-[#CBD8EA] text-slate-800 hover:text-[#0A3572] shadow-[0_2px_8px_rgba(11,29,58,0.12)]'
        : 'bg-white/95 hover:bg-[#F3F8FE] border-[#CBD8EA] text-slate-800 hover:text-[#0A3572] shadow-[0_2px_8px_rgba(11,29,58,0.12)] dark:bg-[#0F2040]/95 dark:hover:bg-[#17305E] dark:border-blue-200/20 dark:text-slate-100 dark:shadow-[0_2px_10px_rgba(0,0,0,0.45)]';

  const leftFadeStyle: React.CSSProperties | undefined = fadeColor
    ? { background: `linear-gradient(to right, ${fadeColor} 30%, transparent 100%)` }
    : undefined;

  const rightFadeStyle: React.CSSProperties | undefined = fadeColor
    ? { background: `linear-gradient(to left, ${fadeColor} 30%, transparent 100%)` }
    : undefined;

  const defaultLeftFadeClass = fadeColor
    ? ''
    : tone === 'dark'
      ? 'bg-gradient-to-r from-[#071225] via-[#071225]/85 to-transparent'
      : tone === 'light'
        ? 'bg-gradient-to-r from-white via-white/85 to-transparent'
        : 'bg-gradient-to-r from-white via-white/85 to-transparent dark:from-[#071225] dark:via-[#071225]/85';

  const defaultRightFadeClass = fadeColor
    ? ''
    : tone === 'dark'
      ? 'bg-gradient-to-l from-[#071225] via-[#071225]/85 to-transparent'
      : tone === 'light'
        ? 'bg-gradient-to-l from-white via-white/85 to-transparent'
        : 'bg-gradient-to-l from-white via-white/85 to-transparent dark:from-[#071225] dark:via-[#071225]/85';

  return (
    <div className={`relative flex items-center min-w-0 ${className}`}>
      {leading && <div className="shrink-0">{leading}</div>}

      <div className="relative flex-1 min-w-0">
        {/* Left fade + arrow button */}
        {canScrollLeft && (
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pr-4 ${
              showArrows ? 'w-12' : 'w-8'
            } ${defaultLeftFadeClass}`}
            style={leftFadeStyle}
            aria-hidden={!showArrows}
          >
            {showArrows && (
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                aria-label={ariaLabel ? `Scroll ${ariaLabel} left` : 'Scroll left'}
                className={`pointer-events-auto h-6 w-6 rounded-full border flex items-center justify-center transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0E63E5] ${arrowSurfaceClass}`}
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        <div
          ref={scrollerRef}
          role={role}
          aria-label={ariaLabel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={handleClickCapture}
          className={`flex items-center overflow-x-auto no-scrollbar ${
            isDragging ? 'cursor-grabbing select-none' : 'scroll-smooth'
          } ${contentClassName}`}
        >
          {children}
        </div>

        {/* Right fade + arrow button */}
        {canScrollRight && (
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center justify-end pl-4 ${
              showArrows ? 'w-12' : 'w-8'
            } ${defaultRightFadeClass}`}
            style={rightFadeStyle}
            aria-hidden={!showArrows}
          >
            {showArrows && (
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                aria-label={ariaLabel ? `Scroll ${ariaLabel} right` : 'Scroll right'}
                className={`pointer-events-auto h-6 w-6 rounded-full border flex items-center justify-center transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0E63E5] ${arrowSurfaceClass}`}
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {trailing && <div className="shrink-0">{trailing}</div>}
    </div>
  );
};
