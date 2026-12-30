import { useState } from 'react';
import {
  ArrowRight,
  MapPin,
  Recycle,
  Truck,
  ShieldCheck,
  BarChart3,
  Menu,
  X,
  Leaf,
  Trees,
} from 'lucide-react';
import Logo from '../components/Logo';
import { useApp } from '../context/AppContext';
import {
  CATEGORY_NOTES,
  FACILITY_IMAGE,
  FOREST_AERIAL_BG,
  FOREST_CANOPY_BG,
  FOREST_HERO_BG,
  HERO_IMAGE,
  PORCH_IMAGE,
  WASTE_CATEGORIES,
} from '../data/seedData';

export default function LandingPage() {
  const { setActivePage, currentUser, pickups, users, centers, calculateCO2 } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalKg = Math.round(pickups.reduce((s, p) => s + p.quantityKg, 0) + 12450);
  const totalHouseholds = users.filter((u) => u.role === 'household').length + 1480;
  const co2Saved = Math.round(calculateCO2(pickups) + 18900);

  const handleGetStarted = () => {
    if (currentUser) {
      if (currentUser.role === 'collector') setActivePage('collector-dashboard');
      else if (currentUser.role === 'admin') setActivePage('admin-dashboard');
      else setActivePage('user-dashboard');
    } else {
      setActivePage('auth');
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F8F1] text-[#14532D]">
      {/* Translucent White Glass Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-white/80 shadow-xs">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <Logo onClick={() => setActivePage('landing')} />

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#14532D]/80">
            <a
              href="#how-it-works"
              className="hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#categories"
              className="hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
            >
              Materials
            </a>
            <button
              type="button"
              onClick={() => setActivePage('public-centers')}
              className="hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Centers
            </button>
            <a
              href="#impact"
              className="hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
            >
              Impact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleGetStarted}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              {currentUser ? 'Open Dashboard' : 'Get Started'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-xl border border-[#15803D]/20 bg-white/80 text-[#14532D] hover:bg-[#F1F8F1] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-[#15803D]/12 px-4 py-4 space-y-2">
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#14532D]"
            >
              How It Works
            </a>
            <a
              href="#categories"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#14532D]"
            >
              Materials
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setActivePage('public-centers');
              }}
              className="block w-full text-left py-2 text-sm font-medium text-[#14532D] cursor-pointer"
            >
              Recycling Centers
            </button>
            <a
              href="#impact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#14532D]"
            >
              Impact
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleGetStarted();
              }}
              className="mt-2 w-full py-2.5 rounded-xl bg-[#15803D] text-white text-sm font-semibold cursor-pointer"
            >
              {currentUser ? 'Open Dashboard' : 'Get Started'}
            </button>
          </div>
        )}
      </header>

      {/* Section 1: Sunlit Forest Landscape Hero */}
      <section className="relative overflow-hidden border-b border-white/70">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src={FOREST_HERO_BG}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 ww-forest-overlay-hero" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Frosted Glass Copy Panel */}
            <div className="lg:col-span-6 ww-glass rounded-3xl p-8 sm:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] mb-4">
                <Leaf className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Smart Waste Collection · Recycling Platform</span>
              </div>
              <h1
                className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#14532D] tracking-tight leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Keep Our Planet{' '}
                <span className="text-[#15803D]">Clean and Green.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#1F2937]/85 leading-relaxed max-w-xl">
                WasteWise connects households with local waste collectors and certified
                recycling centers. Schedule doorstep pickups, track collections live, and
                measure the carbon emissions you keep out of landfills.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleGetStarted}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap cursor-pointer shadow-sm"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActivePage('public-centers')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/90 hover:bg-white text-[#14532D] border border-[#15803D]/20 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap cursor-pointer shadow-xs"
                >
                  <MapPin className="w-4 h-4 text-[#15803D]" />
                  <span>Explore Recycling</span>
                </button>
              </div>
            </div>

            {/* Right Framed Photo Card */}
            <div className="lg:col-span-6 ww-glass rounded-3xl p-3 flex flex-col">
              <div className="flex-1 min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden bg-[#E8F5E9]">
                <img
                  src={HERO_IMAGE}
                  alt="Electric white and forest green WasteWise recycling van collecting sorted bins in a sunlit neighborhood"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 px-2 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#14532D]">
                <span className="inline-flex items-center gap-1.5">
                  <Trees className="w-4 h-4 text-[#15803D]" />
                  <span>Zero-emission neighborhood pickups</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#15803D]">
                  <Recycle className="w-4 h-4" />
                  <span>6 Recyclable Streams</span>
                </span>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Glass KPI Strip */}
          <div
            id="impact"
            className="mt-10 ww-glass rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#15803D]/12"
          >
            {[
              { label: 'Total Waste Recycled', value: `${totalKg.toLocaleString()} kg`, note: 'Diverted from landfill' },
              { label: 'Households Participating', value: `${totalHouseholds.toLocaleString()}+`, note: 'Active neighborhoods' },
              { label: 'CO₂ Emissions Avoided', value: `${co2Saved.toLocaleString()} kg`, note: 'Estimated annual savings' },
              { label: 'Recycling Centers', value: `${centers.length} Facilities`, note: 'Verified drop-off hubs' },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-6 ${idx % 2 === 1 ? 'border-l border-[#15803D]/12 lg:border-l-0' : ''}`}
              >
                <p className="text-sm text-[#4B5563] font-medium">{stat.label}</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#14532D] mt-1.5 tabular-nums tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs text-[#4B5563] mt-1">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Sunlit Forest Canopy — How It Works */}
      <section id="how-it-works" className="relative overflow-hidden py-16 sm:py-24 border-b border-white/70">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src={FOREST_CANOPY_BG}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 ww-forest-overlay-canopy" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ww-glass-strong rounded-2xl p-6 sm:p-8 max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#15803D] inline-flex items-center gap-1.5 mb-2">
              <Leaf className="w-4 h-4 text-[#22C55E]" />
              <span>How It Works</span>
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#14532D] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              A clear path from doorstep sorting to verified recycling
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Primary Feature Glass Card */}
            <div className="lg:col-span-7 ww-glass rounded-3xl overflow-hidden flex flex-col">
              <div className="p-7 sm:p-8 flex-1">
                <p className="text-xs font-semibold text-[#15803D] mb-2">
                  01. Doorstep Pickup Requests
                </p>
                <h3 className="text-2xl font-bold text-[#14532D]">
                  Schedule pickups across six material streams in under a minute
                </h3>
                <p className="text-[#1F2937]/80 mt-3 leading-relaxed max-w-xl">
                  Select your waste category, enter an estimated weight, pick a convenient time
                  window, and receive a unique tracking ID immediately upon submission.
                </p>
              </div>
              <div className="h-64 sm:h-72 border-t border-white/80 bg-[#E8F5E9]">
                <img
                  src={PORCH_IMAGE}
                  alt="Neatly sorted cardboard, glass jars, and clear PET bottles ready on a sunlit porch"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Secondary Stacked Glass Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="ww-glass rounded-3xl p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mb-4">
                    <Truck className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-[#15803D] mb-1.5">
                    02. Live 5-Stage Tracking
                  </p>
                  <h3 className="text-xl font-bold text-[#14532D]">
                    Follow every collection step by step
                  </h3>
                  <p className="text-sm text-[#1F2937]/80 mt-2 leading-relaxed">
                    See when your request is submitted, assigned to a collector, scheduled,
                    picked up, and verified complete at a recycling center.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#15803D]/12 text-xs text-[#4B5563] flex flex-wrap gap-x-2 gap-y-1">
                  <span>Submitted</span>
                  <span aria-hidden="true">·</span>
                  <span>Assigned</span>
                  <span aria-hidden="true">·</span>
                  <span>Scheduled</span>
                  <span aria-hidden="true">·</span>
                  <span>Collected</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#15803D] font-semibold">Recycled</span>
                </div>
              </div>

              <div className="ww-glass rounded-3xl p-7 flex-1">
                <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mb-4">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-[#15803D] mb-1.5">
                  03. Measured Environmental Impact
                </p>
                <h3 className="text-xl font-bold text-[#14532D]">
                  Track weight diverted and CO₂ avoided
                </h3>
                <p className="text-sm text-[#1F2937]/80 mt-2 leading-relaxed">
                  View category breakdowns, monthly recycling totals, and cumulative carbon
                  reduction charts tailored for households, collectors, and administrators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Aerial Forest Treetops — Accepted Materials & Call to Action */}
      <section id="categories" className="relative overflow-hidden py-16 sm:py-24">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src={FOREST_AERIAL_BG}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 ww-forest-overlay-aerial" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 ww-glass rounded-3xl p-3">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#E8F5E9]">
                <img
                  src={FACILITY_IMAGE}
                  alt="Bright sunlit modern recycling facility with organized bays for paper, glass, aluminum, and plastic"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 ww-glass rounded-3xl p-7 sm:p-9">
              <p className="text-sm font-semibold text-[#15803D] inline-flex items-center gap-1.5 mb-2">
                <Recycle className="w-4 h-4" />
                <span>Accepted Material Streams</span>
              </p>
              <h2 className="text-3xl font-bold text-[#14532D] tracking-tight">
                Six dedicated recycling streams
              </h2>
              <p className="text-[#1F2937]/80 mt-2.5 max-w-2xl leading-relaxed">
                Every pickup is routed to a partner facility equipped to process that exact
                material stream, protecting local ecosystems and improving recovery rates.
              </p>

              <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {WASTE_CATEGORIES.map((category) => (
                  <div
                    key={category}
                    className="bg-white/88 border border-white rounded-2xl p-4 shadow-xs"
                  >
                    <div className="flex items-center gap-2 font-bold text-[#14532D]">
                      <Leaf className="w-4 h-4 text-[#22C55E] shrink-0" />
                      <span>{category}</span>
                    </div>
                    <p className="text-xs text-[#4B5563] mt-1.5 leading-relaxed">
                      {CATEGORY_NOTES[category]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Glass Call-to-Action Banner */}
          <div className="ww-glass-strong rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D] mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Dedicated portals for Households, Collectors & Admins</span>
              </div>
              <h3 className="text-2xl font-bold text-[#14532D]">
                Ready to keep your neighborhood clean and green?
              </h3>
              <p className="text-sm text-[#4B5563] mt-1">
                Create an account or sign in with one-click demo roles to explore every workflow.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={handleGetStarted}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer shadow-sm"
              >
                <span>{currentUser ? 'Go to Dashboard' : 'Launch Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActivePage('public-centers')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/90 hover:bg-white border border-[#15803D]/20 text-[#14532D] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Find Centers</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Light Frosted Footer */}
      <footer className="bg-white/90 backdrop-blur-md border-t border-[#15803D]/12 py-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo onClick={() => setActivePage('landing')} size="sm" />
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#4B5563]">
            <a href="#how-it-works" className="hover:text-[#15803D]">How It Works</a>
            <a href="#categories" className="hover:text-[#15803D]">Materials</a>
            <button
              type="button"
              onClick={() => setActivePage('public-centers')}
              className="hover:text-[#15803D] cursor-pointer"
            >
              Centers
            </button>
            <span aria-hidden="true" className="text-[#15803D]/25">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#14532D]">
              <Leaf className="w-3.5 h-3.5 text-[#22C55E]" />
              © {new Date().getFullYear()} WasteWise
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
