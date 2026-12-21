import React, { useState } from 'react';
import gunyoCholiAvatar from '../assets/images/hamroai_gunyo_choli_avatar_1796357237800.jpg';

export type HamroAvatarSize = 'xs' | 'sm' | 'md' | 'lg';

interface HamroAIAvatarProps {
  size?: HamroAvatarSize;
  className?: string;
  alt?: string;
}

const SIZE_CLASSES: Record<HamroAvatarSize, string> = {
  xs: 'h-5 w-5',
  sm: 'h-7 w-7',
  md: 'h-9 w-9',
  lg: 'h-11 w-11',
};

export const HamroAIAvatar: React.FC<HamroAIAvatarProps> = ({
  size = 'md',
  className = '',
  alt = 'HamroAI — Nepali assistant wearing traditional Gunyo Choli',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        className={`${SIZE_CLASSES[size]} inline-flex items-center justify-center rounded-full bg-gradient-to-tr from-rose-600 to-amber-500 text-white font-bold text-[10px] ring-1 ring-amber-300/70 shrink-0 ${className}`}
        aria-hidden="true"
      >
        हा
      </span>
    );
  }

  return (
    <img
      src={gunyoCholiAvatar}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${SIZE_CLASSES[size]} rounded-full object-cover object-top ring-1 ring-amber-400/75 bg-stone-200 dark:bg-slate-800 shrink-0 ${className}`}
    />
  );
};
