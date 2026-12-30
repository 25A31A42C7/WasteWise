import { useState } from 'react';
import {
  Truck,
  CheckCircle2,
  XCircle,
  MapPin,
  Clock,
  Scale,
  PackageCheck,
} from 'lucide-react';
import type { PickupRequest, PickupStatus } from '../types';
import StatCard from '../components/StatCard';
import StatusIndicator from '../components/StatusIndicator';
import { useApp } from '../context/AppContext';

export default function CollectorDashboard() {
  const { currentUser, pickups, updatePickupStatus } = useApp();
  const [tab, setTab] = useState<'incoming' | 'active' | 'completed'>('incoming');

  const incoming = pickups.filter((p) => p.status === 'Request Submitted');
  const active = pickups.filter(
    (p) =>
      p.collectorId === currentUser?.id &&
      ['Collector Assigned', 'Pickup Scheduled', 'Waste Collected'].includes(p.status)
  );
  const completed = pickups.filter(
    (p) => p.collectorId === currentUser?.id && p.status === 'Recycling Completed'
  );

  const totalCollectedKg = pickups
    .filter(
      (p) =>
        p.collectorId === currentUser?.id &&
        (p.status === 'Waste Collected' || p.status === 'Recycling Completed')
    )
    .reduce((sum, p) => sum + p.quantityKg, 0);

  const handleAccept = (pickup: PickupRequest) => {
    if (!currentUser) return;
    updatePickupStatus(pickup.id, 'Collector Assigned', {
      id: currentUser.id,
      name: currentUser.name,
      phone: currentUser.phone,
    });
  };

  const handleReject = (pickup: PickupRequest) => {
    updatePickupStatus(pickup.id, 'Rejected');
  };

  const getNextStatus = (status: PickupStatus): PickupStatus | null => {
    if (status === 'Collector Assigned') return 'Pickup Scheduled';
    if (status === 'Pickup Scheduled') return 'Waste Collected';
    if (status === 'Waste Collected') return 'Recycling Completed';
    return null;
  };

  const displayed =
    tab === 'incoming' ? incoming : tab === 'active' ? active : completed;

  return (
    <div className="space-y-6">
      <div className="ww-glass-strong rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#15803D]">Collector Dispatch</p>
          <h2 className="text-2xl font-bold text-[#14532D] mt-0.5">
            {currentUser?.name}
          </h2>
          <p className="text-sm text-[#6B7280] mt-1">
            {currentUser?.vehicle ? `${currentUser.vehicle} · ` : ''}
            Accept incoming pickup requests and advance collections step by step.
          </p>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Incoming Requests"
          value={incoming.length}
          subtitle="Open for assignment"
          icon={Clock}
        />
        <StatCard
          title="My Active Pickups"
          value={active.length}
          subtitle="Assigned to you"
          icon={Truck}
        />
        <StatCard
          title="Completed Collections"
          value={completed.length}
          subtitle="Delivered to center"
          icon={CheckCircle2}
        />
        <StatCard
          title="Total Collected Waste"
          value={`${totalCollectedKg.toFixed(1)} kg`}
          subtitle="Verified volume"
          icon={Scale}
        />
      </div>

      {/* Queue Tabs */}
      <div className="inline-flex flex-wrap gap-1 p-1.5 ww-glass-strong rounded-2xl">
        {(
          [
            { id: 'incoming', label: `Incoming (${incoming.length})` },
            { id: 'active', label: `Active (${active.length})` },
            { id: 'completed', label: `Completed (${completed.length})` },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              tab === item.id
                ? 'bg-[#15803D] text-white'
                : 'text-[#6B7280] hover:bg-[#F1F8F1] hover:text-[#1F2937]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Request Cards */}
      <div className="grid md:grid-cols-2 gap-5">
        {displayed.map((pickup) => {
          const nextStatus = getNextStatus(pickup.status);

          return (
            <div
              key={pickup.id}
              className="ww-glass-strong rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#15803D]">
                    {pickup.requestId}
                  </span>
                  <StatusIndicator status={pickup.status} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#1F2937]">
                    {pickup.category} · {pickup.quantityKg.toFixed(1)} kg
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    Household:{' '}
                    <span className="font-semibold text-[#1F2937]">{pickup.userName}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E5E7EB] space-y-1.5 text-xs text-[#6B7280]">
                  <p className="text-[#1F2937] font-medium flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{pickup.address}</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Clock className="w-4 h-4 text-[#15803D] shrink-0" />
                    <span>
                      {pickup.preferredDate} · {pickup.preferredTime}
                    </span>
                  </p>
                  {pickup.instructions && (
                    <p className="pt-1 text-[#6B7280]">
                      <span className="font-semibold text-[#1F2937]">Note:</span>{' '}
                      {pickup.instructions}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E5E7EB] flex flex-wrap gap-2">
                {pickup.status === 'Request Submitted' && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleAccept(pickup)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Accept Request</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReject(pickup)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white hover:bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                  </>
                )}

                {nextStatus && (
                  <button
                    type="button"
                    onClick={() => updatePickupStatus(pickup.id, nextStatus)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <PackageCheck className="w-4 h-4" />
                    <span>Mark as {nextStatus}</span>
                  </button>
                )}

                {pickup.status === 'Recycling Completed' && (
                  <p className="w-full text-center py-2 text-xs font-semibold text-[#15803D] bg-[#F1F8F1] rounded-lg">
                    Verified & delivered to recycling center
                  </p>
                )}
              </div>
            </div>
          );
        })}

        {displayed.length === 0 && (
          <div className="md:col-span-2 ww-glass-strong rounded-2xl p-12 text-center text-sm text-[#4B5563]">
            No pickup requests in this queue right now.
          </div>
        )}
      </div>
    </div>
  );
}
