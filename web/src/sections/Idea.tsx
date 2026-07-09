import { motion } from "framer-motion";
import { LogoMark } from "../components/Logo";
import { Reveal, SectionHeadline, SectionLabel, SectionSub } from "../components/Section";

const WIKI_FACTS = [
  "Born 14 March 2003 · Swiss citizen",
  "BSc Computer Science, ETH Zürich",
  "Matriculation 21-942-773",
  "Budget ≤ CHF 700 / month",
  "Non-smoker",
  "Guarantor: Peter Muster",
];

function AgentCard({
  title,
  subtitle,
  items,
  align,
  itemDelay = 0,
}: {
  title: string;
  subtitle: string;
  items: string[];
  align: "left" | "right";
  itemDelay?: number;
}) {
  return (
    <Reveal
      className={`w-full max-w-xs rounded-2xl border border-line bg-white/70 p-5 backdrop-blur-sm ${
        align === "right" ? "lg:ml-auto" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white">
          <LogoMark size={16} />
        </div>
        <div>
          <div className="font-display text-sm font-bold text-ink">{title}</div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
            {subtitle}
          </div>
        </div>
        <span className="ml-auto h-2 w-2 rounded-full bg-wa pulse-dot" />
      </div>
      <div className="mt-4 space-y-1.5">
        {items.map((f, i) => (
          <motion.div
            key={f}
            className="flex items-center gap-2 rounded-lg bg-paper px-3 py-1.5 text-[12px] text-ink-soft"
            initial={{ opacity: 0, x: align === "left" ? -14 : 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: itemDelay + 0.3 + i * 0.14 }}
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
            {f}
          </motion.div>
        ))}
      </div>
    </Reveal>
  );
}

export function Idea() {
  return (
    <section className="snap-slide relative flex min-h-screen items-center overflow-hidden px-4 py-24">
      <div className="pixel-grid pixel-grid-fade absolute inset-0" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>02 — The idea</SectionLabel>
          <SectionHeadline className="mt-6">
            Meet your agent.
            <br />
            <span className="text-ink-faint">It never forgets. It never fills twice.</span>
          </SectionHeadline>
          <SectionSub className="mx-auto mt-6">
            Everything you tell it lands in a living record about you. When an institution
            needs your data, you hand over one token — and your agent talks directly to
            theirs.
          </SectionSub>
        </div>

        <div className="mt-16 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
          <AgentCard
            title="Your agent"
            subtitle="Personal · lives in WhatsApp"
            items={WIKI_FACTS}
            align="right"
          />

          {/* token handoff */}
          <div className="relative mx-auto flex h-40 w-56 items-center justify-center lg:h-56">
            <svg viewBox="0 0 220 100" className="absolute inset-0 m-auto w-full" aria-hidden>
              <path d="M 10 38 C 70 38, 150 38, 210 38" className="flow-line" stroke="var(--color-ink-faint)" strokeWidth="1.2" fill="none" />
              <path d="M 210 66 C 150 66, 70 66, 10 66" className="flow-line" stroke="var(--color-ink-faint)" strokeWidth="1.2" fill="none" />
              <circle cx="10" cy="38" r="3.5" fill="var(--color-ink)" />
              <circle cx="210" cy="38" r="3.5" fill="var(--color-ink)" />
              <circle cx="10" cy="66" r="3.5" fill="var(--color-ink)" />
              <circle cx="210" cy="66" r="3.5" fill="var(--color-ink)" />
            </svg>
            <motion.div
              className="relative z-10 rounded-xl border border-accent/40 bg-white px-4 py-2 font-mono text-sm font-bold tracking-widest text-accent shadow-[0_10px_30px_-10px_rgba(226,55,43,0.5)]"
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5, ease: "backOut" }}
            >
              PXF-7K2M
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-accent px-2 py-px font-sans text-[9px] font-semibold uppercase tracking-widest text-white">
                one token
              </div>
            </motion.div>
          </div>

          <AgentCard
            title="Their agent"
            subtitle="Stadt Zürich · rentals intake"
            items={[
              "Knows its own 16-field form",
              "Rent range CHF 450–780",
              "Move-in: 1st or 16th of month",
              "Asks yours field by field",
            ]}
            align="left"
            itemDelay={0.4}
          />
        </div>

        <Reveal delay={0.6} className="mx-auto mt-14 max-w-xl text-center">
          <p className="text-ink-soft">
            The agents exchange exactly what's needed — nothing more. If a fact is missing,
            <span className="font-semibold text-ink"> your phone buzzes once</span>, the answer is
            saved forever, and the paperwork just appears.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
