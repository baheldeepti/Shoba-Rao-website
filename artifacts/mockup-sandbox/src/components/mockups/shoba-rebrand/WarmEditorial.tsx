import React from "react";

export function WarmEditorial() {
  return (
    <div className="min-h-screen font-sans overflow-x-hidden" style={{background: '#FAF7F2'}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Source+Serif+4:wght@300;400&family=DM+Sans:wght@300;400;500&display=swap');
        .font-serif-display { font-family: 'Playfair Display', serif; }
        .font-serif-body { font-family: 'Source Serif 4', serif; }
        .font-ui { font-family: 'DM Sans', sans-serif; }
        .rust { color: #C1440E; }
        .rust-bg { background: #C1440E; }
        .terracotta { color: #D4603A; }
        .warm-dark { color: #1C1410; }
        .warm-mid { color: #5C4A3A; }
        .cream-dark { background: #F0EBE1; }
      `}</style>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-[#1C1410]/10" style={{background: 'rgba(250,247,242,0.95)', backdropFilter: 'blur(8px)'}}>
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-18 py-4">
          <div>
            <span className="font-serif-display text-2xl warm-dark">Shoba Rao</span>
            <span className="ml-3 text-xs font-ui warm-mid tracking-widest uppercase">The Self-Advocacy Mentor</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-ui warm-mid">
            {["About","Keynotes","Book","Resources","Contact"].map(n => (
              <a key={n} href="#" className="hover:text-[#C1440E] transition-colors">{n}</a>
            ))}
          </div>
          <button className="rust-bg text-white px-6 py-2.5 text-sm font-ui font-medium rounded-full hover:opacity-90 transition-opacity">
            Book Shoba
          </button>
        </div>
      </nav>

      {/* Hero — Magazine Layout */}
      <div className="max-w-7xl mx-auto px-8 pt-16 pb-24">
        <div className="grid grid-cols-12 gap-8 items-start">
          
          {/* Left column */}
          <div className="col-span-12 lg:col-span-7">
            {/* Issue label */}
            <div className="flex items-center gap-4 mb-10">
              <span className="rust text-xs font-ui tracking-[0.25em] uppercase font-medium">TEDx Speaker · Keynote · Author · Cancer Survivor</span>
            </div>

            <h1 className="font-serif-display text-[82px] leading-[1] warm-dark mb-0 tracking-tight">
              Speak Up.<br />
              <em className="terracotta">Own Your</em><br />
              Story.
            </h1>

            <div className="mt-10 flex items-start gap-8">
              <div className="w-1 self-stretch rust-bg rounded-full shrink-0" />
              <p className="font-serif-body text-xl text-[#5C4A3A] leading-relaxed font-light" style={{fontWeight: 300}}>
                Shoba Rao has survived three cancers, a kidney transplant, and a world that told her to stay quiet. Now she teaches others how to speak up — in hospitals, boardrooms, and every room that matters.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-12">
              <button className="rust-bg text-white px-8 py-4 font-ui font-medium rounded-full text-sm hover:opacity-90 transition-opacity">
                Book Shoba for Your Event
              </button>
              <button className="border border-[#1C1410]/25 text-[#1C1410] px-8 py-4 font-ui rounded-full text-sm hover:border-[#C1440E] hover:text-[#C1440E] transition-colors">
                Get the Book
              </button>
            </div>

            {/* Pull quote */}
            <div className="mt-16 cream-dark p-8 rounded-2xl">
              <p className="font-serif-display text-2xl italic warm-dark leading-relaxed">
                "Awfully inspiring is an understatement!"
              </p>
              <p className="font-ui text-sm warm-mid mt-4">— Founder Director, Prayukas Training</p>
            </div>
          </div>

          {/* Right — Portrait */}
          <div className="col-span-12 lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl">
              <img
                src="https://shobarao.com/wp-content/uploads/2023/08/Shoba-Rao-Blue-Portrait-scaled.jpg"
                alt="Shoba Rao"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 rounded-3xl" style={{background: 'linear-gradient(to top, rgba(28,20,16,0.3) 0%, transparent 60%)'}} />
            </div>

            {/* Floating stats */}
            <div className="absolute -left-8 bottom-12 bg-white rounded-2xl shadow-xl p-6 w-44">
              <div className="font-serif-display text-4xl rust">3×</div>
              <div className="font-ui text-xs warm-mid tracking-wider uppercase mt-1">Cancer Survivor</div>
            </div>
            <div className="absolute -right-4 top-16 bg-[#C1440E] rounded-2xl p-6 w-36 text-white">
              <div className="font-serif-display text-4xl">10k+</div>
              <div className="font-ui text-xs tracking-wider uppercase mt-1 opacity-80">Lives Impacted</div>
            </div>
          </div>
        </div>

        {/* Nav pills */}
        <div className="mt-20 flex flex-wrap gap-3">
          {["Healthcare Advocacy","Workplace Self-Advocacy","Women Empowerment","TEDx Talks","Memoir & Book"].map(t => (
            <span key={t} className="border border-[#1C1410]/20 rounded-full px-5 py-2 text-sm font-ui warm-mid hover:border-[#C1440E] hover:text-[#C1440E] transition-colors cursor-pointer">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
