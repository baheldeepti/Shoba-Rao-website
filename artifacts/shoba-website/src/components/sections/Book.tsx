import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { BookOpen, X, ShoppingBag, Check } from "lucide-react";

function BuyDirectModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", quantity: "1" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.address || !form.city) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      data-testid="modal-buy-direct"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
      >
        <div className="bg-[#234C74] text-white px-8 py-6 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-serif font-bold">Buy Direct from Shoba</h3>
            <p className="text-white/70 text-sm mt-1">Signed copies available · Ships worldwide</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors p-1"
            data-testid="button-close-modal"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-8 py-6">
          {submitted ? (
            <div className="text-center py-8" data-testid="order-success">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-serif font-bold text-[#234C74] mb-2">Order Received!</h4>
              <p className="text-[#69727D]">
                Thank you, {form.name}. Shoba will be in touch at <strong>{form.email}</strong> with payment and shipping details within 1–2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-buy-direct">
              <div className="bg-[#74B8B9]/10 rounded-xl p-4 text-sm text-[#234C74]">
                <strong>My Race Against Death</strong> — $18 USD / ₹399 INR per copy<br />
                <span className="text-[#69727D]">Shoba will confirm payment method and shipping cost after receiving your order.</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-[#234C74] mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#74B8B9] transition"
                    placeholder="Your full name"
                    data-testid="input-name"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-[#234C74] mb-1">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#74B8B9] transition"
                    placeholder="you@example.com"
                    data-testid="input-email"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-[#234C74] mb-1">Shipping Address *</label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#74B8B9] transition"
                    placeholder="Street address"
                    data-testid="input-address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#234C74] mb-1">City / Country *</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#74B8B9] transition"
                    placeholder="City, Country"
                    data-testid="input-city"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#234C74] mb-1">Quantity</label>
                  <select
                    value={form.quantity}
                    onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#74B8B9] transition bg-white"
                    data-testid="select-quantity"
                  >
                    {["1","2","3","4","5","10"].map(q => (
                      <option key={q} value={q}>{q} {parseInt(q) === 1 ? "copy" : "copies"}</option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <p className="text-red-500 text-sm" data-testid="form-error">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full bg-[#234C74] hover:bg-[#234C74]/90 text-white py-6 rounded-xl text-base font-semibold"
                data-testid="button-submit-order"
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Place Order Request
              </Button>
              <p className="text-xs text-center text-[#69727D]">No payment taken here — Shoba will contact you to confirm.</p>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function Book() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section id="book" className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 order-2 lg:order-1"
            >
              <div className="relative mx-auto max-w-md lg:max-w-full">
                <div className="aspect-[2/3] rounded-sm shadow-2xl overflow-hidden border-4 border-white/10 relative group">
                  <img
                    src={content.book.image}
                    alt={content.book.heading}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="absolute -top-6 -right-6 bg-accent text-accent-foreground w-24 h-24 rounded-full flex items-center justify-center font-bold text-center p-2 shadow-lg transform rotate-12">
                  Available Now
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 order-1 lg:order-2 lg:pl-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-primary-foreground mb-8 text-sm font-medium tracking-wide uppercase">
                <BookOpen className="w-4 h-4 text-primary" />
                Latest Book
              </div>

              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                {content.book.heading}
              </h2>

              <p className="text-xl text-white/80 leading-relaxed mb-8">
                {content.book.description}
              </p>

              <blockquote className="border-l-4 border-accent pl-6 py-2 mb-10 text-white/90 italic text-lg font-serif">
                {content.book.testimonial}
              </blockquote>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8 py-6 rounded-full font-semibold"
                  asChild
                  data-testid="button-amazon-com"
                >
                  <a href={content.global.amazonComUrl} target="_blank" rel="noopener noreferrer">
                    Buy on Amazon.com
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 text-base px-8 py-6 rounded-full font-semibold"
                  asChild
                  data-testid="button-amazon-in"
                >
                  <a href={content.global.amazonInUrl} target="_blank" rel="noopener noreferrer">
                    Buy on Amazon.in
                  </a>
                </Button>

                <Button
                  size="lg"
                  className="bg-white text-[#234C74] hover:bg-white/90 text-base px-8 py-6 rounded-full font-semibold"
                  onClick={() => setShowModal(true)}
                  data-testid="button-buy-direct"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Buy Direct from Shoba
                </Button>
              </div>

              <p className="text-white/50 text-sm mt-4">
                Signed copies available when ordering direct
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      <AnimatePresence>
        {showModal && <BuyDirectModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </>
  );
}
