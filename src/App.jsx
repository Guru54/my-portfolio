import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Layout
import Navbar        from "./components/layout/Navbar";
import Footer        from "./components/layout/Footer";

// UI utilities
import Cursor        from "./components/ui/Cursor";
import ScrollProgress from "./components/ui/ScrollProgress";

// Sections
import Hero          from "./components/sections/Hero";
import About         from "./components/sections/About";
import Projects      from "./components/sections/Projects";
import Skills        from "./components/sections/Skills";
import Process       from "./components/sections/Process";
import Contact       from "./components/sections/Contact";

// Styles
import "./styles/globals.css";

/* ── Loading Screen ────────────────────────────────────────────────────────── */
function Loading() {
  return (
    <motion.div exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 bg-[#0d1117] flex flex-col items-center justify-center z-[9999]">
      <div className="flex gap-2">
        {["Hello,", "Universe"].map((w, i) => (
          <motion.span key={w}
            className="font-serif text-white italic font-light"
            style={{ fontSize: "clamp(2.5rem,8vw,5rem)", lineHeight: 1 }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            {w}
          </motion.span>
        ))}
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="w-44 h-[1.5px] bg-white/10 mt-10 overflow-hidden rounded-full">
        <div className="load-bar h-full bg-amber-500" />
      </motion.div>
    </motion.div>
  );
}

/* ── Root ──────────────────────────────────────────────────────────────────── */
export default function App() {
  const [loading, setLoading] = useState(true);
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="bg-white dark:bg-[#0d1117] text-gray-900 dark:text-white min-h-screen">
      <Cursor />
      <ScrollProgress />

      <AnimatePresence>{loading && <Loading key="load" />}</AnimatePresence>

      {!loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Navbar dark={dark} toggleDark={() => setDark(d => !d)} />
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Process />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </div>
  );
}