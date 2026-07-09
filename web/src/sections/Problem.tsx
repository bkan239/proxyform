import { motion } from "framer-motion";
import { SectionHeadline, SectionLabel, SectionSub } from "../components/Section";

const FIELDS = [
  "Full name",
  "Date of birth",
  "Nationality",
  "Email address",
  "Phone number",
  "Current address",
  "University / institution",
  "Degree program",
  "Current semester",
  "Matriculation number",
  "Desired move-in date",
  "Preferred room type / area",
  "Maximum monthly rent (CHF)",
  "Smoker (yes/no)",
  "Guarantor name",
  "Guarantor contact",
];

const STAMPS = ["Kreisbüro", "Wohnungsamt", "Immobilienverwaltung", "Studierendensekretariat"];

export function Problem() {
  return (
    <section
      id="problem"
      className="snap-slide relative flex min-h-screen items-center overflow-hidden px-4 py-24"
    >
      <div className="ghost-grid absolute inset-0 opacity-70" aria-hidden />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionLabel>01 — The problem</SectionLabel>
          <SectionHeadline className="mt-6">
            The same 16 answers.
            <br />
            <span className="text-ink-faint">Every single form.</span>
            <br />
            Forever.
          </SectionHeadline>
          <SectionSub className="mt-6">
            Name. Date of birth. Matriculation number. Guarantor. You have typed these a
            hundred times — into housing portals, municipal offices, insurance sites —
            and the next form still starts empty.
          </SectionSub>
          <motion.div
            className="mt-8 flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {STAMPS.map((s) => (
              <span key={s} className="tag-pill">
                {s}
              </span>
            ))}
          </motion.div>
        </div>

        {/* the scary form */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-3 rotate-2 rounded-md border border-line bg-paper-2" aria-hidden />
          <div className="relative rounded-md border border-line bg-[#faf9f4] p-6 shadow-[0_24px_50px_-20px_rgba(22,21,15,0.3)]">
            <div className="border-b-2 border-[#1a5c4a] pb-3 font-serif">
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#1a5c4a]">
                Stadt Zürich — Vermietungen
              </div>
              <div className="mt-1 text-lg font-bold text-ink">
                Antrag: Wohnraum für Studierende
              </div>
              <div className="text-[11px] text-ink-faint">Formular 16-B · Bitte vollständig ausfüllen</div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {FIELDS.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                >
                  <div className="font-serif text-[10px] text-ink-soft">
                    {i + 1}. {f} <span className="text-accent">*</span>
                  </div>
                  <div className="mt-0.5 h-5 rounded-[3px] border border-[#d8d5c8] bg-[#f2f1e8]" />
                </motion.div>
              ))}
            </div>
            <motion.div
              className="pointer-events-none absolute -right-4 top-16 rotate-12 rounded border-2 border-accent px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-accent"
              initial={{ opacity: 0, scale: 1.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.3, duration: 0.3, ease: "backOut" }}
            >
              Unvollständig
            </motion.div>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-3 font-serif text-[10px] text-ink-faint">
              <span>Seite 1 von 6</span>
              <span>Bearbeitungszeit: 5–10 Arbeitstage</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
