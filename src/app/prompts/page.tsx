import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categories, prompts } from "@/data/prompts";
import { Check, Lock, ArrowRight, Search } from "lucide-react";
import Link from "next/link";

export default function PromptsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Browse All <span className="gradient-text">Prompts</span>
            </h1>
            <p className="text-gray-400 mb-12 max-w-2xl">
              Explore {prompts.length}+ professionally crafted AI prompts across {categories.length} categories.
              Free prompts are fully accessible. Premium prompts require a one-time unlock.
            </p>

            {/* Category filter chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              <Link
                href="/prompts"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue text-white text-sm font-medium"
              >
                All ({prompts.length})
              </Link>
              {categories.map((cat) => {
                const count = prompts.filter((p) => p.category === cat.slug).length;
                return (
                  <Link
                    key={cat.slug}
                    href={`/prompts/${cat.slug}`}
                    className="px-4 py-2 rounded-lg glass glass-hover text-gray-400 text-sm font-medium capitalize"
                  >
                    {cat.name} ({count})
                  </Link>
                );
              })}
            </div>

            {/* Prompts grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {prompts.map((prompt) => (
                <Link
                  key={prompt.id}
                  href={`/prompts/${prompt.category}`}
                  className="group glass glass-hover rounded-2xl p-6 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-accent-violet/10 text-accent-violet capitalize">
                      {prompt.category.replace("-", " ")}
                    </span>
                    {prompt.isFree ? (
                      <span className="px-2 py-0.5 rounded text-xs bg-green-500/10 text-green-400 font-medium">
                        FREE
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-xs bg-amber-500/10 text-amber-400 font-medium flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        PREMIUM
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 group-hover:text-accent-violet transition-colors">
                    {prompt.title}
                  </h3>
                  <p className="text-sm text-gray-500 flex-1">{prompt.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {prompt.tags.slice(0, 4).map((tag) => (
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

            {/* CTA */}
            <div className="mt-16 glass rounded-2xl p-8 text-center glow">
              <h3 className="text-2xl font-bold mb-3">Unlock All {prompts.length}+ Prompts</h3>
              <p className="text-gray-400 mb-6">
                Get lifetime access to every prompt, plus weekly new additions.
              </p>
              <Link
                href="/pricing"
                className="btn-shine inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue text-white font-semibold hover:shadow-lg hover:shadow-accent-violet/30 transition-all"
              >
                Get Premium — $9.99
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
