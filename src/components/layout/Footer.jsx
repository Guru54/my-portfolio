import { motion } from "framer-motion";
import { SOCIALS } from "../../data/constants";

const NAV_LINKS = [
  { label: "Home",     href: "#home"     },
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills"   },
  { label: "Contact",  href: "#contact"  },
];

const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

export default function Footer() {
  return (
    <footer className="relative bg-white dark:bg-[#0a0e17] border-t border-amber-500/30 overflow-hidden">

      {/* ── Ambient glow ── */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40
                      bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />

      {/* ── Top amber line ── */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

      <div className="max-w-5xl mx-auto px-6 lg:px-10 pt-12 pb-8 relative z-10">

        {/* ── Main row ── */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-10">

          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-xs">
            <p
              className="text-slate-800 dark:text-white text-xl leading-none"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Gurudas
              <span className="text-amber-500 italic"> Bhardwaj</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 leading-relaxed">
              Frontend developer crafting thoughtful digital experiences.
              Open to internships &amp; collaborations.
            </p>
            {/* Availability dot */}
            <div className="flex items-center gap-2 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[11px] text-green-500/70 tracking-wide">
                Open to work
              </span>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-1">
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-600 mb-2">
              Navigate
            </p>
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-xs text-slate-500 hover:text-amber-400 transition-colors duration-200 w-fit"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-600">
              Follow along
            </p>
            <div className="flex gap-3">
              {SOCIALS.map(({ icon: Icon, href, full }) => (
                <motion.a
                  key={full}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  title={full}
                  whileHover={{ scale: 1.12, backgroundColor: "rgba(245,158,11,0.15)" }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/8
                             flex items-center justify-center text-base text-slate-600 dark:text-white/60
                             hover:text-amber-500 dark:hover:text-amber-400 hover:border-amber-500/30 transition-colors duration-200"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="h-px bg-black/10 dark:bg-white/5 mb-6" />

        {/* ── Bottom row ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-slate-600">
            © 2025 Gurudas Bhardwaj · Built with{" "}
            <span className="text-slate-500">React</span> &amp;{" "}
            <span className="text-slate-500">Framer Motion</span>
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 text-[11px] text-slate-600
                       hover:text-amber-400 transition-colors duration-200 group"
          >
            <span>Back to top</span>
            <span className="text-base leading-none group-hover:-translate-y-0.5 transition-transform duration-200">
              ↑
            </span>
          </motion.button>
        </div>

      </div>
    </footer>
  );
}