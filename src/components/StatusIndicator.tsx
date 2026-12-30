import {
  CheckCircle2,
  Clock,
  Truck,
  CalendarCheck,
  PackageCheck,
  XCircle,
} from 'lucide-react';
import type { PickupStatus } from '../types';

const STATUS_META: Record<
  PickupStatus,
  { color: string; bg: string; Icon: typeof Clock }
> = {
  'Request Submitted': {
    color: 'text-[#15803D]',
    bg: 'bg-[#F1F8F1]',
    Icon: Clock,
  },
  'Collector Assigned': {
    color: 'text-[#0F766E]',
    bg: 'bg-[#F0FDFA]',
    Icon: Truck,
  },
  'Pickup Scheduled': {
    color: 'text-[#B45309]',
    bg: 'bg-[#FFFBEB]',
    Icon: CalendarCheck,
  },
  'Waste Collected': {
    color: 'text-[#047857]',
    bg: 'bg-[#ECFDF5]',
    Icon: PackageCheck,
  },
  'Recycling Completed': {
    color: 'text-[#15803D]',
    bg: 'bg-[#DCFCE7]',
    Icon: CheckCircle2,
  },
  Rejected: {
    color: 'text-[#B91C1C]',
    bg: 'bg-[#FEF2F2]',
    Icon: XCircle,
  },
};

export default function StatusIndicator({ status }: { status: PickupStatus }) {
  const meta = STATUS_META[status] || STATUS_META['Request Submitted'];
  const Icon = meta.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ${meta.bg} ${meta.color}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{status}</span>
    </span>
  );
}
