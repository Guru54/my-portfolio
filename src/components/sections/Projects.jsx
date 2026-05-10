import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useReveal from "../../hooks/useReveal";
import { fadeUp } from "../../utils/animations";
import { PROJECTS } from "../../data/projects";

const ALL_CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

function ProjectCard({ p, i }) {
  const { ref, inView } = useReveal();
  return (
    <motion.div ref={ref} variants={fadeUp} custom={i * 0.08} initial="hidden" animate={inView ? "show" : "hidden"}
      layout whileHover={{ y: -8, boxShadow: "0 24px 64px rgba(0,0,0,0.13)" }}
      className="group relative rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10
        bg-gradient-to-br from-white to-gray-50 dark:from-[#161b22] dark:to-[#0d1117]
        shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">

      <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.04] bg-gradient-to-r from-amber-500 to-sky-500 transition-opacity duration-300 pointer-events-none" />

      {p.featured && (
        <div className="absolute top-3 right-3 z-20">
          <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-600 dark:text-amber-400">
            ⭐ Featured
          </span>
        </div>
      )}

 {/* Naya code — image with overlay */}
<div className="relative overflow-hidden h-44">
  {p.image ? (
    <>
      <img
        src={p.image}
        alt={p.title}
        style={{ animationDelay: `${i * -2}s` }}  
        className="w-full h-full object-cover
          [animation:kenBurns_12s_ease-in-out_infinite]
          group-hover:[animation-play-state:paused]"   
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
    </>
  ) : (
    <div className={`w-full h-full bg-gradient-to-br ${p.cardBg} flex items-center justify-center`}>
      <motion.span className="text-5xl"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3 + i * 0.4, repeat: Infinity }}>
        {p.icon}
      </motion.span>
    </div>
  )}

  {/* ⭐ Featured — bada, top-left
  {p.featured && (
    <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5
      px-2.5 py-1.5 rounded-lg backdrop-blur-md
      bg-amber-500/20 border border-amber-500/50">
      <span className="text-sm leading-none">⭐</span>
      <span className="text-xs font-semibold text-amber-400 tracking-wide">Featured</span>
    </div>
  )} */}

  {/* Category — top-right */}
  <span className="absolute top-3 left-3 z-20 text-[10px] font-semibold px-2.5 py-1
    rounded-full bg-black/45 border border-white/20 text-white/90 backdrop-blur-sm">
    {p.category}
  </span>

  {/* Icon — bottom-left */}
  {p.image && (
    <motion.span
      className="absolute bottom-2.5 left-3 z-20 text-2xl drop-shadow-lg"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3 + i * 0.4, repeat: Infinity }}>
      {p.icon}
    </motion.span>
  )}
</div>

      <div className="relative z-10 p-6 flex flex-col gap-4 flex-1">
        <div>
          <h3 className="font-serif text-lg font-bold text-gray-900 dark:text-white mb-1 leading-tight">{p.title}</h3>
          <p className="text-xs text-amber-600 dark:text-amber-400 font-medium uppercase tracking-wider">{p.subtitle}</p>
        </div>
        <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed line-clamp-3 flex-1">{p.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {p.tags.slice(0, 3).map(t => (
            <span key={t} className="text-[11px] px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-white/8 text-gray-700 dark:text-slate-300 font-medium border border-gray-200 dark:border-white/10">
              {t}
            </span>
          ))}
          {p.tags.length > 3 && (
            <span className="text-[11px] px-2 py-0.5 text-gray-400 dark:text-slate-500 font-medium">+{p.tags.length - 3} more</span>
          )}
        </div>
        <div className="flex gap-2.5 mt-auto pt-2">
          <motion.a href={p.demo} target="_blank" rel="noreferrer" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-white rounded-lg transition-colors">
            🔗 Demo
          </motion.a>
          <motion.a href={p.github} target="_blank" rel="noreferrer" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold border border-gray-200 dark:border-white/15 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg transition-colors">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013.01-.4c1.02 0 2.05.14 3.01.4 2.29-1.55 3.3-1.23 3.3-1.23.64 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z"/></svg>
            Code
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useReveal();
  const [activeTab, setActiveTab] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered = activeTab === "All" ? PROJECTS : PROJECTS.filter(p => p.category === activeTab);
  const visible  = showAll ? filtered : filtered.slice(0, 3);

  return (
    <section id="projects" ref={ref} className="py-20 bg-gray-50 dark:bg-[#0a0f1a]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <motion.div variants={fadeUp} custom={0} initial="hidden" animate={inView ? "show" : "hidden"}>
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-amber-500 mb-1">My Work</p>
            <h2 className="font-serif text-3xl font-bold text-gray-900 dark:text-white">Selected Projects</h2>
            <div className="mt-3 h-0.5 w-16 bg-amber-500 rounded-full" />
          </motion.div>
          <motion.p variants={fadeUp} custom={0.1} initial="hidden" animate={inView ? "show" : "hidden"}
            className="text-sm text-gray-400 dark:text-slate-500 self-end pb-0.5">
            {filtered.length} project{filtered.length !== 1 ? "s" : ""}{activeTab !== "All" ? ` in ${activeTab}` : " total"}
          </motion.p>
        </div>

        {/* Filter tabs */}
        <motion.div variants={fadeUp} custom={0.12} initial="hidden" animate={inView ? "show" : "hidden"}
          className="flex flex-wrap gap-2 mb-8">
          {ALL_CATEGORIES.map((cat) => (
            <motion.button key={cat} onClick={() => { setActiveTab(cat); setShowAll(false); }}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-200
                ${activeTab === cat
                  ? "bg-amber-500 border-amber-500 text-white shadow-sm shadow-amber-500/30"
                  : "border-gray-200 dark:border-white/10 text-gray-600 dark:text-slate-400 hover:border-amber-400 hover:text-amber-500 dark:hover:text-amber-400 bg-white dark:bg-white/5"
                }`}>
              {cat}
              <span className={`ml-1.5 text-[10px] ${activeTab === cat ? "text-white/70" : "text-gray-400 dark:text-slate-500"}`}>
                {cat === "All" ? PROJECTS.length : PROJECTS.filter(p => p.category === cat).length}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div key={p.id} layout
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.28, delay: i * 0.06 }}>
                <ProjectCard p={p} i={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show more */}
        {filtered.length > 3 && (
          <motion.div variants={fadeUp} custom={0.3} initial="hidden" animate={inView ? "show" : "hidden"}
            className="mt-10 flex justify-center">
            <motion.button onClick={() => setShowAll(v => !v)} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-7 py-3 text-sm font-medium rounded-xl border-2 border-gray-200 dark:border-white/10 text-gray-700 dark:text-slate-300 hover:border-amber-500 hover:text-amber-500 dark:hover:border-amber-500 dark:hover:text-amber-400 bg-white dark:bg-transparent transition-all">
              {showAll ? "Show Less ↑" : `View All ${filtered.length} Projects ↓`}
            </motion.button>
          </motion.div>
        )}

        {filtered.length === 0 && (
          <div className="py-20 text-center text-gray-400 dark:text-slate-600">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-sm">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}