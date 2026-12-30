import { useState } from 'react';
import {
  Check,
  Search,
  Truck,
  Phone,
  MapPin,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import StatusIndicator from '../components/StatusIndicator';
import { useApp } from '../context/AppContext';
import { PICKUP_STAGES } from '../data/seedData';
import type { PickupRequest } from '../types';

export default function PickupTracking() {
  const { currentUser, pickups, updatePickupStatus } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const scopedPickups =
    currentUser?.role === 'household'
      ? pickups.filter((p) => p.userId === currentUser.id)
      : pickups;

  const filtered = scopedPickups.filter(
    (p) =>
      p.requestId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.userName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdvanceStage = (pickup: PickupRequest) => {
    const idx = PICKUP_STAGES.indexOf(pickup.status as (typeof PICKUP_STAGES)[number]);
    if (idx >= 0 && idx < PICKUP_STAGES.length - 1) {
      const nextStage = PICKUP_STAGES[idx + 1];
      const collectorInfo =
        nextStage === 'Collector Assigned' && !pickup.collectorName
          ? { id: 'c-1', name: 'Rohan Verma', phone: '+91 99001 55667' }
          : null;
      updatePickupStatus(pickup.id, nextStage, collectorInfo);
    }
  };

  return (
    <div className="space-y-6">
      <div className="ww-glass-strong rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#14532D]">Pickup Tracking</h2>
          <p className="text-sm text-[#6B7280] mt-0.5">
            Track requests across all 5 fulfillment stages from submission to completion.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search ID, category, or name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((pickup) => {
          const currentIdx = PICKUP_STAGES.indexOf(
            pickup.status as (typeof PICKUP_STAGES)[number]
          );
          const isRejected = pickup.status === 'Rejected';

          return (
            <div
              key={pickup.id}
              className="ww-glass-strong rounded-2xl p-6 space-y-5"
            >
              {/* Top Row */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[#15803D]">
                    {pickup.requestId}
                  </span>
                  <span aria-hidden="true" className="text-[#E5E7EB]">·</span>
                  <span className="text-sm font-semibold text-[#1F2937]">
                    {pickup.category} ({pickup.quantityKg} kg)
                  </span>
                  <StatusIndicator status={pickup.status} />
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B7280]">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar className="w-3.5 h-3.5 text-[#15803D]" />
                    {pickup.preferredDate} · {pickup.preferredTime}
                  </span>
                  {!isRejected && currentIdx >= 0 && currentIdx < PICKUP_STAGES.length - 1 && (
                    <button
                      type="button"
                      onClick={() => handleAdvanceStage(pickup)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F1F8F1] hover:bg-[#DCFCE7] text-[#15803D] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Advance Stage</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* 5-Stage Progress Tracker */}
              {isRejected ? (
                <div className="p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]">
                  This request was declined by dispatch. Please submit a new pickup request or
                  update collection instructions.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 py-1">
                  {PICKUP_STAGES.map((stage, idx) => {
                    const done = idx <= currentIdx;
                    const active = idx === currentIdx;
                    return (
                      <div
                        key={stage}
                        className="relative flex sm:flex-col items-center gap-3 sm:gap-2"
                      >
                        {idx < PICKUP_STAGES.length - 1 && (
                          <div
                            className={`hidden sm:block absolute top-4 left-1/2 w-full h-[2px] ${
                              idx < currentIdx ? 'bg-[#22C55E]' : 'bg-[#E5E7EB]'
                            }`}
                          />
                        )}
                        <div
                          className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 shrink-0 transition-colors ${
                            done
                              ? 'bg-[#15803D] border-[#15803D] text-white'
                              : 'bg-white border-[#E5E7EB] text-[#6B7280]'
                          } ${active ? 'ring-4 ring-[#22C55E]/20' : ''}`}
                        >
                          {done ? <Check className="w-4 h-4" /> : idx + 1}
                        </div>
                        <p
                          className={`text-xs sm:text-center font-medium leading-tight ${
                            done ? 'text-[#15803D] font-semibold' : 'text-[#6B7280]'
                          }`}
                        >
                          {stage}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Bottom Meta Row (hairline divider, no nested bordered card clutter) */}
              <div className="pt-4 border-t border-[#E5E7EB] grid sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 text-[#15803D] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6B7280]">Assigned Collector</p>
                    {pickup.collectorName ? (
                      <p className="font-semibold text-[#1F2937] mt-0.5">
                        {pickup.collectorName}
                        {pickup.collectorPhone && (
                          <span className="font-normal text-[#6B7280] text-xs ml-2 inline-flex items-center gap-1 tabular-nums">
                            <Phone className="w-3 h-3" /> {pickup.collectorPhone}
                          </span>
                        )}
                      </p>
                    ) : (
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Awaiting collector assignment
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#15803D] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6B7280]">Pickup Address</p>
                    <p className="text-[#1F2937] font-medium mt-0.5">{pickup.address}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="ww-glass-strong rounded-2xl p-12 text-center text-sm text-[#4B5563]">
            No pickup requests matched your search.
          </div>
        )}
      </div>
    </div>
  );
}
