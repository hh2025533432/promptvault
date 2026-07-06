"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Shield, Zap, Sparkles, ArrowRight, Copy, Download, Search, BookOpen } from "lucide-react";
import Link from "next/link";

export default function PricingPage() {
  const [showPurchaseFlow, setShowPurchaseFlow] = useState(false);

  return (
    <>
      <Navbar />
      <main className="pt-24">
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm text-accent-violet font-medium uppercase tracking-wider">
                Pricing
              </span>
              <h1 className="text-5xl md:text-6xl font-bold mt-3 mb-4">
                Choose Your <span className="gradient-text">Plan</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Start free, upgrade when you're ready. No subscriptions, no hidden fees.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {/* Free */}
              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-semibold text-white mb-1">Starter</h3>
                <p className="text-sm text-gray-500 mb-6">Perfect for trying out</p>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-white">$0</span>
                  <span className="text-sm text-gray-500 ml-2">/ forever</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "40+ free prompts",
                    "All 12 categories",
                    "Basic search",
                    "Community access",
                    "No credit card required",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-400">
                      <Check className="w-4 h-4 text-gray-600 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/prompts"
                  className="block w-full text-center px-6 py-3 rounded-xl glass glass-hover text-white font-medium"
                >
                  Start Free
                </Link>
              </div>

              {/* Premium */}
              <div className="relative glass rounded-2xl p-8 glow-strong border-accent-violet/30">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-accent-violet to-accent-blue text-xs font-medium text-white">
                  MOST POPULAR
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">Premium</h3>
                <p className="text-sm text-gray-500 mb-6">For serious professionals</p>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-white">$9.99</span>
                  <span className="text-sm text-gray-500 ml-2">/ lifetime</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "77 premium prompts (12 categories)",
                    "Weekly new prompt drops",
                    "Advanced search & filters",
                    "One-click copy to clipboard",
                    "Bulk download (JSON & Markdown)",
                    "Request custom prompts",
                    "Early access to new categories",
                    "Commercial use license",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-accent-violet flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {/* Gumroad Payment Link — Replace with your actual Gumroad product URL */}
                <a
                  href="https://your-username.gumroad.com/l/promptvault-premium"
                  className="btn-shine block w-full text-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue text-white font-semibold hover:shadow-lg hover:shadow-accent-violet/30 transition-all"
                >
                  Pay $9.99 — Lifetime Access
                </a>
                <p className="text-center text-xs text-gray-600 mt-3">
                  Secure payment via Gumroad • Instant access
                </p>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-8 mb-12">
              {[
                { icon: Shield, label: "30-day money-back guarantee" },
                { icon: Zap, label: "Instant access after payment" },
                { icon: Sparkles, label: "Lifetime updates included" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm text-gray-500">
                  <item.icon className="w-4 h-4 text-accent-violet" />
                  {item.label}
                </div>
              ))}
            </div>

            {/* ===== After Purchase: How It Works ===== */}
            <div className="max-w-3xl mx-auto mb-16">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2">After You Purchase</h2>
                <p className="text-gray-400 text-sm">
                  Here's exactly what happens after you buy — and how to start using your prompts.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <div className="space-y-6">
                  {[
                    {
                      step: "01",
                      icon: Zap,
                      title: "Complete Payment on Gumroad",
                      desc: "Click the 'Pay $9.99' button above. You'll be taken to Gumroad's secure checkout. Pay with credit card or PayPal. Takes under 60 seconds.",
                    },
                    {
                      step: "02",
                      icon: Copy,
                      title: "Receive Your License Key",
                      desc: "After payment, Gumroad will email you a receipt containing your unique license key. You'll also be redirected to our activation page automatically.",
                    },
                    {
                      step: "03",
                      icon: Search,
                      title: "Activate & Access Your Dashboard",
                      desc: "Enter your license key on the activation page (it's auto-filled if you came from Gumroad). You'll instantly get access to your personal dashboard with all 77 prompts unlocked.",
                    },
                    {
                      step: "04",
                      icon: Download,
                      title: "Search, Copy, Download — Use Anywhere",
                      desc: "In your dashboard: search by keyword, filter by category, one-click copy any prompt to clipboard, or bulk download all prompts as JSON or Markdown. Paste into ChatGPT, Claude, or Gemini and get results instantly.",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center">
                        <span className="text-sm font-bold text-accent-violet">{item.step}</span>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-sm flex items-center gap-2">
                          <item.icon className="w-4 h-4 text-accent-violet" />
                          {item.title}
                        </h4>
                        <p className="text-gray-400 text-sm mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                  <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <BookOpen className="w-8 h-8 text-accent-violet flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-300 font-medium">Pro tip: After activation, bookmark your dashboard.</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Your license stays active in your browser. Come back anytime — no login needed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick link to activate existing license */}
            <div className="text-center mb-16">
              <p className="text-sm text-gray-500 mb-3">Already purchased?</p>
              <Link
                href="/access"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass glass-hover text-white font-medium text-sm"
              >
                <Shield className="w-4 h-4 text-accent-violet" />
                Activate Your License
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* FAQ */}
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-center mb-8">Payment FAQ</h2>
              <div className="space-y-4">
                {[
                  {
                    q: "Is this really a one-time payment?",
                    a: "Yes! You pay $9.99 once and get lifetime access to all current and future prompts. No recurring charges, ever.",
                  },
                  {
                    q: "What payment methods do you accept?",
                    a: "We accept all major credit cards and PayPal through Gumroad. All transactions are encrypted and secure.",
                  },
                  {
                    q: "What happens after I pay?",
                    a: "1) You'll receive a license key in your email from Gumroad. 2) You'll be redirected to our activation page. 3) Enter your key → instant access to your dashboard with all 77 prompts, search, copy, and download features.",
                  },
                  {
                    q: "How do I actually use the prompts?",
                    a: "In your dashboard, you can search by keyword, filter by category, and with one click copy any prompt to your clipboard. Then paste it into ChatGPT, Claude, or Gemini. Replace the [PLACEHOLDERS] with your specifics, and get professional results instantly. You can also bulk download all prompts as JSON or Markdown.",
                  },
                  {
                    q: "Can I download all prompts at once?",
                    a: "Yes! Your dashboard includes one-click bulk download — export all prompts as JSON (for tool integration) or Markdown (for reading/import). Filter first to download specific categories.",
                  },
                  {
                    q: "What if I want a refund?",
                    a: "Just email us within 30 days of your purchase and we'll refund you immediately, no questions asked.",
                  },
                ].map((faq, i) => (
                  <details key={i} className="group glass rounded-xl px-6 py-4">
                    <summary className="flex items-center justify-between text-white font-medium list-none cursor-pointer">
                      {faq.q}
                      <span className="text-gray-500 group-open:rotate-45 transition-transform text-xl">+</span>
                    </summary>
                    <p className="mt-3 text-gray-400 text-sm leading-relaxed whitespace-pre-line">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
