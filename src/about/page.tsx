const team = [
  { name: "Dr. Sarah Chen", role: "Lead Physician", color: "from-violet-500 to-purple-600" },
  { name: "Dr. James Park", role: "Cardiologist", color: "from-rose-500 to-pink-600" },
  { name: "Dr. Maya Patel", role: "Nutritionist", color: "from-cyan-500 to-blue-600" },
];

const values = [
  { title: "Patient First", desc: "Every decision we make starts with what's best for our patients.", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" },
  { title: "Innovation", desc: "Leveraging technology to make healthcare accessible and efficient.", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
  { title: "Trust", desc: "Building lasting relationships through transparency and reliability.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-16 animate-fade-in-up">
        <h1 className="text-4xl font-bold text-white mb-3">About Us</h1>
        <p className="text-slate-400 max-w-lg mx-auto">
          Dedicated to revolutionizing healthcare through technology and compassion.
        </p>
      </div>

      <div className="glass-card p-10 mb-10">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              We believe everyone deserves access to quality healthcare. Our platform combines
              cutting-edge technology with medical expertise to provide personalized health
              insights and recommendations.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Founded in 2024, we've served over 100,000 users worldwide, helping them take
              control of their health journey with data-driven decisions.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-5 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text">100K+</div>
              <div className="text-xs text-slate-500 mt-1">Active Users</div>
            </div>
            <div className="glass p-5 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text">50+</div>
              <div className="text-xs text-slate-500 mt-1">Experts</div>
            </div>
            <div className="glass p-5 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text">24/7</div>
              <div className="text-xs text-slate-500 mt-1">Support</div>
            </div>
            <div className="glass p-5 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text">98%</div>
              <div className="text-xs text-slate-500 mt-1">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div key={v.title} className="glass-card p-7 text-center">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={v.icon} />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{v.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Our Team</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {team.map((t) => (
            <div key={t.name} className="glass-card p-7 text-center">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold`}>
                {t.name.charAt(0)}
              </div>
              <h3 className="text-white font-semibold">{t.name}</h3>
              <p className="text-slate-400 text-sm mt-1">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
