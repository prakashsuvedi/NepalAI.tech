import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface CustomCursorProps {
  theme?: 'light' | 'dark';
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ theme = 'dark' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for natural trailing effect
  const springConfig = { damping: 26, stiffness: 360, mass: 0.35 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isPointerFine = window.matchMedia('(pointer: fine)').matches;
    if (!isPointerFine) return;

    let lastTarget: EventTarget | null = null;
    let visibleFlag = false;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleFlag) {
        visibleFlag = true;
        setIsVisible(true);
      }

      if (e.target === lastTarget) return;
      lastTarget = e.target;

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest?.(
        'button, a, input, select, textarea, [role="button"], [role="tab"], .cursor-interactive, [data-cursor]'
      );

      if (interactiveEl) {
        setIsHovered(true);
        setHoverLabel(interactiveEl.getAttribute('data-cursor') || null);
      } else {
        setIsHovered(false);
        setHoverLabel(null);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseEnter = () => {
      visibleFlag = true;
      setIsVisible(true);
    };
    const handleMouseLeave = () => {
      visibleFlag = false;
      lastTarget = null;
      setIsVisible(false);
      setIsHovered(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.body.addEventListener('mouseenter', handleMouseEnter);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden md:block">
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isClicked ? 0.85 : isHovered ? 1.55 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className={`absolute rounded-full pointer-events-none transition-colors duration-200 flex items-center justify-center ${
          isHovered
            ? 'w-10 h-10 border border-cyan-400/90 bg-cyan-500/15 shadow-[0_0_16px_rgba(6,182,212,0.35)]'
            : theme === 'dark'
            ? 'w-7 h-7 border border-cyan-500/30 bg-cyan-500/[0.05]'
            : 'w-7 h-7 border border-slate-700/30 bg-slate-900/[0.04]'
        }`}
      >
        {hoverLabel && (
          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-cyan-300 select-none">
            {hoverLabel}
          </span>
        )}
      </motion.div>

      {/* Center Precise Dot (Tracks raw coordinates without lag) */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isClicked ? 0.6 : isHovered ? 0 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.1 }}
        className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400 pointer-events-none shadow-[0_0_8px_#22d3ee]"
      />
    </div>
  );
};
