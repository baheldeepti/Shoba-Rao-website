import React from "react";

export function CleanModern() {
  return (
    <div className="min-h-screen font-sans overflow-x-hidden bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,700;1,300;1,700&family=Outfit:wght@300;400;500;600&display=swap');
        .font-hero { font-family: 'Fraunces', serif; }
        .font-ui { font-family: 'Outfit', sans-serif; }
        .teal { color: #2AADA8; }
        .teal-bg { background: #2AADA8; }
        .navy { color: #1A3557; }
        .navy-bg { background: #1A3557; }
        .gold-accent { color: #C9A84C; }
        .gold-accent-bg { background: #C9A84C; }
        .surface { background: #F4F8FF; }
      `}</style>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-18 py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 teal-bg rounded-lg flex items-center justify-center">
              <span className="text-white font-hero text-lg font-bold">S</span>
            </div>
            <span className="font-hero text-xl navy font-bold">Shoba Rao</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-ui text-gray-500">
            {["About","Keynotes","Book","Resources","News","Contact"].map(n => (
              <a key={n} href="#" className="hover:text-[#2AADA8] transition-colors">{n}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm font-ui text-gray-600 border border-gray-200 px-5 py-2 rounded-full hover:border-[#2AADA8] hover:text-[#2AADA8] transition-colors">
              Get the Book
            </button>
            <button className="gold-accent-bg text-white px-5 py-2 text-sm font-ui font-medium rounded-full hover:opacity-90 transition-opacity shadow-sm">
              Book Shoba
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-8 pt-12 pb-0">
        <div className="grid grid-cols-12 gap-8 items-center min-h-[82vh]">
          
          {/* Left */}
          <div className="col-span-12 lg:col-span-6 space-y-8">
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {["TEDx Speaker","3× Cancer Survivor","Stanford Engineer"].map(b => (
                <span key={b} className="text-xs font-ui font-medium px-3 py-1.5 rounded-full border border-[#2AADA8]/30 teal">
                  {b}
                </span>
              ))}
            </div>

            <h1 className="font-hero text-[72px] leading-[1.05] navy font-bold tracking-tight">
              Advocate for<br />
              <span className="teal italic font-light">yourself.</span><br />
              Change your life.
            </h1>

            <p className="font-ui text-lg text-gray-500 leading-relaxed max-w-md font-light">
              Shoba Rao — advocacy mentor, keynote speaker, and author — empowers people to speak up in healthcare, the workplace, and every corner of their lives.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button className="gold-accent-bg text-white px-8 py-4 font-ui font-medium rounded-full text-base shadow-lg hover:opacity-90 transition-opacity">
                Book Shoba →
              </button>
              <button className="navy text-white px-8 py-4 font-ui rounded-full text-base hover:opacity-80 transition-opacity" style={{background:'#1A3557'}}>
                Get the Book
              </button>
            </div>

            {/* Stats row */}
            <div className="flex gap-8 pt-6 border-t border-gray-100">
              {[["3×","Cancer Survivor"],["1","Kidney Transplant"],["10k+","Lives Impacted"]].map(([n,l]) => (
                <div key={l}>
                  <div className="font-hero text-3xl navy font-bold">{n}</div>
                  <div className="text-xs font-ui text-gray-400 tracking-wider uppercase mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Image with floating cards */}
          <div className="col-span-12 lg:col-span-6 relative flex justify-end">
            <div className="relative w-[440px] h-[580px]">
              {/* Background blob */}
              <div className="absolute inset-0 teal-bg rounded-[40px] opacity-10 translate-x-4 translate-y-4" />
              
              <div className="relative rounded-[32px] overflow-hidden w-full h-full shadow-2xl">
                <img
                  src="https://shobarao.com/wp-content/uploads/2023/08/Shoba-Rao-Blue-Portrait-scaled.jpg"
                  alt="Shoba Rao"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating card 1 */}
              <div className="absolute -left-12 top-16 bg-white rounded-2xl shadow-xl p-5 w-52 border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 teal-bg rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">✦</span>
                  </div>
                  <span className="font-ui text-xs font-medium navy">Latest Talk</span>
                </div>
                <p className="font-ui text-xs text-gray-500 leading-relaxed">TEDx — The Power of Self-Advocacy in Healthcare</p>
              </div>

              {/* Floating card 2 */}
              <div className="absolute -right-6 bottom-20 bg-[#1A3557] rounded-2xl shadow-xl p-5 w-48 text-white">
                <div className="font-hero text-4xl font-bold">10k+</div>
                <div className="font-ui text-xs opacity-70 tracking-wider uppercase mt-1">Lives Empowered</div>
              </div>

              {/* Floating card 3 */}
              <div className="absolute -left-8 bottom-8 bg-[#C9A84C] rounded-2xl shadow-lg p-4 w-44">
                <div className="font-ui text-xs font-semibold text-white uppercase tracking-wider">New Book</div>
                <div className="font-hero text-lg font-bold text-white mt-1 leading-tight">My Race Against Death</div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider band */}
        <div className="surface rounded-2xl p-8 flex flex-wrap justify-around gap-8 mt-4">
          {["Healthcare Self-Advocacy","Workplace Advocacy","Women Empowerment & Leadership","Resilience & Survival"].map(t => (
            <div key={t} className="flex items-center gap-3">
              <div className="w-2 h-2 teal-bg rounded-full" />
              <span className="font-ui text-sm navy font-medium">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
