import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { CONTACT_LINKS } from "../../data/constants";
import useReveal from "../../hooks/useReveal";
import { fadeUp, fadeLeft, fadeRight } from "../../utils/animations";
import SectionHeader from "../ui/SectionHeader";

emailjs.init("hYgKOPASGYAHVnD-d");

const STATS = [
  { value: "<24h", label: "Response time" },
  { value: "12+",  label: "Projects shipped" },
];

export default function Contact() {
  const { ref, inView } = useReveal();
  const [form, setForm]       = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent]       = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError]     = useState(false);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setError(false);
    try {
      await emailjs.send(
        "service_1iiulul",
        "template_1s2kuxp",
        {
          from_name:  form.name,
          from_email: form.email,
          subject:    form.subject || "No subject",
          message:    form.message,
          to_email:   "gurudasbhardwaj455@gmail.com",
        }
      );
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Email sending failed:", err);
      setError(true);
    } finally {
      setSending(false);
    }
  };

  const inputCls =
    "w-full px-4 py-3 rounded-lg text-sm bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-slate-800 dark:text-white " +
    "placeholder-slate-500 dark:placeholder-white/20 focus:border-amber-500/60 focus:bg-amber-500/5 focus:outline-none transition-all duration-200";

  const labelCls = "block text-[10px] uppercase tracking-widest text-slate-500 dark:text-white/30 mb-1.5 font-medium";

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 bg-white dark:bg-[#0a0e17] font-sans"
    >
      {/* Google Fonts — add to index.html instead if preferred */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap');`}</style>

      <div className="max-w-5xl mx-auto px-6 lg:px-10">

        {/* ── Header ── */}
        <motion.div
          variants={fadeUp} custom={0}
          initial="hidden" animate={inView ? "show" : "hidden"}
        >
          <SectionHeader title="Get In Touch" sub="Contact" />
        </motion.div>

        <motion.p
          variants={fadeUp} custom={0.05}
          initial="hidden" animate={inView ? "show" : "hidden"}
          className="text-sm text-gray-500 dark:text-slate-500 mt-1 mb-10 leading-relaxed max-w-sm"
        >
          Open to internships, freelance projects &amp; collaborations.
          <br />I reply within 24 hours.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* ── Left: Info column ── */}
          <motion.div
            variants={fadeLeft} custom={0.1}
            initial="hidden" animate={inView ? "show" : "hidden"}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Availability badge */}
            <div className="flex items-start gap-3 p-4 rounded-xl border border-green-500/20 bg-green-500/5">
              <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0 animate-pulse" />
              <div>
                <p className="text-sm font-semibold text-green-400">Open to Internships</p>
                <p className="text-xs text-green-500/50 mt-0.5">
                  Available from June 2025 · Remote / On-site
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map(({ value, label }) => (
                <div
                  key={label}
                  className="bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.07] rounded-xl p-4 text-center"
                >
                  <p
                    className="text-2xl text-amber-500 dark:text-amber-500 leading-none"
                    style={{ fontFamily: "'DM Serif Display', serif" }}
                  >
                    {value}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-white/25 mt-1.5">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="h-px bg-black/10 dark:bg-white/5" />

            {/* Social links — labeled */}
            <div className="flex flex-wrap gap-2">
              {CONTACT_LINKS.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs text-slate-600 dark:text-white/40
                             bg-black/5 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08]
                             hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/25
                             transition-all duration-200"
                >
                  <Icon className="text-sm" />
                  <span>{label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Form card ── */}
          <motion.div
            variants={fadeRight} custom={0.15}
            initial="hidden" animate={inView ? "show" : "hidden"}
            className="lg:col-span-3 relative rounded-2xl overflow-hidden bg-white dark:bg-[#111827] border border-black/10 dark:border-white/[0.07] p-7 shadow-sm dark:shadow-none"
          >
            {/* Decorative glow */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-amber-500/[0.06] blur-3xl pointer-events-none" />

            <p
              className="text-xl text-slate-800 dark:text-white mb-1 relative z-10"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Send a message
            </p>
            <p className="text-xs text-slate-500 dark:text-white/25 mb-6 relative z-10">
              Drop me a note — I'll get back to you soon.
            </p>

            <AnimatePresence mode="wait">
              {sent ? (
                /* ── Success state ── */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center relative z-10"
                >
                  <div className="text-4xl mb-4">✅</div>
                  <p
                    className="text-slate-800 dark:text-white text-lg mb-1"
                    style={{ fontFamily: "'DM Serif Display', serif" }}
                  >
                    Message sent!
                  </p>
                  <p className="text-slate-500 dark:text-white/30 text-xs">I'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 text-xs text-amber-500 dark:text-amber-400 hover:underline"
                  >
                    ← Send another message
                  </button>
                </motion.div>
              ) : (
                /* ── Form ── */
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 relative z-10"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Your Name</label>
                      <input
                        name="name"
                        placeholder="Rahul Sharma"
                        value={form.name}
                        onChange={change}
                        required
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Email</label>
                      <input
                        name="email"
                        type="email"
                        placeholder="rahul@email.com"
                        value={form.email}
                        onChange={change}
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>Subject</label>
                    <input
                      name="subject"
                      placeholder="Internship · Collab · Project"
                      value={form.subject}
                      onChange={change}
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label className={labelCls}>Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Tell me about the opportunity…"
                      value={form.message}
                      onChange={change}
                      required
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-red-400">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.02, backgroundColor: "#d97706" }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 bg-amber-500 text-[#0a0e17] text-sm font-medium
                               rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                               tracking-wide"
                  >
                    {sending ? "Sending…" : "Send Message →"}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}