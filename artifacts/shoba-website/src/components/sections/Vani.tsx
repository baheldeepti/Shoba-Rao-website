import React from "react";
import { motion } from "framer-motion";
import { Mic, ClipboardList, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { content } from "../../content";

const vani = content.resources.items[0];

const features = [
  { icon: ClipboardList, text: "Prepare smart questions before every appointment" },
  { icon: Mic, text: "Speak up confidently with your doctor" },
  { icon: CheckCircle, text: "Leave with answers, not regrets" },
];

export function Vani() {
  return (
    <section id="vani" className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #234C74 0%, #1a3a58 60%, #0f2235 100%)" }}>
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10" style={{ background: "#74B8B9", filter: "blur(80px)", transform: "translate(30%, -30%)" }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10" style={{ background: "#74B8B9", filter: "blur(60px)", transform: "translate(-30%, 30%)" }} />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-semibold text-white/80 uppercase tracking-widest">Self-Advocacy App</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4 leading-tight">
              Vaani
            </h2>
            <p className="text-primary text-lg font-medium mb-6 tracking-wide">Find your voice at the doctor's office.</p>

            <p className="text-white/75 text-xl leading-relaxed mb-10">
              Vaani helps you prepare the right questions before every medical appointment — so you leave with answers, clarity, and confidence. No more walking out wishing you had asked.
            </p>

            <ul className="space-y-4 mb-10">
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-white/85 text-base">{text}</span>
                </li>
              ))}
            </ul>

            <Button
              asChild
              size="lg"
              className="bg-primary text-secondary hover:bg-primary/90 rounded-full px-10 py-6 text-base font-semibold gap-2 shadow-lg shadow-primary/20"
            >
              <a href={vani.url} target="_blank" rel="noopener noreferrer">
                Try Vaani Free
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
          </motion.div>

          {/* Right — App preview card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              {/* Phone mockup */}
              <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border-4 border-white/20 mx-auto" style={{ width: 280 }}>
                {/* Status bar */}
                <div className="bg-secondary px-6 pt-5 pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-1.5 bg-white/20 rounded-full" />
                    <div className="w-2 h-2 bg-primary rounded-full" />
                  </div>
                  <h3 className="text-white font-serif text-2xl font-bold">Vaani</h3>
                  <p className="text-white/60 text-xs mt-1">Your Self-Advocacy Companion</p>
                </div>

                {/* App content */}
                <div className="bg-gray-50 p-5 space-y-3">
                  <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-4">Today's Appointment</p>
                  {["What are my treatment options?", "What side effects should I watch for?", "When do I need a follow-up?"].map((q, i) => (
                    <div key={i} className="bg-white rounded-xl p-3 shadow-sm flex items-start gap-3 border border-gray-100">
                      <div className="w-5 h-5 rounded-full border-2 border-primary shrink-0 mt-0.5 flex items-center justify-center">
                        {i === 0 && <div className="w-2 h-2 rounded-full bg-primary" />}
                      </div>
                      <p className="text-xs text-gray-700 leading-relaxed">{q}</p>
                    </div>
                  ))}
                  <div className="bg-primary/10 rounded-xl p-3 border border-primary/20 text-center mt-2">
                    <p className="text-xs text-primary font-semibold">+ Add your own question</p>
                  </div>
                </div>

                {/* Bottom nav bar */}
                <div className="bg-white border-t border-gray-100 px-6 py-3 flex justify-around">
                  {["Home","Prep","History"].map((tab, i) => (
                    <div key={tab} className={`text-xs font-medium ${i === 1 ? "text-primary" : "text-gray-400"}`}>{tab}</div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground rounded-2xl px-4 py-2 shadow-lg">
                <p className="text-xs font-bold uppercase tracking-wider">Free to Use</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
