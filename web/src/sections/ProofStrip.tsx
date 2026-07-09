import { motion } from "framer-motion";
import { Reveal } from "../components/Section";

const STATS = [
  { n: "16", label: "fields filled" },
  { n: "2", label: "answers typed" },
  { n: "0", label: "forms seen" },
];

export function ProofStrip() {
  return (
    <section className="snap-slide relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="rounded-3xl border border-line bg-card/60 p-8 sm:p-12">
            <div className="grid gap-10 sm:grid-cols-3">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.15 + i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="dot-headline text-7xl text-ink sm:text-8xl">
                    {s.n}
                    <span className="text-accent">.</span>
                  </div>
                  <div className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-ink-soft">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
              <p className="max-w-md text-sm leading-relaxed text-ink-soft">
                One real housing application, filled end-to-end by two agents while the
                applicant answered a single WhatsApp message.
              </p>
              <span className="tag-pill">
                Built at Beyond the Form · ETH Zürich · 2026
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
