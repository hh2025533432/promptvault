"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { hasAccess, getLicense, deactivateLicense, getDownloadFilename } from "@/lib/license";
import { prompts, categories } from "@/data/prompts";
import type { Prompt } from "@/data/prompts";
import {
  Search, Copy, Check, Download, Sparkles, Zap, BookOpen, Filter,
  Clock, Shield, Star, ArrowRight, X, ChevronDown, LogOut, Code,
  Menu, Grid3X3, List, FileJson, FileText, FolderOpen, Tag, ExternalLink,
} from "lucide-react";

type ViewMode = "grid" | "list";

export default function DashboardPage() {
  const router = useRouter();
  const license = getLicense();
  const [accessChecked, setAccessChecked] = useState(false);

  // Redirect if no access
  useEffect(() => {
    if (!hasAccess()) {
      router.replace("/access");
    } else {
      setAccessChecked(true);
    }
  }, [router]);

  // State
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(true);
  const [guideStep, setGuideStep] = useState(0);

  // Filtered prompts
  const filteredPrompts = useMemo(() => {
    let result = [...prompts];
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [searchQuery, activeCategory]);

  // Copy prompt to clipboard
  const copyPrompt = async (prompt: Prompt) => {
    try {
      await navigator.clipboard.writeText(prompt.content);
      setCopiedId(prompt.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback for older browsers
      const ta = document.createElement("textarea");
      ta.value = prompt.content;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedId(prompt.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  // Download all as JSON
  const downloadJSON = () => {
    const data = JSON.stringify(filteredPrompts.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      description: p.description,
      content: p.content,
      tags: p.tags,
      useCase: p.useCase,
      bestFor: p.bestFor,
    })), null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = getDownloadFilename("promptvault_prompts", "json");
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download all as Markdown
  const downloadMD = () => {
    let md = "# PromptVault — Complete Prompt Library\n\n";
    md += `Exported: ${new Date().toLocaleDateString()}\n`;
    md += `Total prompts: ${filteredPrompts.length}\n\n---\n\n`;

    const catMap = new Map<string, Prompt[]>();
    filteredPrompts.forEach((p) => {
      if (!catMap.has(p.category)) catMap.set(p.category, []);
      catMap.get(p.category)!.push(p);
    });

    catMap.forEach((catPrompts, catSlug) => {
      const catName = categories.find((c) => c.slug === catSlug)?.name || catSlug;
      md += `## ${catName}\n\n`;
      catPrompts.forEach((p) => {
        md += `### ${p.title}\n\n`;
        md += `**Best for:** ${p.bestFor || "All Models"}  \n`;
        md += `**Tags:** ${p.tags.join(", ")}  \n`;
        md += `**Use case:** ${p.useCase}\n\n`;
        md += "```\n" + p.content + "\n```\n\n";
        md += "---\n\n";
      });
    });

    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = getDownloadFilename("promptvault_prompts", "md");
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLogout = () => {
    deactivateLicense();
    router.push("/");
  };

  if (!accessChecked) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-10 h-10 text-accent-violet mx-auto mb-4 animate-pulse" />
          <p className="text-gray-400">Checking access...</p>
        </div>
      </div>
    );
  }

  const guideSteps = [
    {
      icon: Search,
      title: "Search & Filter",
      desc: "Use the search bar to find prompts by keyword. Filter by category to narrow down results.",
    },
    {
      icon: Copy,
      title: "One-Click Copy",
      desc: "Click the copy button on any prompt to copy it to your clipboard. Paste directly into ChatGPT, Claude, or Gemini.",
    },
    {
      icon: Download,
      title: "Bulk Download",
      desc: "Download all prompts as JSON (for tools) or Markdown (for reading). Filter first to download specific categories.",
    },
    {
      icon: Zap,
      title: "Paste & Get Results",
      desc: "Paste the prompt into your AI tool, replace [PLACEHOLDERS] with your specifics, and get professional results instantly.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* ===== Header ===== */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">
                Your <span className="gradient-text">Prompt Library</span>
              </h1>
              <p className="text-gray-500 mt-1 text-sm">
                All 77 prompts unlocked • Lifetime access
                {license?.activatedAt && ` • Activated ${new Date(license.activatedAt).toLocaleDateString()}`}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg glass glass-hover text-sm text-gray-400 hover:text-white transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </button>
            </div>
          </div>

          {/* ===== Getting Started Guide ===== */}
          {showGuide && (
            <div className="glass rounded-2xl p-6 mb-8 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setShowGuide(false)}
                  className="w-8 h-8 rounded-lg glass glass-hover flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent-violet/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-accent-violet" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Getting Started Guide</h3>
                  <p className="text-sm text-gray-500">4 steps to master your prompts</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {guideSteps.map((step, i) => (
                  <button
                    key={i}
                    onClick={() => setGuideStep(i)}
                    className={`text-left p-4 rounded-xl transition-all ${
                      guideStep === i
                        ? "bg-accent-violet/10 border border-accent-violet/30"
                        : "bg-white/5 border border-white/5 hover:bg-white/10"
                    }`}
                  >
                    <step.icon className={`w-5 h-5 mb-2 ${guideStep === i ? "text-accent-violet" : "text-gray-500"}`} />
                    <div className="text-sm font-medium text-white mb-0.5">{step.title}</div>
                    <div className="text-xs text-gray-500">{step.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ===== Search & Filters ===== */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by keyword, tag, or category..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-bg-card border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-accent-violet/50 focus:ring-1 focus:ring-accent-violet/20 transition-all text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded flex items-center justify-center hover:bg-white/10"
                >
                  <X className="w-3.5 h-3.5 text-gray-500" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={downloadJSON} className="flex items-center gap-2 px-4 py-3 rounded-xl glass glass-hover text-sm text-gray-300 hover:text-white transition-colors">
                <FileJson className="w-4 h-4" />
                <span className="hidden md:inline">JSON</span>
              </button>
              <button onClick={downloadMD} className="flex items-center gap-2 px-4 py-3 rounded-xl glass glass-hover text-sm text-gray-300 hover:text-white transition-colors">
                <FileText className="w-4 h-4" />
                <span className="hidden md:inline">Markdown</span>
              </button>
              <div className="flex items-center rounded-xl glass overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-3 ${viewMode === "grid" ? "bg-accent-violet/20 text-accent-violet" : "text-gray-500 hover:text-white"} transition-colors`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-3 ${viewMode === "list" ? "bg-accent-violet/20 text-accent-violet" : "text-gray-500 hover:text-white"} transition-colors`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Category filter chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeCategory === "all"
                  ? "bg-gradient-to-r from-accent-violet to-accent-blue text-white"
                  : "glass glass-hover text-gray-400"
              }`}
            >
              All ({prompts.length})
            </button>
            {categories.map((cat) => {
              const count = prompts.filter((p) => p.category === cat.slug).length;
              return (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(activeCategory === cat.slug ? "all" : cat.slug)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                    activeCategory === cat.slug
                      ? "bg-accent-violet/20 border border-accent-violet/30 text-white"
                      : "glass glass-hover text-gray-400"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Results count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500">
              Showing <span className="text-white font-medium">{filteredPrompts.length}</span> prompts
              {activeCategory !== "all" && (
                <> in <span className="text-accent-violet capitalize">{categories.find(c => c.slug === activeCategory)?.name}</span></>
              )}
              {searchQuery && <> matching <span className="text-white">"{searchQuery}"</span></>}
            </p>
          </div>

          {/* ===== Prompts Display ===== */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-12">
              {filteredPrompts.map((prompt) => (
                <div key={prompt.id} className="glass glass-hover rounded-2xl p-6 flex flex-col group">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-accent-violet/10 text-accent-violet capitalize">
                      {prompt.category.replace("-", " ")}
                    </span>
                    <div className="flex items-center gap-1">
                      {prompt.bestFor && (
                        <span className="px-2 py-0.5 rounded text-xs bg-green-500/10 text-green-400 font-medium">
                          {prompt.bestFor}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-white mb-1.5">{prompt.title}</h3>
                  <p className="text-sm text-gray-500 mb-3 flex-1">{prompt.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {prompt.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded text-xs bg-white/5 text-gray-500">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Use case */}
                  <div className="bg-bg-card rounded-xl p-3 mb-3 border border-white/5">
                    <p className="text-xs text-gray-300 font-mono leading-relaxed line-clamp-3">
                      {prompt.content.slice(0, 200)}...
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                    <button
                      onClick={() => copyPrompt(prompt)}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                        copiedId === prompt.id
                          ? "bg-green-500/10 border border-green-500/30 text-green-400"
                          : "bg-accent-violet/10 border border-accent-violet/20 text-accent-violet hover:bg-accent-violet/20"
                      }`}
                    >
                      {copiedId === prompt.id ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy Prompt
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="space-y-3 mb-12">
              {filteredPrompts.map((prompt) => (
                <div key={prompt.id} className="glass glass-hover rounded-2xl p-5 flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-accent-violet/10 text-accent-violet capitalize">
                        {prompt.category.replace("-", " ")}
                      </span>
                      {prompt.bestFor && (
                        <span className="px-2 py-0.5 rounded text-xs bg-green-500/10 text-green-400">
                          {prompt.bestFor}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-white mb-1">{prompt.title}</h3>
                    <p className="text-sm text-gray-500">{prompt.description}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {prompt.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded text-xs bg-white/5 text-gray-500">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => copyPrompt(prompt)}
                    className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                      copiedId === prompt.id
                        ? "bg-green-500/10 border border-green-500/30 text-green-400"
                        : "bg-accent-violet/10 border border-accent-violet/20 text-accent-violet hover:bg-accent-violet/20"
                    }`}
                  >
                    {copiedId === prompt.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {filteredPrompts.length === 0 && (
            <div className="text-center py-20">
              <Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No prompts found</h3>
              <p className="text-gray-500 mb-4">Try a different search term or category</p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                className="px-6 py-2.5 rounded-xl glass glass-hover text-white text-sm"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
