import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "../../content";
import { Button } from "@/components/ui/button";
import { X, ShoppingBag, Check } from "lucide-react";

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
        <div className="bg-secondary text-white px-8 py-6 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">Buy Direct from Shoba</h3>
            <p className="text-white/70 text-sm mt-1">Signed copies available &middot; Ships worldwide</p>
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
              <h4 className="text-xl font-bold text-secondary mb-2">Order Received!</h4>
              <p className="text-gray-600">
                Thank you, {form.name}. Shoba will be in touch at <strong>{form.email}</strong> with payment and shipping details within 1&ndash;2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-buy-direct">
              <div className="bg-primary/10 rounded-xl p-4 text-sm text-secondary">
                <strong>My Race Against Death</strong> &mdash; $18 USD / &#8377;399 INR per copy<br />
                <span className="text-gray-600">Shoba will confirm payment method and shipping cost after receiving your order.</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-secondary mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                    placeholder="Your full name"
                    data-testid="input-name"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-secondary mb-1">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                    placeholder="you@example.com"
                    data-testid="input-email"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-secondary mb-1">Shipping Address *</label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                    placeholder="Street address"
                    data-testid="input-address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1">City / Country *</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                    placeholder="City, Country"
                    data-testid="input-city"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1">Quantity</label>
                  <select
                    value={form.quantity}
                    onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition bg-white"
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
                className="w-full bg-secondary hover:bg-secondary/90 text-white py-6 rounded-full text-base font-semibold"
                data-testid="button-submit-order"
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Place Order Request
              </Button>
              <p className="text-xs text-center text-gray-500">No payment taken here &mdash; Shoba will contact you to confirm.</p>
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
      <section id="book" className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 order-2 lg:order-1"
            >
              <div className="relative mx-auto max-w-xs lg:max-w-sm">
                <div className="aspect-[2/3] rounded-sm shadow-xl overflow-hidden">
                  <img
                    src={content.book.image}
                    alt={content.book.heading}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 order-1 lg:order-2 lg:pl-8"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-5 leading-tight">
                {content.book.heading}
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                {content.book.description}
              </p>

              <blockquote className="border-l-4 border-primary pl-6 py-1 mb-8 text-secondary italic">
                {content.book.testimonial}
              </blockquote>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 rounded-full font-semibold"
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
                  className="border-gray-300 text-secondary hover:border-primary hover:text-primary text-base px-8 rounded-full font-semibold"
                  asChild
                  data-testid="button-amazon-in"
                >
                  <a href={content.global.amazonInUrl} target="_blank" rel="noopener noreferrer">
                    Buy on Amazon.in
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-300 text-secondary hover:border-primary hover:text-primary text-base px-8 rounded-full font-semibold"
                  onClick={() => setShowModal(true)}
                  data-testid="button-buy-direct"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Buy Direct from Shoba
                </Button>
              </div>

              <p className="text-gray-500 text-sm mt-4">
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
