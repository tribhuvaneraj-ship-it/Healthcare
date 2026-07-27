const healthRecords = [
  { label: "Blood Type", value: "O+" },
  { label: "Height", value: "5'10\" (178 cm)" },
  { label: "Weight", value: "165 lbs (75 kg)" },
  { label: "BMI", value: "23.6 (Normal)" },
  { label: "Allergies", value: "Penicillin" },
  { label: "Conditions", value: "None" },
];

export default function ProfilePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10 animate-fade-in-up">
        <h1 className="text-4xl font-bold text-white mb-2">Profile</h1>
        <p className="text-slate-400">Your personal health information</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="glass-card p-8 text-center md:col-span-1">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center mx-auto mb-5 text-white text-3xl font-bold animate-float">
            JD
          </div>
          <h2 className="text-xl font-semibold text-white">John Doe</h2>
          <p className="text-slate-400 text-sm mt-1">john@example.com</p>
          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 text-green-400 text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
            Active
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="glass p-3 rounded-lg text-center">
              <div className="text-lg font-bold text-white">24</div>
              <div className="text-xs text-slate-500">Age</div>
            </div>
            <div className="glass p-3 rounded-lg text-center">
              <div className="text-lg font-bold text-white">O+</div>
              <div className="text-xs text-slate-500">Blood</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Health Records</h3>
            <div className="space-y-3">
              {healthRecords.map((r) => (
                <div key={r.label} className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/8 transition-colors">
                  <span className="text-slate-400 text-sm">{r.label}</span>
                  <span className="text-white text-sm font-medium">{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Health Goals</h3>
            <div className="space-y-4">
              {[
                { goal: "Daily Steps", target: "10,000", current: "8,432", pct: 84 },
                { goal: "Water Intake", target: "3.0 L", current: "2.1 L", pct: 70 },
                { goal: "Sleep Duration", target: "8 hours", current: "7.5 hours", pct: 94 },
              ].map((g) => (
                <div key={g.goal}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-white">{g.goal}</span>
                    <span className="text-slate-400">{g.current} / {g.target}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full transition-all duration-1000"
                      style={{ width: `${g.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
