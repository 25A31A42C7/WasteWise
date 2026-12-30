import { useState } from 'react';
import {
  Users,
  Truck,
  Package,
  Building2,
  Plus,
  Trash2,
  X,
  Recycle,
} from 'lucide-react';
import type { PickupStatus, WasteCategory } from '../types';
import StatCard from '../components/StatCard';
import StatusIndicator from '../components/StatusIndicator';
import { useApp } from '../context/AppContext';
import { PICKUP_STAGES, WASTE_CATEGORIES } from '../data/seedData';

export default function AdminDashboard() {
  const {
    users,
    pickups,
    centers,
    toggleUserActive,
    updatePickupStatus,
    addRecyclingCenter,
    deleteRecyclingCenter,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'users' | 'pickups' | 'centers'>('users');
  const [showCenterModal, setShowCenterModal] = useState(false);
  const [centerForm, setCenterForm] = useState<{
    name: string;
    address: string;
    phone: string;
    email: string;
    hours: string;
    categories: WasteCategory[];
  }>({
    name: '',
    address: '',
    phone: '',
    email: '',
    hours: '8:00 AM – 6:00 PM',
    categories: ['Plastic', 'Paper'],
  });

  const households = users.filter((u) => u.role === 'household');
  const collectors = users.filter((u) => u.role === 'collector');
  const totalVolumeKg = pickups
    .filter((p) => p.status !== 'Rejected')
    .reduce((sum, p) => sum + p.quantityKg, 0);

  const toggleCategory = (cat: WasteCategory) => {
    setCenterForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat],
    }));
  };

  const handleAddCenter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!centerForm.name.trim() || !centerForm.address.trim()) return;
    addRecyclingCenter({
      ...centerForm,
      categories:
        centerForm.categories.length > 0 ? centerForm.categories : ['Plastic'],
    });
    setCenterForm({
      name: '',
      address: '',
      phone: '',
      email: '',
      hours: '8:00 AM – 6:00 PM',
      categories: ['Plastic', 'Paper'],
    });
    setShowCenterModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Registered Users"
          value={households.length}
          subtitle={`${users.length} total accounts`}
          icon={Users}
        />
        <StatCard
          title="Total Collectors"
          value={collectors.length}
          subtitle="Active collection fleet"
          icon={Truck}
        />
        <StatCard
          title="Total Pickup Requests"
          value={pickups.length}
          subtitle={`${totalVolumeKg.toFixed(1)} kg volume`}
          icon={Package}
        />
        <StatCard
          title="Recycling Centers"
          value={centers.length}
          subtitle="Verified partner hubs"
          icon={Building2}
        />
      </div>

      {/* Tabs Toolbar */}
      <div className="ww-glass-strong rounded-2xl p-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1">
          {(
            [
              { id: 'users', label: 'Users & Collectors' },
              { id: 'pickups', label: 'Pickup Requests' },
              { id: 'centers', label: 'Recycling Centers' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#15803D] text-white'
                  : 'text-[#6B7280] hover:bg-[#F1F8F1] hover:text-[#1F2937]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'centers' && (
          <button
            type="button"
            onClick={() => setShowCenterModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Center</span>
          </button>
        )}
      </div>

      {/* Users & Collectors Management */}
      {activeTab === 'users' && (
        <div className="ww-glass-strong rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F1F8F1] text-xs font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                  <th className="py-3 px-6">Name</th>
                  <th className="py-3 px-6">Email</th>
                  <th className="py-3 px-6">Role</th>
                  <th className="py-3 px-6">Account Status</th>
                  <th className="py-3 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] text-sm">
                {users.map((u) => (
                  <tr key={u.id} className="bg-white hover:bg-[#F1F8F1]/40">
                    <td className="py-3 px-6 font-semibold text-[#1F2937]">{u.name}</td>
                    <td className="py-3 px-6 text-[#6B7280]">{u.email}</td>
                    <td className="py-3 px-6 capitalize font-medium text-[#15803D]">
                      {u.role}
                    </td>
                    <td className="py-3 px-6">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                          u.active
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : 'bg-[#FEF2F2] text-[#B91C1C]'
                        }`}
                      >
                        {u.active ? 'Active' : 'Suspended'}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => toggleUserActive(u.id)}
                        className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F1F8F1] text-xs font-semibold text-[#1F2937] cursor-pointer"
                      >
                        {u.active ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Monitor Pickup Requests */}
      {activeTab === 'pickups' && (
        <div className="ww-glass-strong rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F1F8F1] text-xs font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                  <th className="py-3 px-6">Request ID</th>
                  <th className="py-3 px-6">Household</th>
                  <th className="py-3 px-6">Material</th>
                  <th className="py-3 px-6">Collector</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] text-sm">
                {pickups.map((p) => (
                  <tr key={p.id} className="bg-white hover:bg-[#F1F8F1]/40">
                    <td className="py-3 px-6 font-mono text-xs font-semibold text-[#1F2937]">
                      {p.requestId}
                    </td>
                    <td className="py-3 px-6 text-[#1F2937]">{p.userName}</td>
                    <td className="py-3 px-6 text-[#6B7280] tabular-nums">
                      {p.category} · {p.quantityKg.toFixed(1)} kg
                    </td>
                    <td className="py-3 px-6 text-[#6B7280]">
                      {p.collectorName || 'Unassigned'}
                    </td>
                    <td className="py-3 px-6">
                      <StatusIndicator status={p.status} />
                    </td>
                    <td className="py-3 px-6 text-right">
                      <select
                        aria-label={`Change status for ${p.requestId}`}
                        value={p.status}
                        onChange={(e) =>
                          updatePickupStatus(p.id, e.target.value as PickupStatus)
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] text-xs focus:border-[#15803D] focus:outline-none"
                      >
                        {[...PICKUP_STAGES, 'Rejected'].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Manage Recycling Centers */}
      {activeTab === 'centers' && (
        <div className="grid md:grid-cols-2 gap-4">
          {centers.map((c) => (
            <div
              key={c.id}
              className="ww-glass-strong rounded-2xl p-5 flex items-start justify-between gap-4"
            >
              <div className="min-w-0">
                <h4 className="font-bold text-[#1F2937] flex items-center gap-2">
                  <Recycle className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span className="truncate">{c.name}</span>
                </h4>
                <p className="text-xs text-[#6B7280] mt-1">{c.address}</p>
                <p className="text-xs text-[#6B7280] mt-1">
                  {c.phone} · {c.hours}
                </p>
                <p className="text-xs font-medium text-[#15803D] mt-2.5">
                  {c.categories.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => deleteRecyclingCenter(c.id)}
                className="p-2 rounded-lg text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors shrink-0 cursor-pointer"
                aria-label={`Remove ${c.name}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add Recycling Center Modal */}
      {showCenterModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F2937]/25 backdrop-blur-[1px]"
          onClick={() => setShowCenterModal(false)}
        >
          <div
            className="bg-white border border-[#E5E7EB] rounded-2xl max-w-lg w-full p-6 shadow-xl ww-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <h3 className="text-lg font-bold text-[#1F2937]">Add Recycling Center</h3>
              <button
                type="button"
                onClick={() => setShowCenterModal(false)}
                className="p-1.5 rounded-lg text-[#6B7280] hover:bg-[#F1F8F1] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCenter} className="space-y-4 pt-4">
              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Center Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="GreenLoop Material Hub"
                  value={centerForm.name}
                  onChange={(e) => setCenterForm({ ...centerForm, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="Street, area, city"
                  value={centerForm.address}
                  onChange={(e) =>
                    setCenterForm({ ...centerForm, address: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="+91 80 4000 1234"
                    value={centerForm.phone}
                    onChange={(e) =>
                      setCenterForm({ ...centerForm, phone: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="contact@hub.in"
                    value={centerForm.email}
                    onChange={(e) =>
                      setCenterForm({ ...centerForm, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                  Accepted Waste Categories
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {WASTE_CATEGORIES.map((cat) => {
                    const selected = centerForm.categories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#F1F8F1] text-[#15803D] hover:bg-[#DCFCE7]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCenterModal(false)}
                  className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-sm font-semibold text-[#6B7280] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
                >
                  Save Center
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
