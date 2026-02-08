"use client";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-black/40 backdrop-blur-xl">
      {/* Decorative Top Gradient Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-rose-500 to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent mb-4">
              SAFEHAVEN
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Dedicated to ending domestic violence through awareness, education, and immediate support systems. You are not alone.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Navigation</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link href="/" className="hover:text-rose-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-rose-400 transition-colors">About Mission</Link></li>
              <li><Link href="/info" className="hover:text-rose-400 transition-colors">Resources</Link></li>
              <li><Link href="/contact" className="hover:text-rose-400 transition-colors">Get Help</Link></li>
            </ul>
          </div>

          {/* Emergency Info Box (Poly-featured design) */}
          <div className="bg-gradient-to-br from-rose-500/10 to-purple-500/10 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
            <h4 className="text-rose-400 font-bold mb-3">Emergency?</h4>
            <p className="text-xs text-slate-300 mb-4">If you are in immediate danger, please call your local emergency services or our 24/7 hotline.</p>
            <span className="text-lg font-mono font-bold text-white tracking-widest">
              0800-SAFE-99
            </span>
          </div>

          {/* Newsletter / Contact Hint */}
          <div>
            <h4 className="text-white font-semibold mb-6">Connect</h4>
            <p className="text-slate-400 text-sm mb-4">Follow our journey on social media to stay updated on community workshops.</p>
            <div className="flex gap-4">
              {/* Subtle Social Icons placeholders */}
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-rose-500/20 transition-all cursor-pointer">
                <span className="text-[10px]">YT</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-rose-500/20 transition-all cursor-pointer">
                <span className="text-[10px]">FB</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-rose-500/20 transition-all cursor-pointer">
                <span className="text-[10px]">GH</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © {currentYear} SafeHaven Awareness Project. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}