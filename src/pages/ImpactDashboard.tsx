import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import { Recycle, Leaf, Award, TrendingUp } from 'lucide-react';
import StatCard from '../components/StatCard';
import { useApp } from '../context/AppContext';
import { MONTHLY_BASELINE, WASTE_CATEGORIES } from '../data/seedData';

const CHART_COLORS = [
  '#15803D', // Forest green
  '#22C55E', // Fresh green
  '#16A34A', // Leaf green
  '#0D9488', // Teal
  '#65A30D', // Moss green
  '#D97706', // Warm amber
];

export default function ImpactDashboard() {
  const { currentUser, pickups, calculateCO2 } = useApp();

  const scoped =
    currentUser?.role === 'household'
      ? pickups.filter((p) => p.userId === currentUser.id)
      : pickups;

  const activeOrDone = scoped.filter((p) => p.status !== 'Rejected');

  const totalKg = activeOrDone.reduce((s, p) => s + p.quantityKg, 0);
  const plasticKg = activeOrDone
    .filter((p) => p.category === 'Plastic')
    .reduce((s, p) => s + p.quantityKg, 0);
  const paperKg = activeOrDone
    .filter((p) => p.category === 'Paper')
    .reduce((s, p) => s + p.quantityKg, 0);
  const co2Avoided = calculateCO2(activeOrDone);

  const categoryData = WASTE_CATEGORIES.map((cat) => ({
    name: cat,
    value: Number(
      activeOrDone
        .filter((p) => p.category === cat)
        .reduce((s, p) => s + p.quantityKg, 0)
        .toFixed(1)
    ),
  })).filter((d) => d.value > 0);

  const monthlyTotals = MONTHLY_BASELINE.map((m) => ({
    month: m.month,
    total: m.Plastic + m.Paper + m.Glass + m.Metal + m['E-Waste'] + m.Organic,
    plasticPaper: m.Plastic + m.Paper,
  }));

  return (
    <div className="space-y-6">
      <div className="ww-glass-strong rounded-2xl p-6">
        <h2 className="text-xl font-bold text-[#14532D]">Environmental Impact Analytics</h2>
        <p className="text-sm text-[#6B7280] mt-0.5">
          {currentUser?.role === 'household'
            ? 'Your household waste diversion, material breakdown, and avoided carbon emissions.'
            : 'Platform-wide waste diversion across households, categories, and monthly collections.'}
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Waste Recycled"
          value={`${totalKg.toFixed(1)} kg`}
          subtitle="Active & completed streams"
          icon={Recycle}
          meta="+18.4% MoM"
        />
        <StatCard
          title="Plastic Recycled"
          value={`${plasticKg.toFixed(1)} kg`}
          subtitle="PET & HDPE containers"
          icon={TrendingUp}
        />
        <StatCard
          title="Paper Recycled"
          value={`${paperKg.toFixed(1)} kg`}
          subtitle={`~${Math.max(1, Math.round(paperKg * 0.017))} trees saved`}
          icon={Award}
        />
        <StatCard
          title="CO₂ Emissions Avoided"
          value={`${co2Avoided.toFixed(1)} kg`}
          subtitle="Estimated carbon offset"
          icon={Leaf}
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="ww-glass-strong rounded-2xl p-6">
          <div className="mb-4">
            <h3 className="text-base font-bold text-[#14532D]">
              Category-Wise Recycling (kg)
            </h3>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Distribution of recycled materials across waste streams
            </p>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData.length ? categoryData : [{ name: 'No Data', value: 1 }]}
                  cx="50%"
                  cy="50%"
                  innerRadius={64}
                  outerRadius={104}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {(categoryData.length ? categoryData : [{ name: 'No Data', value: 1 }]).map(
                    (entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={CHART_COLORS[idx % CHART_COLORS.length]}
                      />
                    )
                  )}
                </Pie>
                <Tooltip
                  formatter={(val) => [`${val} kg`, 'Weight']}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E5E7EB',
                    borderRadius: '10px',
                    color: '#1F2937',
                    fontSize: '13px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="ww-glass-strong rounded-2xl p-6">
          <div className="mb-4">
            <h3 className="text-base font-bold text-[#14532D]">
              Monthly Recycling Statistics (kg)
            </h3>
            <p className="text-xs text-[#6B7280] mt-0.5">
              6-month total recycling output compared to plastic & paper volume
            </p>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTotals} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="month" stroke="#6B7280" fontSize={12} tickLine={false} />
                <YAxis stroke="#6B7280" fontSize={12} tickLine={false} unit=" kg" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E5E7EB',
                    borderRadius: '10px',
                    color: '#1F2937',
                    fontSize: '13px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar
                  dataKey="total"
                  name="Total Recycled (kg)"
                  fill="#15803D"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="plasticPaper"
                  name="Plastic & Paper (kg)"
                  fill="#22C55E"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Category Breakdown Table */}
      <div className="ww-glass-strong rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#15803D]/12">
          <h3 className="text-base font-bold text-[#14532D]">Stream Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F1F8F1] text-xs font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                <th className="py-3 px-6">Material Stream</th>
                <th className="py-3 px-6 text-right">Requests</th>
                <th className="py-3 px-6 text-right">Weight (kg)</th>
                <th className="py-3 px-6 text-right">Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {WASTE_CATEGORIES.map((cat) => {
                const rows = activeOrDone.filter((p) => p.category === cat);
                const weight = rows.reduce((s, p) => s + p.quantityKg, 0);
                const share = totalKg > 0 ? (weight / totalKg) * 100 : 0;
                return (
                  <tr key={cat} className="bg-white hover:bg-[#F1F8F1]/40">
                    <td className="py-3 px-6 font-medium text-[#1F2937]">{cat}</td>
                    <td className="py-3 px-6 text-right tabular-nums text-[#6B7280]">
                      {rows.length}
                    </td>
                    <td className="py-3 px-6 text-right tabular-nums font-semibold text-[#15803D]">
                      {weight.toFixed(1)}
                    </td>
                    <td className="py-3 px-6 text-right tabular-nums text-[#6B7280]">
                      {share.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
