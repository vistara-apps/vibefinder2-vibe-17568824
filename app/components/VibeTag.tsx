'use client';

interface VibeTagProps {
  tag: string;
  variant?: 'default' | 'large' | 'small';
  onClick?: () => void;
}

export function VibeTag({
  tag,
  variant = 'default',
  onClick,
}: VibeTagProps) {
  // Define tag colors based on tag name
  const getTagColor = (tag: string) => {
    const tagColors: Record<string, string> = {
      'Trendy': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      'Cozy': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      'Hip': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Romantic': 'bg-red-500/20 text-red-400 border-red-500/30',
      'Exclusive': 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
      'Nightlife': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Coffee': 'bg-brown-500/20 text-amber-400 border-amber-500/30',
      'Italian': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Jazz': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Rooftop': 'bg-sky-500/20 text-sky-400 border-sky-500/30',
      'Garden': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      'Organic': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Speakeasy': 'bg-violet-500/20 text-violet-400 border-violet-500/30',
      'Live Music': 'bg-fuchsia-500/20 text-fuchsia-400 border-fuchsia-500/30',
      'Work-friendly': 'bg-slate-500/20 text-slate-400 border-slate-500/30',
      'Content Creation': 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    };
    
    return tagColors[tag] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };
  
  // Get size classes based on variant
  const getSizeClasses = () => {
    switch (variant) {
      case 'large':
        return 'px-4 py-2 text-sm';
      case 'small':
        return 'px-2 py-0.5 text-xs';
      default:
        return 'px-3 py-1 text-xs';
    }
  };
  
  return (
    <span
      className={`${getTagColor(tag)} ${getSizeClasses()} rounded-full border font-medium inline-block ${
        onClick ? 'cursor-pointer hover:opacity-80' : ''
      }`}
      onClick={onClick}
    >
      {tag}
    </span>
  );
}

