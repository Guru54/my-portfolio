import { motion } from "framer-motion";
import { SOCIALS } from "../../data/constants";

export default function Footer() {
  return (
    <footer className="bg-[#0d1117] border-t-2 border-amber-500 py-10 text-center">
      <p className="text-[11px] tracking-[0.15em] uppercase text-slate-600 italic mb-5">
        Follow along with me
      </p>
      <div className="flex gap-6 justify-center mb-6">
        {SOCIALS.map(({ label, href, full }) => (
          <motion.a key={label} href={href} target="_blank" rel="noreferrer" title={full}
            whileHover={{ scale: 1.15, backgroundColor: "#c9843a" }} whileTap={{ scale: 0.9 }}
            className="w-9 h-9 rounded-full bg-white/8 border border-white/10 flex items-center justify-center text-[11px] font-mono text-white hover:border-amber-500 transition-all">
            {label}
          </motion.a>
        ))}
      </div>
      <p className="text-[11px] text-slate-600">
        © 2025 Gurudas Bhardwaj · Built with React & Framer Motion
      </p>
    </footer>
  );
}