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
    <section id="vani" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3 leading-tight">
              Vaani
            </h2>
            <p className="text-primary text-lg font-medium mb-6">Find your voice at the doctor's office.</p>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Vaani helps you prepare the right questions before every medical appointment &mdash; so you leave with answers, clarity, and confidence. No more walking out wishing you had asked.
            </p>

            <ul className="space-y-4 mb-10">
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-gray-700 text-base">{text}</span>
                </li>
              ))}
            </ul>

            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-10 text-base font-semibold gap-2"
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
            <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100" style={{ width: 280 }}>
              {/* Status bar */}
              <div className="bg-secondary px-6 pt-5 pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-1.5 bg-white/20 rounded-full" />
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <h3 className="text-white text-2xl font-bold">Vaani</h3>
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
