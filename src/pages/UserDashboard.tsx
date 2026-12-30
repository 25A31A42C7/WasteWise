import {
  Package,
  CheckCircle2,
  Clock,
  Recycle,
  Leaf,
  PlusCircle,
  ArrowRight,
  Truck,
  MapPin,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import StatusIndicator from '../components/StatusIndicator';
import { useApp } from '../context/AppContext';

export default function UserDashboard() {
  const { currentUser, pickups, centers, setActivePage, calculateCO2 } = useApp();

  const myPickups = pickups.filter((p) => p.userId === currentUser?.id);
  const completed = myPickups.filter((p) => p.status === 'Recycling Completed');
  const pending = myPickups.filter(
    (p) => p.status !== 'Recycling Completed' && p.status !== 'Rejected'
  );
  const totalRecycledKg = completed.reduce((sum, p) => sum + p.quantityKg, 0);
  const co2Avoided = calculateCO2(myPickups);

  return (
    <div className="space-y-6">
      {/* Welcome Row */}
      <div className="ww-glass-strong rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#15803D]">Household Overview</p>
          <h2 className="text-2xl font-bold text-[#14532D] mt-1">
            Welcome back, {currentUser?.name}
          </h2>
          <p className="text-sm text-[#6B7280] mt-1">
            Manage upcoming recyclable collections and monitor your verified impact.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setActivePage('request-pickup')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Request Pickup</span>
          </button>
          <button
            type="button"
            onClick={() => setActivePage('pickup-tracking')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F1F8F1] hover:bg-[#DCFCE7] text-[#15803D] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Truck className="w-4 h-4" />
            <span>Track Pickups</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <StatCard
          title="Total Requests"
          value={myPickups.length}
          subtitle="All submitted"
          icon={Package}
        />
        <StatCard
          title="Completed Pickups"
          value={completed.length}
          subtitle="Recycled & verified"
          icon={CheckCircle2}
        />
        <StatCard
          title="Pending Pickups"
          value={pending.length}
          subtitle="Awaiting completion"
          icon={Clock}
        />
        <StatCard
          title="Waste Recycled"
          value={`${totalRecycledKg.toFixed(1)} kg`}
          subtitle="Completed weight"
          icon={Recycle}
        />
        <StatCard
          title="CO₂ Avoided"
          value={`${co2Avoided.toFixed(1)} kg`}
          subtitle="Estimated savings"
          icon={Leaf}
        />
      </div>

      {/* Recent Activity + Quick Side Panel */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 ww-glass-strong rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#15803D]/12 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-[#14532D]">Recent Pickup Activity</h3>
              <p className="text-xs text-[#6B7280] mt-0.5">
                Latest scheduled and completed requests
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('recycling-history')}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#15803D] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>View History</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F1F8F1] text-xs font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                  <th className="py-3 px-6">Request ID</th>
                  <th className="py-3 px-6">Category</th>
                  <th className="py-3 px-6 text-right">Weight</th>
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] text-sm">
                {myPickups.slice(0, 5).map((pickup) => (
                  <tr
                    key={pickup.id}
                    className="bg-white hover:bg-[#F1F8F1]/40 transition-colors"
                  >
                    <td className="py-3 px-6 font-mono text-xs font-semibold text-[#1F2937]">
                      {pickup.requestId}
                    </td>
                    <td className="py-3 px-6 font-medium text-[#1F2937]">
                      {pickup.category}
                    </td>
                    <td className="py-3 px-6 text-right tabular-nums text-[#1F2937]">
                      {pickup.quantityKg.toFixed(1)} kg
                    </td>
                    <td className="py-3 px-6 tabular-nums text-[#6B7280]">
                      {pickup.preferredDate}
                    </td>
                    <td className="py-3 px-6">
                      <StatusIndicator status={pickup.status} />
                    </td>
                  </tr>
                ))}
                {myPickups.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-12 px-6 text-center">
                      <p className="text-sm text-[#6B7280] mb-3">
                        No pickup requests yet.
                      </p>
                      <button
                        type="button"
                        onClick={() => setActivePage('request-pickup')}
                        className="px-4 py-2 rounded-lg bg-[#15803D] text-white text-sm font-semibold cursor-pointer"
                      >
                        Schedule First Pickup
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Nearest Recycling Center Panel */}
        <div className="lg:col-span-4 ww-glass-strong rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#14532D]">Nearby Drop-Off Centers</h3>
            <button
              type="button"
              onClick={() => setActivePage('recycling-centers')}
              className="text-xs font-semibold text-[#15803D] hover:underline cursor-pointer"
            >
              See All
            </button>
          </div>
          <div className="divide-y divide-[#E5E7EB]">
            {centers.slice(0, 3).map((center) => (
              <div key={center.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-[#1F2937] leading-snug">
                    {center.name}
                  </p>
                  <span className="text-xs font-medium text-[#15803D] whitespace-nowrap shrink-0 tabular-nums">
                    {center.distance}
                  </span>
                </div>
                <p className="text-xs text-[#6B7280] mt-1 flex items-start gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" />
                  <span>{center.address}</span>
                </p>
                <p className="text-xs text-[#6B7280] mt-1.5">
                  {center.categories.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
