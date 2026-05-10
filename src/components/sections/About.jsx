import { motion } from "framer-motion";
import useReveal from "../../hooks/useReveal";
import { fadeUp, fadeRight } from "../../utils/animations";
import SectionHeader from "../ui/SectionHeader";

const QUICK_FACTS = [
  { icon: "🎓", label: "Education", val: "B.Tech CS" },
  { icon: "📍", label: "Location",  val: "India" },
  { icon: "💼", label: "Status",    val: "Open to Internships" },
  { icon: "🌐", label: "Preferred", val: "Remote / On-site" },
];

const PARAS = [
  "I'm a CS student who got genuinely hooked on one question: why do systems fail? Not in a pessimistic way — I just think the failure modes tell you more about how something works than the happy path ever does. That curiosity is what pulled me into backend systems, real-time architectures, and DSA.",
  "I build full-stack apps with the MERN stack. Most of my interest lives on the backend — the part where distributed state gets legitimately hard and tradeoffs actually matter. But I also care about how things look and feel. Enough to redo a UI if it feels slightly off, even when it technically works.",
  "When I'm not coding, I'm reading about space, new tech, philosophy, or whatever book I picked up recently. I play chess, follow Marvel, game occasionally, and spend way too much time thinking about questions that don't have clean answers. Turns out that's not so different from debugging a system at 2am.",
];

export default function About() {
  const { ref, inView } = useReveal();

  return (
    <section id="about" ref={ref} className="py-20 bg-white dark:bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">

        <motion.div variants={fadeUp} custom={0} initial="hidden" animate={inView ? "show" : "hidden"}>
          <SectionHeader title="My Story" sub="About Me" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

          {/* Text + quick facts */}
          <div className="lg:col-span-3 space-y-4">
            {PARAS.map((p, i) => (
              <motion.p key={i} variants={fadeUp} custom={0.1 + i * 0.1} initial="hidden" animate={inView ? "show" : "hidden"}
                className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed">
                {p}
              </motion.p>
            ))}

            <motion.div variants={fadeUp} custom={0.4} initial="hidden" animate={inView ? "show" : "hidden"}
              className="grid grid-cols-2 gap-3 mt-6">
              {QUICK_FACTS.map(({ icon, label, val }) => (
                <div key={label} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
                  <span className="text-xl">{icon}</span>
                  <div>
                    <p className="text-[10px] text-gray-400 dark:text-slate-500 uppercase tracking-wider">{label}</p>
                    <p className="text-sm font-medium text-gray-800 dark:text-slate-200">{val}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Avatar card */}
          <motion.div variants={fadeRight} custom={0.2} initial="hidden" animate={inView ? "show" : "hidden"}
            className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-[#161b22] p-6 text-center">
              <div className="relative inline-block mb-4">
                <img src="https://avatars.githubusercontent.com/u/94227684?v=4" alt="Gurudas"
                  className="w-28 h-28 rounded-full object-cover border-4 border-amber-400/40 mx-auto" />
                <span className="absolute bottom-0 right-0 text-2xl">🚀</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-gray-900 dark:text-white">Gurudas Bhardwaj</h3>
              <p className="text-sm text-gray-500 dark:text-slate-400 mt-1 italic">Full-Stack Developer</p>
              <div className="mt-4 space-y-2 text-xs text-gray-500 dark:text-slate-500">
                {[["Experience","1+ Year"],["Projects","10+"],["Availability","Open"]].map(([k, v], i) => (
                  <div key={k} className={`flex justify-between py-1 ${i < 2 ? "border-b border-gray-100 dark:border-white/10" : ""}`}>
                    <span>{k}</span>
                    <span className={`font-medium ${k === "Availability" ? "text-green-600 dark:text-green-400" : "text-gray-800 dark:text-slate-300"}`}>{v}</span>
                  </div>
                ))}
              </div>
              <a href="/resume.pdf" download
                className="mt-5 flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-white text-xs font-medium transition-colors">
                ⬇ Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}