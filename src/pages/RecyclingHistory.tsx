import { useState } from 'react';
import {
  Search,
  Recycle,
  Eye,
  X,
  Calendar,
  MapPin,
  Truck,
  Download,
} from 'lucide-react';
import type { PickupRequest } from '../types';
import StatusIndicator from '../components/StatusIndicator';
import { useApp } from '../context/AppContext';
import { PICKUP_STAGES, WASTE_CATEGORIES } from '../data/seedData';

export default function RecyclingHistory() {
  const { currentUser, pickups, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState<PickupRequest | null>(null);

  const scoped =
    currentUser?.role === 'household'
      ? pickups.filter((p) => p.userId === currentUser.id)
      : pickups;

  const filtered = scoped.filter((p) => {
    const q = search.toLowerCase();
    const matchSearch =
      p.requestId.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.address.toLowerCase().includes(q);
    const matchCat = category === 'All' || p.category === category;
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  const completedKg = filtered
    .filter((p) => p.status === 'Recycling Completed')
    .reduce((sum, p) => sum + p.quantityKg, 0);

  const handleExportCsv = () => {
    const headers = ['Request ID', 'Date', 'Category', 'Quantity (kg)', 'Status', 'Collector', 'Address'];
    const rows = filtered.map((p) => [
      p.requestId,
      p.preferredDate,
      p.category,
      p.quantityKg.toString(),
      p.status,
      p.collectorName || 'Unassigned',
      `"${p.address.replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wastewise-recycling-history.csv';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Recycling history exported as CSV.');
  };

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="ww-glass-strong rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#14532D]">Recycling History</h2>
          <p className="text-sm text-[#6B7280] mt-0.5">
            Review past collections, filter by material or status, and export records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#F1F8F1] border border-[#E5E7EB]">
            <Recycle className="w-5 h-5 text-[#15803D]" />
            <div>
              <p className="text-xs text-[#6B7280]">Total Recycled</p>
              <p className="text-lg font-bold text-[#15803D] tabular-nums leading-tight">
                {completedKg.toFixed(1)} kg
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F1F8F1] text-sm font-semibold text-[#1F2937] transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#15803D]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="ww-glass-strong rounded-2xl p-4 grid sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search ID, category, or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter by waste category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
        >
          <option value="All">All Waste Categories</option>
          {WASTE_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
        >
          <option value="All">All Statuses</option>
          {[...PICKUP_STAGES, 'Rejected'].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Data Table */}
      <div className="ww-glass-strong rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F1F8F1] text-xs font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                <th className="py-3 px-6">Request ID</th>
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6">Category</th>
                <th className="py-3 px-6 text-right">Quantity</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className="bg-white hover:bg-[#F1F8F1]/40 transition-colors"
                >
                  <td className="py-3 px-6 font-mono text-xs font-semibold text-[#1F2937]">
                    {item.requestId}
                  </td>
                  <td className="py-3 px-6 tabular-nums text-[#6B7280]">
                    {item.preferredDate}
                  </td>
                  <td className="py-3 px-6 font-medium text-[#1F2937]">{item.category}</td>
                  <td className="py-3 px-6 text-right tabular-nums font-semibold text-[#15803D]">
                    {item.quantityKg.toFixed(1)} kg
                  </td>
                  <td className="py-3 px-6">
                    <StatusIndicator status={item.status} />
                  </td>
                  <td className="py-3 px-6 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F1F8F1] hover:bg-[#DCFCE7] text-[#15803D] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 px-6 text-center text-sm text-[#6B7280]">
                    No recycling history records match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F2937]/25 backdrop-blur-[1px]"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white border border-[#E5E7EB] rounded-2xl max-w-md w-full p-6 shadow-xl ww-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <div>
                <p className="text-xs font-semibold text-[#15803D]">Pickup Receipt</p>
                <h3 className="text-lg font-bold font-mono text-[#1F2937]">
                  {selected.requestId}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg text-[#6B7280] hover:bg-[#F1F8F1] cursor-pointer"
                aria-label="Close receipt modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Waste Category</span>
                <span className="font-semibold text-[#1F2937]">{selected.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Quantity</span>
                <span className="font-semibold text-[#15803D] tabular-nums">
                  {selected.quantityKg.toFixed(1)} kg
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#6B7280]">Status</span>
                <StatusIndicator status={selected.status} />
              </div>
              <div className="pt-3 border-t border-[#E5E7EB] space-y-2 text-xs text-[#6B7280]">
                <p className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                  <span className="tabular-nums">
                    {selected.preferredDate} · {selected.preferredTime}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" />
                  <span>{selected.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                  <span>Collector: {selected.collectorName || 'Unassigned'}</span>
                </p>
              </div>
              {selected.instructions && (
                <div className="p-3 rounded-lg bg-[#F1F8F1] text-xs text-[#1F2937]">
                  <span className="font-semibold">Instructions:</span> {selected.instructions}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelected(null)}
              className="w-full py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
