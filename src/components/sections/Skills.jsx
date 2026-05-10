import { motion } from "framer-motion";
import { useRef, useState } from "react";
import {
  SiReact, SiJavascript, SiTailwindcss, SiBootstrap,
  SiNodedotjs, SiExpress, SiMongodb, SiMysql,
  SiGit, SiGithub, SiFigma, 
  SiCplusplus, SiSocketdotio,
} from "react-icons/si";

/* ─── DATA ──────────────────────────────────────────────────────── */
const skillGroups = [
  {
    title: "Frontend",
    tag: "01",
    skills: [
      { name: "HTML",       icon: "🌐" },
      { name: "CSS",        icon: "🎨" },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React",      icon: SiReact },
      { name: "Tailwind",   icon: SiTailwindcss },
      { name: "Bootstrap",  icon: SiBootstrap },
    ],
    accent: "#F59E0B",
  },
  {
    title: "Backend & Database",
    tag: "02",
    skills: [
      { name: "Node.js",   icon: SiNodedotjs },
      { name: "Express",   icon: SiExpress },
      { name: "MongoDB",   icon: SiMongodb },
      { name: "SQL",       icon: SiMysql },
      { name: "Socket.io", icon: SiSocketdotio },
    ],
    accent: "#22D3EE",
  },
  {
    title: "Core CS & Problem Solving",
    tag: "03",
    skills: [
      { name: "DSA",  icon: SiCplusplus },
      { name: "OOP",  icon: "⚡" },
      { name: "OS",   icon: "💻" },
      { name: "CN",   icon: "🔗" },
      { name: "DBMS", icon: "🗄️" },
      { name: "HLD",  icon: "🏗️" },
    ],
    accent: "#A78BFA",
  },
  {
    title: "Tools",
    tag: "04",
    skills: [
      { name: "VS Code", icon: "g" },
      { name: "Git",     icon: SiGit },
      { name: "GitHub",  icon: SiGithub },
      { name: "Figma",   icon: SiFigma },
    ],
    accent: "#F59E0B",
  },
];

const stats = [
  { value: "250+", label: "DSA Problems",    icon: "🧩" },
  { value: "10+",  label: "Projects Built",  icon: "🚀" },
  { value: "MERN", label: "Primary Stack",   icon: "⚙️" },
  { value: "∞",    label: "System Building", icon: "🏗️" },
];

const DOT_POSITIONS = [
  { top: "8%",  left: "6%"  },
  { top: "22%", left: "94%" },
  { top: "50%", left: "3%"  },
  { top: "70%", left: "90%" },
  { top: "88%", left: "12%" },
  { top: "4%",  left: "52%" },
  { top: "92%", left: "65%" },
];

