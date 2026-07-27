const stats = [
  { label: "Heart Rate", value: "72", unit: "bpm", color: "from-rose-500 to-pink-500", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" },
  { label: "Blood Pressure", value: "120/80", unit: "mmHg", color: "from-blue-500 to-indigo-500", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { label: "Steps Today", value: "8,432", unit: "steps", color: "from-green-500 to-emerald-500", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" },
  { label: "Sleep", value: "7.5", unit: "hours", color: "from-purple-500 to-violet-500", icon: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" },
  { label: "Calories", value: "2,150", unit: "kcal", color: "from-amber-500 to-orange-500", icon: "M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" },
  { label: "Water Intake", value: "2.1", unit: "liters", color: "from-cyan-500 to-teal-500", icon: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" },
];

const activities = [
  { time: "8:00 AM", action: "Morning walk", detail: "30 minutes, 2.5 km" },
  { time: "12:30 PM", action: "Lunch", detail: "Balanced meal, 650 kcal" },
  { time: "3:00 PM", action: "Hydration check", detail: "Drank 500ml water" },
  { time: "6:00 PM", action: "Exercise", detail: "45 min strength training" },
  { time: "10:00 PM", action: "Sleep tracking", detail: "Target: 7.5 hours" },
];

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10 animate-fade-in-up">
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-slate-400">Your health overview for today</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="glass-card p-6"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center`}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                </svg>
              </div>
              <span className="text-xs text-slate-500 uppercase tracking-wider">{s.label}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">{s.value}</span>
              <span className="text-sm text-slate-400">{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-5">Today's Activity</h2>
        <div className="space-y-4">
          {activities.map((a, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors">
              <div className="w-20 text-xs text-slate-500 font-mono">{a.time}</div>
              <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{a.action}</div>
                <div className="text-xs text-slate-400">{a.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
