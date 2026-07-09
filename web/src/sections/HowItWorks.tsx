import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { IPhone } from "../components/Devices";
import { LogoMark } from "../components/Logo";
import { Reveal, SectionHeadline, SectionLabel, SectionSub } from "../components/Section";
import { WhatsAppScreen, type ChatMsg } from "../components/WhatsApp";

/* ------------------------------------------------------------- intro slide */

function HowIntro() {
  return (
    <div className="snap-slide flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <SectionLabel>03 — How it works</SectionLabel>
      <SectionHeadline className="mt-6">
        From one conversation
        <br />
        to a <span className="text-accent">signed lease</span>
      </SectionHeadline>
      <SectionSub className="mx-auto mt-6">
        Three stages. You talk once — your agent handles the rest.
      </SectionSub>
      <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center justify-center gap-3">
        {["Getting set up", "The paperwork", "Go further"].map((s, i) => (
          <span key={s} className="tag-pill">
            <span className="font-bold text-accent">{i + 1}</span> {s}
          </span>
        ))}
      </Reveal>
    </div>
  );
}

/* ---------------------------------------------- stage 1: pinned scroll scene */

const STAGE1_STEPS = [
  { title: "Sign Up", desc: "Create your account." },
  { title: "WhatsApp Intake", desc: "Tell your agent everything, once." },
  { title: "Link Housing Portal", desc: "Your agent connects and fills every form." },
  { title: "Agent Applies", desc: "It finds listings and applies for you." },
];

// Messages revealed cumulatively as each step activates.
const STAGE1_CHAT: ChatMsg[][] = [
  [
    { from: "system", text: "Today" },
    {
      from: "agent",
      text: (
        <>
          Hey, I'm your ProxyForm agent. 👋 From now on, I fill forms so you don't.
          <br />
          Your token: <b className="font-mono text-[#7fd8c4]">PXF-7K2M</b>
        </>
      ),
    },
  ],
  [
    {
      from: "user",
      text: "I'm Max Muster, born 14.03.2003, Swiss. CS at ETH, 4th semester, matriculation 21-942-773. Budget 700 CHF, non-smoker.",
    },
    { from: "agent", text: "Got it — I know you now. Saved 14 facts to your record. ✅" },
  ],
  [
    { from: "system", text: "Housing portal linked" },
    { from: "agent", text: "Stadt Zürich Vermietungen connected. Their agent knows the form — I know you." },
  ],
  [
    {
      from: "agent",
      text: "Found 3 rooms in your budget in Oerlikon & Höngg. Applying to all of them now — I'll only ping you if something's missing.",
    },
    { from: "user", text: "🙌" },
  ],
];

