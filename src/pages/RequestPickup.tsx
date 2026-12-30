import { useState } from 'react';
import {
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Scale,
  FileText,
  Loader2,
  Recycle,
  ArrowRight,
} from 'lucide-react';
import type { PickupRequest, WasteCategory } from '../types';
import { useApp } from '../context/AppContext';
import { CATEGORY_NOTES, TIME_SLOTS, WASTE_CATEGORIES } from '../data/seedData';

export default function RequestPickup() {
  const { currentUser, createPickupRequest, setActivePage } = useApp();
  const [loading, setLoading] = useState(false);
  const [createdRequest, setCreatedRequest] = useState<PickupRequest | null>(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState<{
    category: WasteCategory;
    quantityKg: string;
    address: string;
    preferredDate: string;
    preferredTime: string;
    instructions: string;
  }>({
    category: 'Plastic',
    quantityKg: '5',
    address: currentUser?.address || '',
    preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    preferredTime: TIME_SLOTS[1],
    instructions: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.address.trim()) {
      setError('Please enter a valid pickup address.');
      return;
    }
    const qty = Number(form.quantityKg);
    if (!Number.isFinite(qty) || qty <= 0) {
      setError('Estimated waste quantity must be greater than 0 kg.');
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      const created = createPickupRequest(form);
      if (created) {
        setCreatedRequest(created);
        setForm((prev) => ({ ...prev, quantityKg: '5', instructions: '' }));
      }
      setLoading(false);
    }, 350);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {createdRequest && (
        <div
          role="status"
          className="ww-glass-strong border-[#22C55E] rounded-2xl p-6 ww-fade-in"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F1F8F1] text-[#15803D] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1F2937]">
                  Pickup Request Submitted
                </h3>
                <p className="text-sm text-[#6B7280] mt-0.5">
                  Request ID:{' '}
                  <span className="font-mono font-bold text-[#15803D]">
                    {createdRequest.requestId}
                  </span>
                </p>
                <p className="text-xs text-[#6B7280] mt-1">
                  {createdRequest.category} · {createdRequest.quantityKg} kg ·{' '}
                  {createdRequest.preferredDate} ({createdRequest.preferredTime})
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('pickup-tracking')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Track Request</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="ww-glass-strong rounded-2xl p-6 sm:p-8">
        <div className="mb-6 pb-5 border-b border-[#15803D]/12">
          <h2 className="text-xl font-bold text-[#14532D]">Request Waste Pickup</h2>
          <p className="text-sm text-[#6B7280] mt-1">
            Specify your recyclable waste stream, approximate weight, and preferred collection
            slot.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-[#1F2937] mb-2.5">
              Waste Category
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {WASTE_CATEGORIES.map((category) => {
                const selected = form.category === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setForm({ ...form, category })}
                    className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#F1F8F1] border-[#15803D]'
                        : 'bg-white border-[#E5E7EB] hover:bg-[#F1F8F1]/40'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2937]">
                      <Recycle
                        className={`w-4 h-4 shrink-0 ${
                          selected ? 'text-[#15803D]' : 'text-[#6B7280]'
                        }`}
                      />
                      <span className={selected ? 'text-[#15803D]' : 'text-[#1F2937]'}>
                        {category}
                      </span>
                    </div>
                    <p className="text-xs text-[#6B7280] mt-1 leading-snug">
                      {CATEGORY_NOTES[category]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="pickup-qty"
                className="block text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                Estimated Waste Quantity (kg)
              </label>
              <div className="relative">
                <Scale className="w-4 h-4 text-[#6B7280] absolute left-3 top-3" />
                <input
                  id="pickup-qty"
                  type="number"
                  step="0.5"
                  min="0.5"
                  required
                  value={form.quantityKg}
                  onChange={(e) => setForm({ ...form, quantityKg: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E5E7EB] text-sm tabular-nums focus:border-[#15803D] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="pickup-date"
                className="block text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                Preferred Pickup Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-[#6B7280] absolute left-3 top-3" />
                <input
                  id="pickup-date"
                  type="date"
                  required
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="pickup-time"
                className="block text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                Preferred Time
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-[#6B7280] absolute left-3 top-3" />
                <select
                  id="pickup-time"
                  value={form.preferredTime}
                  onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="pickup-address"
                className="block text-sm font-semibold text-[#1F2937] mb-1.5"
              >
                Pickup Address
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#6B7280] absolute left-3 top-3" />
                <input
                  id="pickup-address"
                  type="text"
                  required
                  placeholder="House number, street, locality"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="pickup-notes"
              className="block text-sm font-semibold text-[#1F2937] mb-1.5"
            >
              Additional Instructions
            </label>
            <div className="relative">
              <FileText className="w-4 h-4 text-[#6B7280] absolute left-3 top-3" />
              <textarea
                id="pickup-notes"
                rows={3}
                placeholder="Sorted bags near gate, call on arrival, floor number..."
                value={form.instructions}
                onChange={(e) => setForm({ ...form, instructions: e.target.value })}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#E5E7EB]">
            <button
              type="button"
              onClick={() => setActivePage('user-dashboard')}
              className="px-4 py-2.5 rounded-lg border border-[#E5E7EB] text-sm font-semibold text-[#6B7280] hover:bg-[#F1F8F1] hover:text-[#1F2937] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm flex items-center gap-2 transition-colors disabled:opacity-70 cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Submit Pickup Request</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
