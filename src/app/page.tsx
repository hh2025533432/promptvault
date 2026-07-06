import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categories, prompts, getFreePrompts } from "@/data/prompts";
import {
  Sparkles, Lock, Check, ChevronDown, Star, Zap, ArrowRight,
  Megaphone, Code2, PenLine, Briefcase, Palette, GraduationCap, Share2,
  TrendingUp, Search, Users, Clock, Shield, Headphones, BarChart3,
} from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, any> = {
  Megaphone, Code2, PenLine, Briefcase, Zap, Palette, GraduationCap, Share2,
  TrendingUp, Search, Headphones, BarChart3,
};

export default function HomePage() {
  const freePrompts = getFreePrompts().slice(0, 6);

  return (
    <>
      <Navbar />
      <main>
        {/* ===== HERO ===== */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-glow-violet" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-accent-violet" />
              <span className="text-xs text-gray-400 font-medium">
                🆕 77 Expert Prompts | Updated Weekly | 12 Categories
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-up">
              Stop Guessing.
              <br />
              <span className="gradient-text">Start Earning.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-up delay-100">
              Copy-paste prompts tested on ChatGPT, Claude, and Gemini. Turn hours of
              trial-and-error into 30 seconds of copy, paste, and watching AI do exactly what you want.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up delay-200">
              <Link
                href="/pricing"
                className="btn-shine group relative px-8 py-3.5 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue text-white font-semibold text-base hover:shadow-2xl hover:shadow-accent-violet/30 transition-all w-full sm:w-auto"
              >
                <span className="flex items-center justify-center gap-2">
                  Unlock All 77 Prompts — $9.99
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link
                href="/prompts"
                className="px-8 py-3.5 rounded-xl glass glass-hover text-white font-medium text-base w-full sm:w-auto text-center"
              >
                Browse Free Prompts
              </Link>
            </div>

            {/* Prompt Preview Card */}
            <div className="max-w-3xl mx-auto animate-fade-up delay-300">
              <div className="glass rounded-2xl p-1 glow">
                <div className="bg-bg-card rounded-xl p-6 text-left">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                    <span className="text-xs text-gray-600 font-mono">promptvault.ai</span>
                  </div>
                  <pre className="text-sm text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">
{`You are an expert copywriter specializing in conversion
optimization. Write a complete landing page copy for [PRODUCT]
targeting [AUDIENCE].

Include:
1. Compelling headline (max 10 words)
2. Subheadline expanding on the benefit
3. Three key benefit sections with descriptions
4. Social proof section template
5. Three CTA variations (urgency, value, curiosity)`}
                    <span className="text-accent-violet/50">
{`
[...] 460+ more prompts unlock with Premium →`}
                    </span>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== STATS BAR ===== */}
        <section className="relative py-12 border-y border-white/5 bg-bg-surface/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Sparkles, label: "Expert Prompts", value: "77" },
                { icon: TrendingUp, label: "Weekly New Drops", value: "5+" },
                { icon: Star, label: "Prompt Quality", value: "4.9/5" },
                { icon: Clock, label: "Hours Saved Weekly", value: "10+" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <stat.icon className="w-5 h-5 text-accent-violet mx-auto mb-2" />
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CATEGORIES ===== */}
        <section id="categories" className="relative py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm text-accent-violet font-medium uppercase tracking-wider">
                Categories
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
                Prompts for Every Task
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                From marketing copy to system design, we've got you covered with
                professionally crafted prompts across 8 categories.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((cat) => {
                const Icon = iconMap[cat.icon];
                return (
                  <Link
                    key={cat.slug}
                    href={`/prompts/${cat.slug}`}
                    className="group glass glass-hover rounded-2xl p-6 transition-all"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${cat.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: cat.color }} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{cat.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">
                        {cat.promptCount} prompts
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===== FEATURED PROMPTS ===== */}
        <section className="relative py-24 bg-bg-surface/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-sm text-accent-violet font-medium uppercase tracking-wider">
                  Free Preview
                </span>
                <h2 className="text-4xl font-bold mt-3">
                  Try These Free Prompts
                </h2>
              </div>
              <Link
                href="/prompts"
                className="hidden md:flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {freePrompts.map((prompt) => (
                <Link
                  key={prompt.id}
                  href={`/prompts/${prompt.category}`}
                  className="group glass glass-hover rounded-2xl p-6 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-accent-violet/10 text-accent-violet capitalize">
                      {prompt.category.replace("-", " ")}
                    </span>
                    <span className="px-2 py-0.5 rounded text-xs bg-green-500/10 text-green-400 font-medium">
                      FREE
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 group-hover:text-accent-violet transition-colors">
                    {prompt.title}
                  </h3>
                  <p className="text-sm text-gray-500 flex-1">{prompt.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {prompt.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-xs bg-white/5 text-gray-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm text-accent-violet font-medium uppercase tracking-wider">
                How It Works
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
                Three Steps to Better AI
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Browse & Choose",
                  description: "Explore 77 prompts across 12 categories. Find the perfect one for your task.",
                  icon: Sparkles,
                },
                {
                  step: "02",
                  title: "Copy & Customize",
                  description: "Copy the prompt, fill in your variables, and paste into ChatGPT, Claude, or any AI.",
                  icon: Zap,
                },
                {
                  step: "03",
                  title: "Get Results",
                  description: "Get professional-quality output in seconds. Save hours every single week.",
                  icon: TrendingUp,
                },
              ].map((item) => (
                <div key={item.step} className="relative">
                  <div className="text-6xl font-bold text-white/5 absolute -top-4 -left-2">
                    {item.step}
                  </div>
                  <div className="relative glass rounded-2xl p-8">
                    <item.icon className="w-8 h-8 text-accent-violet mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PRICING ===== */}
        <section id="pricing" className="relative py-24 bg-bg-surface/30">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm text-accent-violet font-medium uppercase tracking-wider">
                Pricing
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
                Simple, One-Time Pricing
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                No subscriptions. No hidden fees. Pay once, access forever.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Free Tier */}
              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-semibold text-white mb-1">Starter</h3>
                <p className="text-sm text-gray-500 mb-6">Free forever</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">$0</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "40+ free prompts",
                    "All 8 categories",
                    "Basic search",
                    "Community access",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-gray-400">
                      <Check className="w-4 h-4 text-gray-600" />
                      {feature}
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

              {/* Premium Tier */}
              <div className="relative glass rounded-2xl p-8 glow-strong border-accent-violet/30">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-accent-violet to-accent-blue text-xs font-medium text-white">
                  MOST POPULAR
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">Premium</h3>
                <p className="text-sm text-gray-500 mb-6">One-time payment</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">$9.99</span>
                  <span className="text-sm text-gray-500 ml-2">lifetime access</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "All 77 premium prompts",
                    "Weekly new prompt drops",
                    "Advanced search & filters",
                    "Copy & customize tools",
                    "Priority support",
                    "Request custom prompts",
                    "Early access to new categories",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-accent-violet flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className="btn-shine block w-full text-center px-6 py-3 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue text-white font-semibold hover:shadow-lg hover:shadow-accent-violet/30 transition-all"
                >
                  Unlock All Prompts
                </Link>
              </div>
            </div>

            <p className="text-center text-xs text-gray-600 mt-6 flex items-center justify-center gap-2">
              <Shield className="w-3.5 h-3.5" />
              30-day money-back guarantee. No questions asked.
            </p>
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm text-accent-violet font-medium uppercase tracking-wider">
                Testimonials
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
                Loved by 12,000+ Creators
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "Sarah Mitchell",
                  role: "Marketing Director",
                  avatar: "SM",
                  content: "PromptVault paid for itself in the first hour. The landing page copy prompt alone generated $40K in new revenue for our agency.",
                  rating: 5,
                },
                {
                  name: "James Chen",
                  role: "Full-Stack Developer",
                  avatar: "JC",
                  content: "The code review prompts are scary good. Caught security issues I completely missed. This is now part of my PR review process.",
                  rating: 5,
                },
                {
                  name: "Emily Rodriguez",
                  role: "Content Creator",
                  avatar: "ER",
                  content: "I was spending 3+ hours writing blog posts. Now it takes 20 minutes with PromptVault. The SEO outline prompt is worth 100x the price.",
                  rating: 5,
                },
              ].map((t, i) => (
                <div key={i} className="glass glass-hover rounded-2xl p-8">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-accent-violet text-accent-violet" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">"{t.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-violet to-accent-blue flex items-center justify-center text-sm font-bold text-white">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{t.name}</div>
                      <div className="text-xs text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section id="faq" className="relative py-24 bg-bg-surface/30">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm text-accent-violet font-medium uppercase tracking-wider">
                FAQ
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3">
                Questions & Answers
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "What AI tools do these prompts work with?",
                  a: "Our prompts work with ChatGPT, Claude, Gemini, and virtually any AI assistant. They're designed to be model-agnostic and optimized for the best results across platforms.",
                },
                {
                  q: "How often are new prompts added?",
                  a: "We add 10-15 new prompts every week based on user requests and emerging trends. Premium members get access to all new prompts automatically.",
                },
                {
                  q: "Is this a subscription?",
                  a: "No! Premium is a one-time payment of $9.99 for lifetime access. You pay once and get access to all current and future prompts forever.",
                },
                {
                  q: "Can I request specific prompts?",
                  a: "Yes! Premium members can request custom prompts, and we'll create and add them to the library within 48 hours.",
                },
                {
                  q: "What if I'm not satisfied?",
                  a: "We offer a 30-day, no-questions-asked money-back guarantee. If PromptVault doesn't save you time, we'll refund you immediately.",
                },
                {
                  q: "Can I use the outputs commercially?",
                  a: "Absolutely. Everything you generate using our prompts is 100% yours to use commercially. No restrictions, no royalties.",
                },
              ].map((faq, i) => (
                <details
                  key={i}
                  className="group glass rounded-xl px-6 py-4 cursor-pointer"
                >
                  <summary className="flex items-center justify-between text-white font-medium list-none">
                    {faq.q}
                    <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-3 text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FINAL CTA ===== */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-glow-violet" />
          <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <Lock className="w-12 h-12 text-accent-violet mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to 10x Your
              <br />
              <span className="gradient-text">AI Productivity?</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
              Join 12,000+ professionals who save 10+ hours every week with PromptVault.
              One payment. Lifetime access. Zero regrets.
            </p>
            <Link
              href="/pricing"
              className="btn-shine inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue text-white font-semibold text-lg hover:shadow-2xl hover:shadow-accent-violet/40 transition-all"
            >
              Get Lifetime Access — $9.99
              <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-xs text-gray-600 mt-4">
              30-day money-back guarantee
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
