import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCategoryBySlug, getPromptsByCategory, categories } from "@/data/prompts";
import { Check, Lock, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export default function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const category = getCategoryBySlug(params.category);
  if (!category) notFound();

  const categoryPrompts = getPromptsByCategory(params.category);
  const Icon = category.icon;

  return (
    <>
      <Navbar />
      <main className="pt-24">
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Link
              href="/prompts"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              All Categories
            </Link>

            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${category.color}15` }}
              >
                <span className="text-2xl" style={{ color: category.color }}>
                  {category.name[0]}
                </span>
              </div>
              <div>
                <h1 className="text-4xl font-bold">{category.name} Prompts</h1>
                <p className="text-gray-400 mt-1">{category.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-12 text-sm text-gray-500">
              <span>{category.promptCount} total prompts</span>
              <span>|</span>
              <span>{categoryPrompts.filter((p) => p.isFree).length} free</span>
              <span>|</span>
              <span>{categoryPrompts.filter((p) => !p.isFree).length} premium</span>
            </div>

            {/* Prompts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categoryPrompts.map((prompt) => (
                <div
                  key={prompt.id}
                  className="glass glass-hover rounded-2xl p-6 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-3">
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
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {prompt.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">{prompt.description}</p>

                  {prompt.isFree ? (
                    <div className="bg-bg-card rounded-xl p-4 border border-white/5">
                      <pre className="text-xs text-gray-400 font-mono whitespace-pre-wrap leading-relaxed">
                        {prompt.content.slice(0, 300)}
                        {prompt.content.length > 300 ? "..." : ""}
                      </pre>
                    </div>
                  ) : (
                    <div className="bg-bg-card rounded-xl p-4 border border-white/5 relative overflow-hidden">
                      <pre className="text-xs text-gray-400 font-mono whitespace-pre-wrap leading-relaxed blur-locked">
                        {prompt.content.slice(0, 200)}
                      </pre>
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-bg-card via-bg-card/80 to-transparent">
                        <Link
                          href="/pricing"
                          className="px-4 py-2 rounded-lg bg-gradient-to-r from-accent-violet to-accent-blue text-white text-xs font-medium flex items-center gap-1.5"
                        >
                          <Lock className="w-3 h-3" />
                          Unlock to view
                        </Link>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {prompt.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-xs bg-white/5 text-gray-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-16 glass rounded-2xl p-8 text-center glow">
              <h3 className="text-2xl font-bold mb-3">
                Want All {category.name} Prompts?
              </h3>
              <p className="text-gray-400 mb-6">
                Unlock the entire {category.name} category plus all other categories with a one-time payment.
              </p>
              <Link
                href="/pricing"
                className="btn-shine inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue text-white font-semibold hover:shadow-lg hover:shadow-accent-violet/30 transition-all"
              >
                Unlock All — $9.99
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
