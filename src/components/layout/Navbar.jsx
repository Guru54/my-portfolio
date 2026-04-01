import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const NAV_LINKS = ["Home", "About", "Projects", "Skills", "Contact"];

export default function Navbar({ dark, toggleDark }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -62, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-[100] flex items-center justify-between h-[62px] px-6 lg:px-10 border-b transition-all duration-300
        ${scrolled
          ? "bg-white/90 dark:bg-[#0d1117]/90 backdrop-blur-xl border-gray-200 dark:border-white/10 shadow-sm"
          : "bg-white/80 dark:bg-[#0d1117]/80 backdrop-blur-md border-gray-100 dark:border-white/5"}`}
    >
      {/* Logo */}
      <div className="font-serif text-lg font-bold text-gray-900 dark:text-white">
        THE <span className="text-amber-500">BLOG</span>
      </div>

      {/* Links */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {NAV_LINKS.map((l, i) => (
          <motion.li key={l}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i + 0.2 }}>
            <a href={`#${l.toLowerCase()}`}
              className="text-[11px] font-medium tracking-[0.1em] uppercase text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors">
              {l}
            </a>
          </motion.li>
        ))}
      </ul>

      {/* Right */}
      <div className="flex items-center gap-3">
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }}
          className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full border border-green-500/30 bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-green" />
          Open to Internships
        </motion.span>
        <button onClick={toggleDark}
          className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-sm">
          {dark ? "☀️" : "🌙"}
        </button>
      </div>
    </motion.nav>
  );
}