interface PhaseBarItem {
  id: string;
  label: string;
  legendLabel: string;
  value: number;
  colorClass: string;
}

const MAX_VALUE = 6;
const Y_AXIS_TICKS = [6, 5, 4, 3, 2, 1, 0];

const PHASE_BARS: PhaseBarItem[] = [
  {
    id: 'phase-1',
    label: 'Phase 1',
    legendLabel: '2',
    value: 2,
    colorClass: 'bg-orange-500',
  },
  {
    id: 'phase-2',
    label: 'Phase 2',
    legendLabel: '3',
    value: 6,
    colorClass: 'bg-yellow-400',
  },
  {
    id: 'phase-3',
    label: 'Phase 3',
    legendLabel: 'Phase 4 - Intership, Project, Upgrading Event, & Final Interview',
    value: 1,
    colorClass: 'bg-red-600',
  },
  {
    id: 'phase-4',
    label: 'Phase 4',
    legendLabel: 'Phase 6',
    value: 1,
    colorClass: 'bg-teal-400',
  },
  {
    id: 'phase-5',
    label: 'Phase 5',
    legendLabel: 'Phase 7',
    value: 2,
    colorClass: 'bg-purple-600',
  },
  {
    id: 'phase-6',
    label: 'Phase 6',
    legendLabel: 'Phase 8',
    value: 6,
    colorClass: 'bg-orange-500',
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans">
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Admin Dashboard</h1>
          <p className="text-sm text-slate-400">Welcome, Afrizal Henri Purnomo!</p>
        </div>

        {/* Statistik Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {/* Card 1 */}
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 min-w-0 flex justify-between items-center shadow-lg">
            <div>
              <span className="bg-blue-500/10 text-blue-400 text-xs px-2.5 py-1 rounded border border-blue-500/20 mb-3 inline-block">
                Total Applicant
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white">18</h2>
            </div>
            <div className="w-11 h-11 shrink-0 rounded-full bg-slate-800/80 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 min-w-0 flex justify-between items-center shadow-lg">
            <div>
              <span className="bg-blue-500/10 text-blue-400 text-xs px-2.5 py-1 rounded border border-blue-500/20 mb-3 inline-block">
                Active Batch
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white">1</h2>
            </div>
            <div className="w-11 h-11 shrink-0 rounded-full bg-slate-800/80 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 min-w-0 flex justify-between items-center shadow-lg">
            <div>
              <span className="bg-blue-500/10 text-blue-400 text-xs px-2.5 py-1 rounded border border-blue-500/20 mb-3 inline-block">
                Total Phase
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white">2</h2>
            </div>
            <div className="w-11 h-11 shrink-0 rounded-full bg-slate-800/80 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Chart Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bar Chart */}
          <div className="lg:col-span-6 bg-[#111827] border border-slate-800 rounded-xl p-5 min-w-0 shadow-lg flex flex-col justify-between">
            <h3 className="text-white font-bold text-base mb-5">Total Applicant (by phase)</h3>

            <div className="flex gap-3">
              {/* Sumbu Y */}
              <div className="h-52 flex flex-col justify-between text-[11px] text-slate-500 pr-1 select-none">
                {Y_AXIS_TICKS.map((tick) => (
                  <span key={tick} className="leading-none">
                    {tick} -
                  </span>
                ))}
              </div>

              {/* Area Batang */}
              <div className="flex-1 min-w-0">
                <div className="h-52 flex items-end gap-2 sm:gap-3 border-b border-slate-700/80 px-1">
                  {PHASE_BARS.map((bar) => {
                    const heightPercent = Math.round((bar.value / MAX_VALUE) * 100);
                    return (
                      <div
                        key={bar.id}
                        className="flex-1 min-w-0 h-full flex items-end justify-center group"
                        title={`${bar.label}: ${bar.value}`}
                      >
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className={`w-full max-w-[44px] ${bar.colorClass} rounded-t-sm group-hover:opacity-85 transition-all duration-200`}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Label X */}
                <div className="flex gap-2 sm:gap-3 px-1 pt-2.5">
                  {PHASE_BARS.map((bar) => (
                    <span
                      key={bar.id}
                      className="flex-1 min-w-0 text-center text-[11px] text-slate-400 truncate"
                    >
                      {bar.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Legenda */}
            <div className="mt-5 pt-3 border-t border-slate-800/70 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-400">
              {PHASE_BARS.map((bar) => (
                <div key={bar.id} className="flex items-center gap-1.5 min-w-0">
                  <span className={`w-2.5 h-2.5 shrink-0 rounded-[2px] ${bar.colorClass}`} />
                  <span className="truncate">{bar.legendLabel}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Line Chart Placeholder */}
          <div className="lg:col-span-6 bg-[#111827] border border-slate-800 border-dashed rounded-xl p-5 min-w-0 flex items-center justify-center shadow-lg min-h-[320px]">
            <p className="text-slate-500 text-sm text-center">
              Total Applicants line chart - Coming soon
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}