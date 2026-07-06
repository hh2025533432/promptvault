"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Lock, Menu, X, Sparkles, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { hasAccess } from "@/lib/license";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    setIsLoggedIn(hasAccess());
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/prompts", label: "Browse" },
    { href: "/#categories", label: "Categories" },
    { href: "/pricing", label: "Pricing" },
    { href: "/#faq", label: "FAQ" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-bg/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-violet to-accent-blue flex items-center justify-center">
              <Lock className="w-4 h-4 text-white" />
            </div>
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent-violet to-accent-blue blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            Prompt<span className="gradient-text">Vault</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link
                href="/pricing"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Upgrade
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/access"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/pricing"
                className="btn-shine relative px-5 py-2 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue text-white text-sm font-medium hover:shadow-lg hover:shadow-accent-violet/30 transition-all"
              >
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Unlock All
                </span>
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-bg/95 backdrop-blur-xl border-b border-white/5">
          <div className="px-6 py-4 space-y-3">
            {isLoggedIn && (
              <Link
                href="/dashboard"
                className="flex items-center gap-2 text-sm text-accent-violet font-medium"
                onClick={() => setMobileOpen(false)}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
            )}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm text-gray-400 hover:text-white transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={isLoggedIn ? "/dashboard" : "/pricing"}
              className="block w-full text-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue text-white text-sm font-medium"
              onClick={() => setMobileOpen(false)}
            >
              {isLoggedIn ? "Go to Dashboard" : "Unlock All Prompts"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
