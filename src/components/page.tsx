import { Link } from "react-router-dom";

const features = [
  {
    title: "Dashboard",
    desc: "Track your health metrics at a glance",
    to: "/dashboard",
    icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zm10 0a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1v-6z",
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Health Check",
    desc: "Run diagnostics and check your status",
    to: "/health",
    icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    color: "from-rose-500 to-pink-600",
  },
  {
    title: "Profile",
    desc: "Manage your personal health profile",
    to: "/profile",
    icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    color: "from-cyan-500 to-blue-600",
  },
];

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center py-20 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-indigo-300 mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          Health Care Platform
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="gradient-text">Your Health,</span>
          <br />
          <span className="text-white">Simplified</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
          Monitor, track, and improve your well-being with our
          comprehensive health management platform.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/dashboard"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold
              hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 hover:scale-105 no-underline"
          >
            Get Started
          </Link>
          <Link
            to="/about"
            className="px-8 py-3 rounded-xl glass text-slate-300 font-semibold
              hover:bg-white/10 transition-all duration-300 no-underline"
          >
            Learn More
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-8">
        {features.map((f, i) => (
          <Link
            key={f.to}
            to={f.to}
            className="glass-card p-8 no-underline group"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5
              group-hover:scale-110 transition-transform duration-300`}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={f.icon} />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
