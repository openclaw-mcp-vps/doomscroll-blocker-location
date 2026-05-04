export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-block bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          GPS-Verified Productivity
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Block Social Media Until You{" "}
          <span className="text-[#58a6ff]">Go Outside</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          DoomScroll Blocker locks Instagram, TikTok, and Twitter at your home or desk. Move outside your danger zone — verified by GPS — to unlock them.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Blocking — $3/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">Cancel anytime. Works on iOS & Android via MDM profile.</p>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "📍", title: "Set Danger Zones", body: "Mark home, office, or couch as blocked locations. Apps are disabled the moment you arrive." },
            { icon: "🚶", title: "Move to Unlock", body: "Walk 500m away or reach a Safe Zone — a park, gym, or café — to regain access automatically." },
            { icon: "✅", title: "GPS Verified", body: "No cheating. Location is verified every 60 seconds. Spoofing attempts trigger a 24-hour lockout." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] text-xs font-bold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-extrabold text-white mb-1">$3<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to reclaim your focus</p>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              "Unlimited danger zones & safe zones",
              "Block any app — social, games, news",
              "GPS verification every 60 seconds",
              "Anti-spoofing lockout protection",
              "iOS & Android MDM support",
              "Weekly focus reports"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the app blocking actually work?",
              a: "DoomScroll Blocker installs a lightweight MDM (Mobile Device Management) profile on your phone. This profile enforces app restrictions at the OS level — no root or jailbreak needed. When your GPS confirms you're in a danger zone, the profile activates and the apps disappear from your home screen."
            },
            {
              q: "Can I cheat by turning off GPS or using a VPN?",
              a: "Nope. The MDM profile monitors location-service status. If GPS is disabled or a spoofing app is detected while in a danger zone, a 24-hour lockout is triggered automatically. You'd have to physically remove the MDM profile — which also disables your work email and other managed apps."
            },
            {
              q: "What happens if I have an emergency and need access?",
              a: "You can set up to two 'emergency override' codes per month. Using one unlocks apps for 30 minutes and logs the event. After two overrides, you must walk to a safe zone. This keeps the system honest while allowing genuine emergencies."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} DoomScroll Blocker. All rights reserved.
      </footer>
    </main>
  );
}
