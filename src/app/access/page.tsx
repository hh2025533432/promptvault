"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Shield, Zap, Sparkles, ArrowRight, Loader2, Key, AlertCircle } from "lucide-react";
import { activateLicense, hasAccess, getLicenseFromURL } from "@/lib/license";

export default function AccessPage() {
  const router = useRouter();
  const [licenseKey, setLicenseKey] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [autoDetected, setAutoDetected] = useState(false);

  // Auto-detect license from Gumroad redirect URL
  useEffect(() => {
    if (hasAccess()) {
      router.replace("/dashboard");
      return;
    }
    const urlLicense = getLicenseFromURL();
    if (urlLicense) {
      setLicenseKey(urlLicense);
      setAutoDetected(true);
    }
  }, [router]);

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!licenseKey.trim()) {
      setError("Please enter your license key.");
      return;
    }

    setLoading(true);

    // Simulate verification delay for UX
    await new Promise((r) => setTimeout(r, 800));

    const success = activateLicense(licenseKey.trim(), email.trim() || undefined);
    if (success) {
      router.push("/dashboard");
    } else {
      setError("Invalid license key. Please check and try again.");
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <main className="pt-24">
        <section className="py-16">
          <div className="max-w-2xl mx-auto px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-10">
              {autoDetected && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-6 animate-fade-in">
                  <Check className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-xs text-green-400 font-medium">
                    Purchase detected! Almost there...
                  </span>
                </div>
              )}
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Activate Your <span className="gradient-text">License</span>
              </h1>
              <p className="text-gray-400 max-w-lg mx-auto">
                Enter the license key from your Gumroad receipt to unlock all 77 premium prompts.
                {autoDetected && " We've auto-filled it for you."}
              </p>
            </div>

            {/* Form card */}
            <div className="glass rounded-2xl p-8 glow mb-8">
              <form onSubmit={handleActivate} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    License Key
                  </label>
                  <div className="relative">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      value={licenseKey}
                      onChange={(e) => setLicenseKey(e.target.value)}
                      placeholder="e.g. PV-XXXX-XXXX-XXXX"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-bg-card border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet/30 transition-all font-mono text-sm"
                      autoFocus
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email (optional — for receipt matching)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="same email used on Gumroad"
                    className="w-full px-4 py-3.5 rounded-xl bg-bg-card border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet/30 transition-all text-sm"
                  />
                </div>

                {error && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20">
                    <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <p className="text-sm text-red-400">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-shine w-full px-6 py-4 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue text-white font-semibold text-base hover:shadow-2xl hover:shadow-accent-violet/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      Activate & Unlock All 77 Prompts
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
              {[
                { icon: Shield, label: "Secure verification" },
                { icon: Zap, label: "Instant access" },
                { icon: Sparkles, label: "Lifetime updates" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-xs text-gray-500">
                  <item.icon className="w-3.5 h-3.5 text-accent-violet" />
                  {item.label}
                </div>
              ))}
            </div>

            {/* Help text */}
            <div className="text-center space-y-3">
              <p className="text-sm text-gray-500">
                Don't have a license yet?{" "}
                <Link href="/pricing" className="text-accent-violet hover:underline">
                  Get one for $9.99 lifetime →
                </Link>
              </p>
              <p className="text-xs text-gray-600">
                License key is in your Gumroad email receipt. Lost it?{" "}
                <a href="mailto:support@promptvault.ai" className="text-gray-500 hover:text-white transition-colors underline">
                  Contact support
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
