import { motion } from "framer-motion";
import useReveal from "../../hooks/useReveal";
import { fadeUp, fadeLeft } from "../../utils/animations";
import SectionHeader from "../ui/SectionHeader";
import { STEPS } from "../../data/constants";

export default function Process() {
  const { ref, inView } = useReveal();
  return (
    <section ref={ref} className="py-20 bg-gray-50 dark:bg-[#0a0f1a]">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">

        <motion.div variants={fadeUp} custom={0} initial="hidden" animate={inView ? "show" : "hidden"}>
          <SectionHeader title="My Approach" sub="Process" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {STEPS.map((s, i) => (
            <motion.div key={s.n} variants={fadeLeft} custom={0.1 * i} initial="hidden" animate={inView ? "show" : "hidden"}
              whileHover={{ x: 4 }}
              className="flex items-start gap-4 p-5 rounded-xl border border-gray-100 dark:border-white/10 bg-white dark:bg-[#161b22]">
              <motion.div whileHover={{ scale: 1.15, rotate: 8 }} transition={{ type: "spring", stiffness: 300 }}
                className="w-10 h-10 rounded-full bg-amber-500 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                {s.n}
              </motion.div>
              <div>
                <h4 className="font-serif text-base font-bold text-gray-900 dark:text-white">{s.title}</h4>
                <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5 leading-relaxed">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}