//SKILL PILL 
function SkillPill({ skill, accent, index }) {
  const [hovered, setHovered] = useState(false);
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08, y: -2 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "7px 13px",
        borderRadius: 10,
        border: `1px solid ${hovered ? accent + "55" : "var(--sp-border)"}`,
        background: hovered ? `${accent}12` : "var(--sp-bg)",
        cursor: "default",
        transition: "all 0.22s ease",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {hovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            position: "absolute", inset: 0,
            background: `radial-gradient(circle at 30% 50%, ${accent}20 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />
      )}

      <span
        aria-hidden="true"
        style={{
          width: 20, height: 20,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: typeof Icon === "string" ? 13 : 15,
          color: hovered ? accent : "var(--sp-icon)",
          flexShrink: 0,
          transition: "color 0.22s",
          position: "relative", zIndex: 1,
        }}
      >
        {typeof Icon === "string" ? Icon : <Icon />}
      </span>

      <span
        style={{
          fontSize: "0.78rem", fontWeight: 500,
          color: hovered ? accent : "var(--sp-text)",
          whiteSpace: "nowrap",
          transition: "color 0.22s",
          position: "relative", zIndex: 1,
        }}
      >
        {skill.name}
      </span>
    </motion.div>
  );
}

/* ─── SKILL CARD ─────────────────────────────────────────────────── */
function SkillCard({ group, idx }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: 20,
        border: `1px solid ${hovered ? group.accent + "40" : "var(--sc-border)"}`,
        background: "var(--sc-bg)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        padding: "1.75rem",
        overflow: "hidden",
        transition: "border-color 0.3s, box-shadow 0.3s",
        boxShadow: hovered
          ? `0 12px 40px ${group.accent}1A`
          : "var(--sc-shadow)",
      }}
    >
      {/* hover glow overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute", inset: 0, borderRadius: 20,
          background: hovered ? `${group.accent}0D` : "transparent",
          transition: "background 0.35s ease",
          pointerEvents: "none",
        }}
      />

      {/* top-right monospace tag */}
      <span
        style={{
          position: "absolute", top: "1.1rem", right: "1.25rem",
          fontFamily: "monospace", fontSize: 10, fontWeight: 700,
          color: group.accent, opacity: 0.4, letterSpacing: "0.12em",
        }}
      >
        {group.tag}
      </span>

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* animated accent bar */}
        <motion.div
          animate={{ width: hovered ? 42 : 28 }}
          transition={{ duration: 0.22 }}
          style={{ height: 3, borderRadius: 2, background: group.accent, marginBottom: "0.75rem" }}
        />

        <h3
          style={{
            fontSize: "1rem", fontWeight: 700,
            color: "var(--sc-heading)",
            marginBottom: "1.1rem", letterSpacing: "-0.01em",
          }}
        >
          {group.title}
        </h3>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {group.skills.map((skill, i) => (
            <SkillPill key={skill.name} skill={skill} accent={group.accent} index={i} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── MAIN ───────────────────────────────────────────────────────── */
export default function Skills() {
  return (
    <>
      <style>{`
        /* Light mode defaults */
        #skills-section {
          --sc-bg:       rgba(248,250,252,0.85);
          --sc-border:   rgba(0,0,0,0.09);
          --sc-shadow:   0 2px 14px rgba(0,0,0,0.05);
          --sc-heading:  #111827;
          --sp-bg:       rgba(0,0,0,0.04);
          --sp-border:   rgba(0,0,0,0.09);
          --sp-icon:     #6b7280;
          --sp-text:     #374151;
          --s-bg:        #f8fafc;
          --s-heading:   #111827;
          --s-muted:     #6b7280;
          --s-stat-bg:   rgba(0,0,0,0.04);
          --s-stat-bdr:  rgba(0,0,0,0.08);
        }

        /* Dark mode — Tailwind .dark class */
        .dark #skills-section {
          --sc-bg:       rgba(255,255,255,0.025);
          --sc-border:   rgba(255,255,255,0.07);
          --sc-shadow:   0 2px 14px rgba(0,0,0,0.25);
          --sc-heading:  #ffffff;
          --sp-bg:       rgba(15,23,42,0.75);
          --sp-border:   rgba(255,255,255,0.09);
          --sp-icon:     #94a3b8;
          --sp-text:     rgba(226,232,240,0.9);
          --s-bg:        #050816;
          --s-heading:   #ffffff;
          --s-muted:     rgba(148,163,184,0.8);
          --s-stat-bg:   rgba(255,255,255,0.025);
          --s-stat-bdr:  rgba(255,255,255,0.07);
        }

        /* Also support data-theme="dark" */
        [data-theme="dark"] #skills-section {
          --sc-bg:       rgba(255,255,255,0.025);
          --sc-border:   rgba(255,255,255,0.07);
          --sc-shadow:   0 2px 14px rgba(0,0,0,0.25);
          --sc-heading:  #ffffff;
          --sp-bg:       rgba(15,23,42,0.75);
          --sp-border:   rgba(255,255,255,0.09);
          --sp-icon:     #94a3b8;
          --sp-text:     rgba(226,232,240,0.9);
          --s-bg:        #050816;
          --s-heading:   #ffffff;
          --s-muted:     rgba(148,163,184,0.8);
          --s-stat-bg:   rgba(255,255,255,0.025);
          --s-stat-bdr:  rgba(255,255,255,0.07);
        }
      `}</style>

      <section
        id="skills-section"
        style={{
          position: "relative",
          paddingTop: "7rem",
          paddingBottom: "7rem",
          overflow: "hidden",
          background: "var(--s-bg)",
          transition: "background 0.3s ease",
        }}
      >
        {/* ── Ambient blobs ── */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "10%", left: "-6%", width: 460, height: 460, borderRadius: "50%", background: "rgba(245,158,11,0.07)", filter: "blur(90px)" }} />
          <div style={{ position: "absolute", bottom: "5%", right: "-6%", width: 400, height: 400, borderRadius: "50%", background: "rgba(34,211,238,0.05)", filter: "blur(100px)" }} />
          <div style={{ position: "absolute", top: "45%", left: "45%", transform: "translate(-50%,-50%)", width: 560, height: 280, borderRadius: "50%", background: "rgba(167,139,250,0.04)", filter: "blur(120px)" }} />

          {DOT_POSITIONS.map((pos, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.12, 0.5, 0.12] }}
              transition={{ duration: 3.5 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute", top: pos.top, left: pos.left,
                width: 3, height: 3, borderRadius: "50%", background: "#F59E0B",
              }}
            />
          ))}
        </div>

        <div style={{ position: "relative", zIndex: 10, maxWidth: "72rem", margin: "0 auto", padding: "0 1.5rem" }}>

          {/* ── Header ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            style={{ marginBottom: "3.5rem" }}
          >
            <motion.span
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "4px 14px", borderRadius: 999,
                border: "1px solid rgba(245,158,11,0.35)",
                background: "rgba(245,158,11,0.08)",
                fontSize: 10, fontWeight: 700, letterSpacing: "0.2em",
                textTransform: "uppercase", color: "#F59E0B", marginBottom: "1rem",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#F59E0B", display: "inline-block" }} />
              Skills
            </motion.span>

            <h2 style={{
              fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900,
              color: "var(--s-heading)", lineHeight: 1.1,
              margin: "0.5rem 0 1rem",
            }}>
              Tech Stack &{" "}
              <span style={{ color: "#F59E0B" }}>Expertise</span>
            </h2>

            <p style={{ color: "var(--s-muted)", maxWidth: 500, lineHeight: 1.75, fontSize: "0.92rem" }}>
              Building scalable MERN applications, real-time systems,
              and solving complex problems through DSA &amp; system design.
            </p>
          </motion.div>

          {/* ── Cards grid ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.1rem" }}>
            {skillGroups.map((group, idx) => (
              <SkillCard key={group.title} group={group} idx={idx} />
            ))}
          </div>

          {/* ── Stats ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
              gap: "0.9rem",
              marginTop: "2.75rem",
            }}
          >
            {stats.map(({ value, label, icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.07, duration: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, transition: { duration: 0.18 } }}
                style={{
                  borderRadius: 14,
                  border: "1px solid var(--s-stat-bdr)",
                  background: "var(--s-stat-bg)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  padding: "1.1rem 1rem",
                  textAlign: "center",
                }}
              >
                <span style={{ fontSize: 18, display: "block", marginBottom: 4 }}>{icon}</span>
                <p style={{ fontSize: "1.6rem", fontWeight: 900, color: "#F59E0B", margin: 0, lineHeight: 1 }}>
                  {value}
                </p>
                <p style={{ marginTop: "0.35rem", fontSize: "0.72rem", color: "var(--s-muted)", fontWeight: 500, letterSpacing: "0.04em" }}>
                  {label}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>
    </>
  );
}