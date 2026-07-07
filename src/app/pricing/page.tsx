"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Zap, Sparkles, ArrowRight, Copy, Download, Search } from "lucide-react";
import Link from "next/link";

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm text-accent-violet font-medium uppercase tracking-wider">
                Pricing
              </span>
              <h1 className="text-5xl md:text-6xl font-bold mt-3 mb-4">
                Everything is <span className="gradient-text">Free</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto">
                No paywalls. No subscriptions. No hidden fees. All 77 prompts are yours to use, forever.
              </p>
            </div>

            {/* Free Plan Card */}
            <div className="glass rounded-2xl p-8 glow-strong border-accent-violet/30 mb-12">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
                  <Sparkles className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-xs text-green-400 font-medium">100% FREE FOREVER</span>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">PromptVault Complete</h3>
                <p className="text-sm text-gray-500 mb-6">Everything, unlocked, for everyone</p>
                <div className="mb-6">
                  <span className="text-6xl font-bold text-white">$0</span>
                  <span className="text-sm text-gray-500 ml-2">/ forever</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {[
                  "All 77 premium prompts (12 categories)",
                  "One-click copy to clipboard",
                  "Bulk download (JSON & Markdown)",
                  "Advanced search & category filters",
                  "Grid & list view modes",
                  "Weekly new prompt drops",
                  "Commercial use license",
                  "No signup or account needed",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-3 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-accent-violet flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>

              <Link
                href="/dashboard"
                className="btn-shine block w-full text-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue text-white font-semibold hover:shadow-lg hover:shadow-accent-violet/30 transition-all"
              >
                Open Dashboard — Free
              </Link>
              <p className="text-center text-xs text-gray-600 mt-3">
                No credit card • No account • Instant access
              </p>
            </div>

            {/* How It Works */}
            <div className="max-w-2xl mx-auto mb-16">
              <h2 className="text-2xl font-bold text-center mb-8">How to Use PromptVault</h2>
              <div className="glass rounded-2xl p-8">
                <div className="space-y-6">
                  {[
                    {
                      step: "01",
                      icon: Search,
                      title: "Open the Dashboard",
                      desc: "Click 'Open Dashboard' above. No signup needed — you're in instantly.",
                    },
                    {
                      step: "02",
                      icon: Copy,
                      title: "Search & Copy",
                      desc: "Search by keyword, filter by category. Click 'Copy Prompt' on any prompt to copy it to your clipboard.",
                    },
                    {
                      step: "03",
                      icon: Zap,
                      title: "Paste into Your AI Tool",
                      desc: "Paste the prompt into ChatGPT, Claude, or Gemini. Replace [PLACEHOLDERS] with your specifics.",
                    },
                    {
                      step: "04",
                      icon: Download,
                      title: "Download Everything (Optional)",
                      desc: "Want all prompts offline? Download them as JSON or Markdown with one click.",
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
              </div>
            </div>

            {/* FAQ */}
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-center mb-8">FAQ</h2>
              <div className="space-y-4">
                {[
                  {
                    q: "Is this really free?",
                    a: "Yes! All 77 prompts across 12 categories are 100% free. No paywall, no subscription, no hidden costs.",
                  },
                  {
                    q: "Do I need to create an account?",
                    a: "No. Just open the dashboard and start using prompts immediately. No signup, no email, no tracking.",
                  },
                  {
                    q: "Can I download all prompts?",
                    a: "Yes. Your dashboard includes one-click bulk download as JSON and Markdown formats.",
                  },
                  {
                    q: "Can I use these prompts commercially?",
                    a: "Yes. The output you generate is yours. Use it for clients, products, content — whatever you want.",
                  },
                  {
                    q: "How often are new prompts added?",
                    a: "We add new prompts regularly based on user requests and emerging AI trends. All new prompts are free too.",
                  },
                ].map((faq, i) => (
                  <details key={i} className="group glass rounded-xl px-6 py-4">
                    <summary className="flex items-center justify-between text-white font-medium list-none cursor-pointer">
                      {faq.q}
                      <span className="text-gray-500 group-open:rotate-45 transition-transform text-xl">+</span>
                    </summary>
                    <p className="mt-3 text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-16 mb-8">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue text-white font-semibold hover:shadow-lg hover:shadow-accent-violet/30 transition-all"
              >
                Start Using Prompts — Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
