import Link from "next/link";
import { Lock, Twitter, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg-surface/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-violet to-accent-blue flex items-center justify-center">
                <Lock className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">
                Prompt<span className="gradient-text">Vault</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 max-w-xs">
              The ultimate library of professionally crafted AI prompts. Save 10+ hours every week with prompts that actually work.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-lg glass glass-hover flex items-center justify-center"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 text-gray-400" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg glass glass-hover flex items-center justify-center"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4 text-gray-400" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-3">
              <li><Link href="/prompts" className="text-sm text-gray-500 hover:text-white transition-colors">Browse Prompts</Link></li>
              <li><Link href="/pricing" className="text-sm text-gray-500 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/#categories" className="text-sm text-gray-500 hover:text-white transition-colors">Categories</Link></li>
              <li><Link href="/#faq" className="text-sm text-gray-500 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Refund Policy</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            (c) 2026 PromptVault. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Crafted for creators, by creators.
          </p>
        </div>
      </div>
    </footer>
  );
}
