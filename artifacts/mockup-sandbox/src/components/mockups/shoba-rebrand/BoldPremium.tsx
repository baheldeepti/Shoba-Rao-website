import React, { useState } from "react";

export function BoldPremium() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white font-sans overflow-x-hidden">
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'Cormorant Garamond', serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .gold { color: #C9A84C; }
        .gold-border { border-color: #C9A84C; }
        .gold-bg { background-color: #C9A84C; }
        .charcoal { background-color: #1A1A1A; }
      `}</style>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10" style={{background: 'rgba(13,13,13,0.92)', backdropFilter: 'blur(12px)'}}>
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-20">
          <span className="font-display text-2xl font-semibold tracking-wide">Shoba Rao</span>
          <div className="hidden md:flex items-center gap-10 text-sm font-body font-light tracking-widest text-white/70 uppercase">
            {["About","Keynotes","Book","Resources","Contact"].map(n => (
              <a key={n} href="#" className="hover:text-white transition-colors">{n}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-body tracking-widest uppercase text-white/70 hover:text-white transition-colors">Get the Book</button>
            <button className="px-6 py-2.5 gold-bg text-black text-sm font-body font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity">Book Shoba</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative min-h-screen flex items-end pb-24 pt-20">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1600&q=80"
            alt="Speaker on stage"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0" style={{background: 'linear-gradient(to right, rgba(13,13,13,0.97) 45%, rgba(13,13,13,0.2) 100%)'}} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-2xl">
            {/* Label */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px gold-bg" />
              <span className="text-xs font-body tracking-[0.3em] uppercase gold">TEDx Speaker · Advocacy Mentor · Author</span>
            </div>

            <h1 className="font-display text-[96px] leading-[0.9] font-bold mb-8 tracking-tight">
              Shoba<br />
              <span className="gold italic">Rao</span>
            </h1>

            <p className="font-body font-light text-xl text-white/70 leading-relaxed mb-12 max-w-lg">
              Empowering you to advocate for yourself — in healthcare, at work, and in life.
            </p>

            <div className="flex items-center gap-6">
              <button className="gold-bg text-black px-10 py-4 font-body font-semibold tracking-widest uppercase text-sm hover:opacity-90 transition-opacity">
                Book Shoba
              </button>
              <button className="border border-white/30 text-white px-10 py-4 font-body font-light tracking-widest uppercase text-sm hover:border-white/60 transition-colors">
                Get the Book
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-12 mt-20 pt-12 border-t border-white/10">
              {[["3×","Cancer Survivor"],["1","Kidney Transplant"],["10k+","Lives Impacted"]].map(([n,l]) => (
                <div key={l}>
                  <div className="font-display text-5xl gold">{n}</div>
                  <div className="text-xs font-body tracking-widest uppercase text-white/50 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right accent image */}
        <div className="absolute right-0 bottom-0 top-20 w-[45%] hidden lg:block overflow-hidden">
          <img
            src="https://shobarao.com/wp-content/uploads/2023/08/Shoba-Rao-Blue-Portrait-scaled.jpg"
            alt="Shoba Rao portrait"
            className="w-full h-full object-cover object-top"
            style={{maskImage: 'linear-gradient(to right, transparent 0%, black 30%)'}}
          />
        </div>
      </div>

      {/* About teaser */}
      <div className="charcoal py-24">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { icon: "◆", title: "Keynote Speaker", body: "From TEDx stages to Fortune 500 boardrooms — Shoba's talks spark lasting change." },
            { icon: "◆", title: "Published Author", body: "My Race Against Death — a memoir of survival, advocacy, and resilience." },
            { icon: "◆", title: "Advocacy Mentor", body: "Tools and strategies to help you speak up, navigate healthcare, and lead powerfully." },
          ].map(({ icon, title, body }) => (
            <div key={title} className="border-t border-white/10 pt-8">
              <div className="gold text-xs mb-4">{icon}</div>
              <h3 className="font-display text-2xl font-semibold mb-4">{title}</h3>
              <p className="font-body font-light text-white/60 leading-relaxed text-sm">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
