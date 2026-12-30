import React, { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  MapPin,
  Truck,
  History,
  BarChart3,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Home,
  Bell,
  ChevronRight,
  Leaf,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PageId } from '../types';
import Logo from './Logo';
import { useApp } from '../context/AppContext';
import { FOREST_BOKEH_BG } from '../data/seedData';

interface NavItem {
  id: PageId;
  label: string;
  icon: LucideIcon;
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, activePage, setActivePage, logout, pickups } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const role = currentUser?.role || 'household';

  const householdNav: NavItem[] = [
    { id: 'user-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'request-pickup', label: 'Request Pickup', icon: PlusCircle },
    { id: 'pickup-tracking', label: 'Pickup Tracking', icon: Truck },
    { id: 'recycling-centers', label: 'Recycling Centers', icon: MapPin },
    { id: 'recycling-history', label: 'Recycling History', icon: History },
    { id: 'impact-dashboard', label: 'Impact Analytics', icon: BarChart3 },
  ];

  const collectorNav: NavItem[] = [
    { id: 'collector-dashboard', label: 'Collector Queue', icon: Truck },
    { id: 'pickup-tracking', label: 'Pickup Tracking', icon: History },
    { id: 'recycling-centers', label: 'Recycling Centers', icon: MapPin },
    { id: 'impact-dashboard', label: 'Impact Analytics', icon: BarChart3 },
  ];

  const adminNav: NavItem[] = [
    { id: 'admin-dashboard', label: 'Admin Console', icon: ShieldCheck },
    { id: 'pickup-tracking', label: 'Monitor Pickups', icon: Truck },
    { id: 'recycling-centers', label: 'Recycling Centers', icon: MapPin },
    { id: 'impact-dashboard', label: 'Platform Impact', icon: BarChart3 },
  ];

  const navItems =
    role === 'collector' ? collectorNav : role === 'admin' ? adminNav : householdNav;

  const activeNavLabel =
    navItems.find((item) => item.id === activePage)?.label || 'Workspace';

  const pendingPickups = pickups.filter((p) =>
    role === 'household'
      ? p.userId === currentUser?.id &&
        p.status !== 'Recycling Completed' &&
        p.status !== 'Rejected'
      : p.status === 'Request Submitted'
  );

  const handleNavigate = (pageId: PageId) => {
    setActivePage(pageId);
    setMobileOpen(false);
    setNotifOpen(false);
  };

  return (
    <div className="min-h-screen relative flex flex-col lg:flex-row text-[#1F2937]">
      {/* Fixed Lush Forest Canopy Backdrop with Soft White-Green Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img
          src={FOREST_BOKEH_BG}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 ww-forest-overlay-dashboard" />
      </div>

      {/* Desktop Frosted Glass Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white/82 backdrop-blur-md border-r border-white/80 shadow-sm z-30">
        <div className="h-16 px-5 flex items-center border-b border-[#15803D]/12">
          <Logo onClick={() => handleNavigate('landing')} />
        </div>

        <div className="p-4 flex-1 overflow-y-auto flex flex-col justify-between">
          <div>
            <p className="px-3 text-xs font-semibold text-[#15803D] mb-2 flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5" />
              <span>
                {role === 'admin'
                  ? 'Administration'
                  : role === 'collector'
                  ? 'Collector Portal'
                  : 'Household Portal'}
              </span>
            </p>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#DCFCE7]/90 text-[#14532D] font-semibold shadow-xs'
                        : 'text-[#4B5563] hover:bg-white/70 hover:text-[#14532D]'
                    }`}
                  >
                    <Icon
                      className={`w-[18px] h-[18px] shrink-0 ${
                        isActive ? 'text-[#15803D]' : 'text-[#4B5563]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-4 border-t border-[#15803D]/12">
            <button
              type="button"
              onClick={() => handleNavigate('landing')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#4B5563] hover:bg-white/70 hover:text-[#14532D] transition-colors cursor-pointer"
            >
              <Home className="w-[18px] h-[18px] shrink-0" />
              <span>Public Home</span>
            </button>
          </div>
        </div>

        <div className="p-4 border-t border-[#15803D]/12 space-y-3">
          <div className="flex items-center gap-3 px-1">
            <div className="w-9 h-9 rounded-full bg-[#15803D] text-white font-semibold text-sm flex items-center justify-center shrink-0">
              {currentUser?.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#14532D] truncate">
                {currentUser?.name}
              </p>
              <p className="text-xs text-[#4B5563] capitalize">{role} Account</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-[#4B5563] hover:text-red-700 hover:bg-red-50/90 border border-[#15803D]/15 transition-colors bg-white/80 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#14532D]/20 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white/95 backdrop-blur-md h-full border-r border-[#15803D]/15 flex flex-col z-10 shadow-xl">
            <div className="h-16 px-5 flex items-center justify-between border-b border-[#15803D]/12">
              <Logo onClick={() => handleNavigate('landing')} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg text-[#4B5563] hover:bg-[#F1F8F1]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium cursor-pointer ${
                      isActive
                        ? 'bg-[#DCFCE7] text-[#14532D] font-semibold'
                        : 'text-[#4B5563] hover:bg-[#F1F8F1]'
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavigate('landing')}
                className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium text-[#4B5563] hover:bg-[#F1F8F1] mt-3 pt-3 border-t border-[#15803D]/12 cursor-pointer"
              >
                <Home className="w-[18px] h-[18px] shrink-0" />
                <span>Public Home</span>
              </button>
            </nav>
            <div className="p-4 border-t border-[#15803D]/12 space-y-2.5">
              <div className="text-xs text-[#4B5563] px-1">
                Signed in as{' '}
                <span className="font-semibold text-[#14532D]">{currentUser?.name}</span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red-700 bg-red-50 border border-red-200 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="relative z-10 flex-1 lg:pl-64 flex flex-col min-h-screen min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white/80 backdrop-blur-md border-b border-white/80 shadow-xs px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#15803D]/15 bg-white/85 text-[#14532D] hover:bg-[#F1F8F1] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 text-sm min-w-0">
              <span className="hidden sm:inline text-[#4B5563] capitalize">{role}</span>
              <ChevronRight className="hidden sm:inline w-4 h-4 text-[#15803D]/60 shrink-0" />
              <h1 className="font-bold text-[#14532D] truncate text-base sm:text-lg">
                {activeNavLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {role === 'household' && activePage !== 'request-pickup' && (
              <button
                type="button"
                onClick={() => handleNavigate('request-pickup')}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Request Pickup</span>
              </button>
            )}

            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                className="relative p-2 rounded-xl border border-[#15803D]/15 bg-white/85 hover:bg-[#F1F8F1] text-[#14532D] transition-colors cursor-pointer"
                aria-label="Open pending pickup alerts"
              >
                <Bell className="w-4 h-4" />
                {pendingPickups.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#15803D] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {pendingPickups.length}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white/95 backdrop-blur-md border border-[#15803D]/15 rounded-2xl shadow-lg p-3 z-40 ww-fade-in">
                  <div className="flex items-center justify-between pb-2.5 px-1 border-b border-[#15803D]/12">
                    <p className="text-sm font-bold text-[#14532D]">
                      {role === 'household' ? 'Active Pickups' : 'Awaiting Dispatch'}
                    </p>
                    <span className="text-xs font-medium text-[#4B5563] tabular-nums">
                      {pendingPickups.length} open
                    </span>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-[#15803D]/10 mt-1">
                    {pendingPickups.slice(0, 5).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          handleNavigate(
                            role === 'collector' ? 'collector-dashboard' : 'pickup-tracking'
                          )
                        }
                        className="w-full text-left py-2.5 px-2 hover:bg-[#F1F8F1] rounded-lg transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-semibold text-[#15803D]">
                            {item.requestId}
                          </span>
                          <span className="text-[#4B5563]">{item.preferredDate}</span>
                        </div>
                        <p className="text-sm text-[#1F2937] font-medium mt-0.5 truncate">
                          {item.category} · {item.quantityKg} kg · {item.status}
                        </p>
                      </button>
                    ))}
                    {pendingPickups.length === 0 && (
                      <p className="py-6 text-center text-xs text-[#4B5563]">
                        All caught up — no pending pickups.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1320px] w-full mx-auto ww-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
