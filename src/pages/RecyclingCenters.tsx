import { useState } from 'react';
import {
  Search,
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  ArrowLeft,
} from 'lucide-react';
import type { RecyclingCenter, WasteCategory } from '../types';
import Logo from '../components/Logo';
import { useApp } from '../context/AppContext';
import { FOREST_AERIAL_BG, WASTE_CATEGORIES } from '../data/seedData';

export default function RecyclingCenters({ isPublic = false }: { isPublic?: boolean }) {
  const { centers, currentUser, setActivePage } = useApp();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | WasteCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(centers[0]?.id || '');

  const filtered = centers.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch =
      c.name.toLowerCase().includes(q) || c.address.toLowerCase().includes(q);
    const matchesCat =
      categoryFilter === 'All' || c.categories.includes(categoryFilter);
    return matchesSearch && matchesCat;
  });

  const activeCenter: RecyclingCenter | undefined =
    filtered.find((c) => c.id === selectedId) || filtered[0] || centers[0];

  const getMapEmbedUrl = (center: RecyclingCenter) => {
    const { lat, lng } = center;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.025}%2C${
      lat - 0.02
    }%2C${lng + 0.025}%2C${lat + 0.02}&layer=mapnik&marker=${lat}%2C${lng}`;
  };

  const getDirectionsUrl = (center: RecyclingCenter) =>
    `https://www.google.com/maps/dir/?api=1&destination=${center.lat},${center.lng}`;

  const body = (
    <div className="space-y-6">
      {/* Search & Interactive Category Filter */}
      <div className="ww-glass-strong rounded-2xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#14532D]">Recycling Center Directory</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">
              Search partner facilities, filter by accepted material, and preview locations.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search center name or area..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#E5E7EB]">
          {(['All', ...WASTE_CATEGORIES] as const).map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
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

      {/* Directory Cards + Map Preview */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          {filtered.map((center) => {
            const isSelected = activeCenter?.id === center.id;
            return (
              <div
                key={center.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedId(center.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(center.id);
                  }
                }}
                className={`text-left ww-glass-strong rounded-2xl p-5 transition-all cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-[#15803D]/50 border-[#15803D]'
                    : 'hover:ring-1 hover:ring-[#22C55E]/50'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-[#1F2937]">
                        {center.name}
                      </h3>
                      <span className="text-xs font-medium text-[#15803D] tabular-nums">
                        {center.distance}
                      </span>
                    </div>
                    <p className="text-sm text-[#6B7280] flex items-start gap-1.5 mt-1.5">
                      <MapPin className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                      <span>{center.address}</span>
                    </p>
                  </div>

                  <a
                    href={getDirectionsUrl(center)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold shrink-0 transition-colors whitespace-nowrap self-start"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Directions</span>
                  </a>
                </div>

                {/* Unboxed metadata line for accepted categories */}
                <p className="mt-3.5 text-xs font-medium text-[#15803D]">
                  Accepts: {center.categories.join(' · ')}
                </p>

                <div className="mt-3.5 pt-3 border-t border-[#E5E7EB] grid sm:grid-cols-3 gap-2 text-xs text-[#6B7280]">
                  <span className="flex items-center gap-1.5 tabular-nums">
                    <Phone className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                    <span className="truncate">{center.phone}</span>
                  </span>
                  <span className="flex items-center gap-1.5 min-w-0">
                    <Mail className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                    <span className="truncate">{center.email}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                    <span className="truncate">{center.hours}</span>
                  </span>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-12 text-center">
              <p className="text-sm text-[#6B7280]">
                No recycling centers match your current search or filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategoryFilter('All');
                }}
                className="mt-3 px-4 py-2 rounded-lg bg-[#F1F8F1] text-[#15803D] text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Sticky Interactive Map Panel */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 ww-glass-strong rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E5E7EB] bg-[#F1F8F1] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#15803D]">Location Map</p>
              <h4 className="text-sm font-bold text-[#1F2937] truncate">
                {activeCenter?.name || 'Select a center'}
              </h4>
            </div>
            {activeCenter && (
              <a
                href={getDirectionsUrl(activeCenter)}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-[#15803D] hover:underline whitespace-nowrap shrink-0"
              >
                Open Maps
              </a>
            )}
          </div>

          {activeCenter ? (
            <div className="p-4 space-y-3">
              <div className="w-full h-80 rounded-lg overflow-hidden border border-[#E5E7EB] bg-[#F1F8F1]">
                <iframe
                  title={`Map showing ${activeCenter.name}`}
                  src={getMapEmbedUrl(activeCenter)}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="text-xs text-[#6B7280] space-y-1">
                <p className="font-semibold text-[#1F2937]">{activeCenter.address}</p>
                <p className="font-mono tabular-nums">
                  {activeCenter.lat.toFixed(4)}° N, {activeCenter.lng.toFixed(4)}° E
                </p>
              </div>
            </div>
          ) : (
            <div className="h-80 flex items-center justify-center text-sm text-[#6B7280]">
              Select a recycling center to preview its map.
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (isPublic) {
    return (
      <div className="min-h-screen relative overflow-x-hidden">
        <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
          <img
            src={FOREST_AERIAL_BG}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 ww-forest-overlay-aerial" />
        </div>
        <header className="bg-white/85 backdrop-blur-md border-b border-white/80 sticky top-0 z-30 shadow-xs">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
            <Logo onClick={() => setActivePage('landing')} />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActivePage('landing')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-[#14532D] hover:text-[#15803D] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Home</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (currentUser) {
                    setActivePage(
                      currentUser.role === 'collector'
                        ? 'collector-dashboard'
                        : currentUser.role === 'admin'
                        ? 'admin-dashboard'
                        : 'user-dashboard'
                    );
                  } else {
                    setActivePage('auth');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {currentUser ? 'Dashboard' : 'Sign In'}
              </button>
            </div>
          </div>
        </header>
        <main className="relative z-10 max-w-[1280px] mx-auto p-4 sm:p-6 lg:p-8">{body}</main>
      </div>
    );
  }

  return body;
}
