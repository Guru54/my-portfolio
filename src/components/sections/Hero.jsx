import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import DotBackground from "../ui/DotBackground";
import { BADGES, CODE_LINES } from "../../data/constants";

function CodeEditor() {
  const [lines, setLines] = useState(0);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (lines < CODE_LINES.length) {
      const t = setTimeout(() => setLines(v => v + 1), lines === 0 ? 700 : 85 + Math.random() * 65);
      return () => clearTimeout(t);
    }
  }, [lines]);

  useEffect(() => {
    const t = setInterval(() => setBlink(v => !v), 520);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#0d1117] w-full">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161b22] border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
        <span className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-3 text-[11px] text-slate-500 font-mono tracking-wide">developer.js</span>
        <span className="ml-auto text-[11px] text-slate-600 font-mono">JavaScript</span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-7 min-h-[340px]">
        {CODE_LINES.slice(0, lines).map((line, i) => (
          <motion.div key={i} className="flex" initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.18 }}>
            <span className="select-none w-7 text-slate-600 text-right mr-5 flex-shrink-0 text-xs">{i + 1}</span>
            <span className={line.color || "text-slate-300"}>{line.text}</span>
            {i === lines - 1 && lines < CODE_LINES.length && (
              <span className={`ml-px inline-block w-[2px] h-[1em] bg-amber-400 align-middle ${blink ? "opacity-100" : "opacity-0"}`} />
            )}
          </motion.div>
        ))}
        {lines === CODE_LINES.length && (
          <div className="flex">
            <span className="select-none w-7 text-slate-600 text-right mr-5 text-xs">{CODE_LINES.length + 1}</span>
            <span className={`inline-block w-[2px] h-[1em] bg-amber-400 align-middle ${blink ? "opacity-100" : "opacity-0"}`} />
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-4 py-1.5 bg-[#161b22] border-t border-white/10 text-[11px] text-slate-600 font-mono">
        <span>⚡ JS</span>
        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> No errors</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-[#0d1117] flex items-center overflow-hidden">
      <DotBackground dark={true} />

      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="absolute top-[-100px] left-[-80px] w-[400px] h-[400px] rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[-60px] w-[360px] h-[360px] rounded-full bg-sky-500/8 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-12 py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-10 items-center">

        {/* LEFT */}
        <div className="flex flex-col gap-6">
          <motion.span initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Open to Internships
          </motion.span>

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.32, duration: 0.6 }} className="flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <img src="https://avatars.githubusercontent.com/u/94227684?v=4" alt="Gurudas" className="w-16 h-16 rounded-full object-cover border-2 border-amber-400/50" />
              <span className="absolute -bottom-1 -right-1 text-base">👨‍💻</span>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Hey there, I'm</p>
              <h2 className="text-white font-bold text-xl leading-tight font-serif">Gurudas Bhardwaj</h2>
            </div>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44, duration: 0.7 }}
            className="font-serif text-white leading-[1.1] tracking-tight font-bold"
            style={{ fontSize: "clamp(2.1rem,4.5vw,3.5rem)" }}>
            Full-Stack <span className="text-amber-400">Developer</span><br />& Problem Solver
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.58 }}
            className="text-slate-400 text-sm leading-relaxed max-w-md">
            I build scalable MERN applications and real-time systems that solve real-world problems.
            Currently mastering DSA and preparing for top tech internships.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex flex-wrap gap-2">
            {BADGES.map((b, i) => (
              <motion.span key={b} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.72 + i * 0.06 }}
                className="px-3 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-slate-300 hover:border-amber-400/40 hover:text-amber-300 transition-colors cursor-default">
                {b}
              </motion.span>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.86 }} className="flex flex-wrap gap-3">
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-white text-sm font-medium rounded-lg transition-colors">
              View Projects ↓
            </motion.button>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm border border-white/15 rounded-lg transition-colors">
              Contact Me
            </motion.button>
            <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="/resume.pdf" download
              className="px-6 py-2.5 text-sm text-slate-300 border border-white/10 hover:border-white/25 rounded-lg transition-colors">
              ⬇ Resume
            </motion.a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex items-center gap-5">
            {[["GitHub","#"],["LinkedIn","#"],["Twitter","#"]].map(([l, h]) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-amber-400 text-xs font-mono transition-colors">{l}</a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <CodeEditor />
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[["3+","Projects"],["MERN","Stack"],["∞","Learning"]].map(([num, label]) => (
              <div key={label} className="bg-white/5 border border-white/10 rounded-lg py-3 text-center">
                <div className="text-amber-400 font-bold text-lg">{num}</div>
                <div className="text-slate-500 text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <span className="text-slate-600 text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ scaleY: [1, 0.3, 1], opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 1.8, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-slate-500 to-transparent" />
      </div>
    </section>
  );
}