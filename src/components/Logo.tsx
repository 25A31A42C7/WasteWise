import { Recycle } from 'lucide-react';

interface LogoProps {
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ onClick, size = 'md' }: LogoProps) {
  const boxSize = size === 'lg' ? 'w-10 h-10' : size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const iconSize = size === 'lg' ? 'w-5 h-5' : 'w-[18px] h-[18px]';
  const textSize = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#15803D] rounded-lg"
    >
      <span
        className={`${boxSize} rounded-lg bg-[#15803D] text-white flex items-center justify-center shrink-0`}
      >
        <Recycle className={iconSize} strokeWidth={2.2} />
      </span>
      <span className={`${textSize} font-bold tracking-tight text-[#1F2937] font-display`}>
        Waste<span className="text-[#15803D]">Wise</span>
      </span>
    </button>
  );
}