function Stage1() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(3, Math.max(0, Math.floor(v * 4.4))));
  });

  const messages = STAGE1_CHAT.slice(0, active + 1).flat();

  return (
    <div ref={ref} className="relative h-[340vh]">
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden px-4 py-20">
        <div className="pixel-grid pixel-grid-fade absolute inset-0" aria-hidden />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="tag-pill">
              <span className="font-bold text-accent">Stage 1</span> Getting set up
            </span>
            <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              One chat is all it takes.
            </h3>
            <div className="mt-8 space-y-2">
              {STAGE1_STEPS.map((s, i) => {
                const on = i <= active;
                return (
                  <motion.div
                    key={s.title}
                    className="flex items-start gap-4 rounded-2xl border p-4 transition-colors duration-500"
                    animate={{
                      borderColor: on ? "var(--color-ink)" : "var(--color-line)",
                      backgroundColor: on ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.3)",
                      opacity: on ? 1 : 0.55,
                    }}
                  >
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors duration-500 ${
                        on ? "bg-ink text-white" : "border border-line text-ink-faint"
                      }`}
                    >
                      {i < active ? "✓" : i + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-ink">{s.title}</div>
                      <div className="text-sm text-ink-soft">{s.desc}</div>
                    </div>
                    {i === active && (
                      <span className="ml-auto mt-1 h-2 w-2 shrink-0 rounded-full bg-accent pulse-dot" />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mx-auto">
            <IPhone>
              <WhatsAppScreen messages={messages} animate={false} />
            </IPhone>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------- stage 2: paperwork docs */

const DOCS = [
  {
    title: "Criminal Record Extract",
    desc: "Already on file. Just approve.",
    status: "Approve",
    icon: "🗂",
  },
  {
    title: "Residence Confirmation",
    desc: "Your agent contacts your municipality for it.",
    status: "Agent handling",
    icon: "🏛",
  },
  {
    title: "Docs Complete",
    desc: "You're notified the moment everything's in — submit in one tap.",
    status: "Ready",
    icon: "✅",
  },
];

function Stage2() {
  return (
    <div className="snap-slide relative flex min-h-screen items-center overflow-hidden px-4 py-24">
      <div className="ghost-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="order-2 mx-auto lg:order-1">
          <IPhone>
            <div className="flex h-full flex-col bg-[#0b141a]">
              <div className="px-4 pt-14 text-center">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8696a0]">
                  Notification
                </div>
              </div>
              <motion.div
                className="mx-3 mt-3 rounded-2xl bg-[#1c262d] p-3.5"
                initial={{ opacity: 0, y: -24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 1.1, duration: 0.5, ease: "backOut" }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-ink">
                    <LogoMark size={11} />
                  </div>
                  <span className="text-[11px] font-semibold text-[#e9edef]">ProxyForm</span>
                  <span className="ml-auto text-[10px] text-[#8696a0]">now</span>
                </div>
                <div className="mt-2 text-[12px] leading-snug text-[#e9edef]">
                  <b>All documents are in.</b> Criminal record ✓ · Residence confirmation ✓ ·
                  Application ready.
                </div>
                <motion.button
                  className="mt-3 w-full rounded-xl bg-wa py-2.5 text-[13px] font-bold text-white"
                  initial={{ scale: 1 }}
                  whileInView={{ scale: [1, 1.04, 1] }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.9, duration: 0.6, repeat: 2 }}
                >
                  Submit everything — one tap
                </motion.button>
              </motion.div>
              <div className="mt-auto pb-6 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-[#4a5b66]">
                0 forms opened
              </div>
            </div>
          </IPhone>
        </div>

        <div className="order-1 lg:order-2">
          <span className="tag-pill">
            <span className="font-bold text-accent">Stage 2</span> The tricky part: paperwork
          </span>
          <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            The documents chase <span className="text-ink-faint">themselves.</span>
          </h3>
          <div className="mt-8 space-y-3">
            {DOCS.map((d, i) => (
              <motion.div
                key={d.title}
                className="flex items-center gap-4 rounded-2xl border border-line bg-white/80 p-4"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.2 + i * 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper-2 text-lg">
                  {d.icon}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-ink">{d.title}</div>
                  <div className="text-sm text-ink-soft">{d.desc}</div>
                </div>
                <motion.span
                  className={`ml-auto shrink-0 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${
                    i === 2 ? "bg-wa text-white" : "bg-ink text-white"
                  }`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.55 + i * 0.3, ease: "backOut" }}
                >
                  {d.status}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------- stage 3: guarantor coordination */

function Stage3() {
  return (
    <div className="snap-slide relative flex min-h-screen items-center overflow-hidden px-4 py-24">
      <div className="pixel-grid pixel-grid-fade absolute inset-0" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <span className="tag-pill">
          <span className="font-bold text-accent">Stage 3</span> Optional: go further
        </span>
        <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Bonus — <span className="text-accent">Guarantor Support</span>
        </h3>
        <SectionSub className="mx-auto mt-5">
          Link a parent's agent to yours, and the two agents coordinate the guarantor
          paperwork together.
        </SectionSub>

        <div className="relative mx-auto mt-14 max-w-3xl">
          <svg viewBox="0 0 640 240" className="w-full" aria-hidden>
            {/* connecting lines */}
            <motion.path
              d="M 140 70 C 240 70, 260 150, 320 165"
              fill="none"
              stroke="var(--color-ink-faint)"
              strokeWidth="1.3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.9 }}
            />
            <motion.path
              d="M 500 70 C 400 70, 380 150, 320 165"
              fill="none"
              stroke="var(--color-ink-faint)"
              strokeWidth="1.3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.9 }}
            />
            <motion.path
              d="M 140 70 C 250 20, 390 20, 500 70"
              fill="none"
              className="flow-line"
              stroke="var(--color-accent)"
              strokeWidth="1.6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
            />
            <motion.text
              x="320"
              y="26"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="10"
              letterSpacing="2"
              fill="var(--color-accent)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.4 }}
            >
              AGENTS COORDINATE
            </motion.text>
          </svg>

          {/* your agent */}
          <Reveal delay={0.1} className="absolute left-0 top-[6%] w-40 -translate-y-1/2 sm:w-48">
            <div className="rounded-2xl border border-line bg-white/85 p-4 text-left shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-white">
                <LogoMark size={13} />
              </div>
              <div className="mt-2 text-sm font-bold text-ink">Your agent</div>
              <div className="text-[11px] text-ink-soft">Needs a guarantor signature</div>
            </div>
          </Reveal>

          {/* parent's agent */}
          <Reveal delay={0.3} className="absolute right-0 top-[6%] w-40 -translate-y-1/2 sm:w-48">
            <div className="rounded-2xl border border-line bg-white/85 p-4 text-left shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
                <LogoMark size={13} />
              </div>
              <div className="mt-2 text-sm font-bold text-ink">Parent's agent</div>
              <div className="text-[11px] text-ink-soft">Has income proof & ID on file</div>
            </div>
          </Reveal>

          {/* result doc */}
          <motion.div
            className="absolute bottom-0 left-1/2 w-48 -translate-x-1/2 translate-y-1/3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.6, duration: 0.6, ease: "backOut" }}
          >
            <div className="rounded-2xl border border-wa/50 bg-white p-4 shadow-[0_16px_40px_-16px_rgba(0,168,132,0.45)]">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-wa">
                Completed together
              </div>
              <div className="mt-1 text-sm font-bold text-ink">Guarantor declaration</div>
              <div className="mt-2 space-y-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-1.5 rounded bg-paper-2" />
                ))}
              </div>
              <div className="mt-2 text-right font-serif text-xs italic text-ink-soft">
                P. Muster ✍
              </div>
            </div>
          </motion.div>
        </div>
        <div className="h-24" />
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how">
      <HowIntro />
      <Stage1 />
      <Stage2 />
      <Stage3 />
    </section>
  );
}
