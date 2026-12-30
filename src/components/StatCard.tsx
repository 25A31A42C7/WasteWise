import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  meta?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  meta,
}: StatCardProps) {
  return (
    <div className="ww-glass-strong rounded-2xl p-5 flex flex-col justify-between gap-3 transition-transform duration-150 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#4B5563] leading-snug">{title}</p>
          <p className="text-2xl sm:text-3xl font-bold text-[#14532D] mt-1.5 tabular-nums tracking-tight">
            {value}
          </p>
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-[#DCFCE7]/90 text-[#15803D] flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {(subtitle || meta) && (
        <div className="pt-2.5 border-t border-[#15803D]/12 flex items-center justify-between gap-2 text-xs">
          {subtitle && <span className="text-[#4B5563]">{subtitle}</span>}
          {meta && <span className="font-semibold text-[#15803D] whitespace-nowrap">{meta}</span>}
        </div>
      )}
    </div>
  );
}
