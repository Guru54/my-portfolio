import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useReveal from "../../hooks/useReveal";
import { fadeUp, fadeLeft, fadeRight } from "../../utils/animations";
import SectionHeader from "../ui/SectionHeader";

const CONTACT_LINKS = [
  { icon: "📧", label: "Email",    val: "gurudas@email.com",       href: "mailto:gurudas@email.com" },
  { icon: "🔗", label: "LinkedIn", val: "linkedin.com/in/gurudas",  href: "#" },
  { icon: "⚫", label: "GitHub",   val: "github.com/gurudas",       href: "#" },
];

export default function Contact() {
  const { ref, inView } = useReveal();
  const [form, setForm]     = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent]     = useState(false);
  const [sending, setSending] = useState(false);

  const change = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    await new Promise(r => setTimeout(r, 1100));
    setSending(false); setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const input = "w-full px-4 py-3 rounded-lg text-sm bg-white/8 border border-white/15 text-white placeholder-white/30 focus:border-amber-500 focus:outline-none transition-colors";

  return (
    <section id="contact" ref={ref} className="py-20 bg-white dark:bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">

        <motion.div variants={fadeUp} custom={0} initial="hidden" animate={inView ? "show" : "hidden"}>
          <SectionHeader title="Get In Touch" sub="Contact" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Info */}
          <motion.div variants={fadeLeft} custom={0.1} initial="hidden" animate={inView ? "show" : "hidden"}
            className="lg:col-span-2 space-y-4">
            <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
              Open for internships, freelance projects, and collaborations. Feel free to reach out — I reply fast!
            </p>

            {CONTACT_LINKS.map(({ icon, label, val, href }) => (
              <motion.a key={label} href={href} target="_blank" rel="noreferrer" whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-[#161b22] hover:border-amber-500/30 transition-all group">
                <div className="w-9 h-9 rounded-lg bg-gray-900 dark:bg-white/10 flex items-center justify-center text-sm flex-shrink-0">{icon}</div>
                <div>
                  <p className="text-[10px] text-gray-400 dark:text-slate-500 uppercase tracking-wider">{label}</p>
                  <p className="text-sm text-gray-800 dark:text-slate-200 group-hover:text-amber-500 transition-colors">{val}</p>
                </div>
              </motion.a>
            ))}

            <div className="p-4 rounded-xl border border-green-200 dark:border-green-500/20 bg-green-50 dark:bg-green-500/5 flex gap-3 items-start">
              <span className="w-2 h-2 rounded-full bg-green-500 pulse-green mt-1.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-700 dark:text-green-400">Open to Internships</p>
                <p className="text-xs text-green-600/70 dark:text-green-500/70 mt-0.5">Available from June 2025 · Remote / On-site</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeRight} custom={0.15} initial="hidden" animate={inView ? "show" : "hidden"}
            className="lg:col-span-3 relative rounded-2xl overflow-hidden bg-[#1a2744] dark:bg-[#161b22] p-7">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent pointer-events-none" />
            <h3 className="font-serif text-xl font-bold text-white mb-1">Let's build something.</h3>
            <p className="text-sm text-white/40 mb-6">Drop me a message and I'll get back to you soon.</p>

            <AnimatePresence>
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  className="py-10 text-center">
                  <div className="text-4xl mb-3">✅</div>
                  <p className="text-white font-medium">Message sent!</p>
                  <p className="text-white/40 text-sm mt-1">I'll get back to you soon.</p>
                  <button onClick={() => setSent(false)} className="mt-5 text-xs text-amber-400 hover:underline">Send another →</button>
                </motion.div>
              ) : (
                <motion.form onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 relative z-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-white/40">Your Name</label>
                      <input name="name" placeholder="Rahul Sharma" value={form.name} onChange={change} required className={input} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-white/40">Email</label>
                      <input name="email" type="email" placeholder="rahul@email.com" value={form.email} onChange={change} required className={input} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-white/40">Subject</label>
                    <input name="subject" placeholder="Internship / Collab / Project" value={form.subject} onChange={change} className={input} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-white/40">Message</label>
                    <textarea name="message" rows={4} placeholder="Tell me about the opportunity..." value={form.message} onChange={change} required className={`${input} resize-none`} />
                  </div>
                  <motion.button type="submit" disabled={sending}
                    whileHover={{ scale: 1.03, backgroundColor: "#b8742e" }} whileTap={{ scale: 0.97 }}
                    className="px-7 py-3 bg-amber-500 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60">
                    {sending ? "Sending..." : "Send Message →"}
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