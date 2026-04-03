import { motion } from "framer-motion";
import useReveal from "../../hooks/useReveal";
import { fadeUp } from "../../utils/animations";
import SectionHeader from "../ui/SectionHeader";
import { SKILLS, SKILL_BARS } from "../../data/skills";

export default function Skills() {
  const { ref, inView } = useReveal();
  return (
    <section id="skills" ref={ref} className="py-20 bg-white dark:bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">

        <motion.div variants={fadeUp} custom={0} initial="hidden" animate={inView ? "show" : "hidden"}>
          <SectionHeader title="Tech Stack" sub="Skills" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(SKILLS).map(([group, items], i) => (
            <motion.div key={group} variants={fadeUp} custom={0.07 * i} initial="hidden" animate={inView ? "show" : "hidden"}
              whileHover={{ y: -3 }}
              className="p-5 rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-[#161b22] transition-transform">
              <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-amber-500 mb-3">{group}</p>
              <div className="flex flex-wrap gap-1.5">
                {items.map(skill => (
                  <motion.span key={skill} whileHover={{ scale: 1.08 }}
                    className="text-xs px-2.5 py-1 rounded-full bg-white dark:bg-white/8 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-slate-300 cursor-default">
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} custom={0.3} initial="hidden" animate={inView ? "show" : "hidden"} className="mt-10">
          <p className="text-xs font-medium text-gray-400 dark:text-slate-500 mb-5 uppercase tracking-wider">Proficiency</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILL_BARS.map(({ name, pct }) => (
              <div key={name} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-700 dark:text-slate-300 font-medium">{name}</span>
                  <span className="text-gray-400 dark:text-slate-500">{pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden">
                  <motion.div className="h-full rounded-full bg-amber-500"
                    initial={{ width: 0 }} animate={inView ? { width: `${pct}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}