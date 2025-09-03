'use client';

interface VibeTagProps {
  tag: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function VibeTag({ tag, isActive = false, onClick }: VibeTagProps) {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
        isActive
          ? 'bg-accent text-white'
          : 'bg-white/10 text-white/70 hover:bg-white/20'
      }`}
      onClick={onClick}
    >
      {tag}
    </span>
  );
}
