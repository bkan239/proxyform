import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MacBook } from "../components/Devices";
import { LogoMark } from "../components/Logo";
import { SectionHeadline, SectionLabel, SectionSub } from "../components/Section";

type Ev =
  | { kind: "company" | "personal"; text: string }
  | { kind: "whatsapp"; text: string }
  | { kind: "reply"; text: string }
  | { kind: "pdf" };

const SCRIPT: Ev[] = [
  { kind: "company", text: "Stadt Zürich intake here. I need 16 fields for the housing application. First: full name, date of birth, nationality, email?" },
  { kind: "personal", text: "Max Muster · 14.03.2003 · Swiss · max.muster@student.ethz.ch" },
  { kind: "company", text: "Phone, current address, university, degree program?" },
  { kind: "personal", text: "+41 79 555 12 34 · Rämistrasse 101, 8092 Zürich · ETH Zürich · BSc Computer Science" },
  { kind: "whatsapp", text: "Two facts missing: move-in date & room preference. Asking Max on WhatsApp…" },
  { kind: "reply", text: "Move in on 01.09.2026 — single room in Oerlikon!" },
  { kind: "personal", text: "01.09.2026 · Single room, Oerlikon. Saved forever — continuing." },
  { kind: "company", text: "All 16 fields complete. Filling the official PDF…" },
  { kind: "pdf" },
];

function EventBubble({ ev }: { ev: Ev }) {
  if (ev.kind === "pdf") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "backOut" }}
        className="mx-auto w-[86%] rounded-xl border border-wa/50 bg-white p-3 shadow-[0_14px_36px_-14px_rgba(0,168,132,0.5)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-7 items-center justify-center rounded-[3px] border border-line bg-[#faf9f4] font-serif text-[8px] font-bold text-accent">
            PDF
          </div>
          <div>
            <div className="text-[12px] font-bold text-ink">housing_application.pdf</div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-wa">
              16/16 fields filled · ready to download
            </div>
          </div>
          <span className="ml-auto rounded-lg bg-ink px-2.5 py-1.5 text-[10px] font-semibold text-white">
            Download
          </span>
        </div>
      </motion.div>
    );
  }
  if (ev.kind === "whatsapp" || ev.kind === "reply") {
    const reply = ev.kind === "reply";
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto flex w-[86%] items-start gap-2 rounded-xl border border-wa/40 bg-[#e9f6f1] px-3 py-2"
      >
        <span className="mt-0.5 text-sm">{reply ? "💬" : "📱"}</span>
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.18em] text-wa-dark">
            {reply ? "Max replies on WhatsApp" : "WhatsApp · human in the loop"}
          </div>
          <div className="text-[11px] leading-snug text-ink">{ev.text}</div>
        </div>
      </motion.div>
    );
  }
  const company = ev.kind === "company";
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`max-w-[74%] rounded-xl border px-3 py-2 text-[11px] leading-snug ${
        company
          ? "self-start border-line bg-white text-ink"
          : "self-end border-accent/30 bg-[#fdeeec] text-ink"
      }`}
    >
      <div
        className={`mb-0.5 font-mono text-[8px] uppercase tracking-[0.18em] ${
          company ? "text-ink-faint" : "text-accent"
        }`}
      >
        {company ? "Stadt Zürich agent" : "Your agent"}
      </div>
      {ev.text}
    </motion.div>
  );
}

function TheaterScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15%" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => {
      setN((v) => (v >= SCRIPT.length ? 0 : v + 1)); // loop the replay
    }, 1500);
    return () => clearInterval(t);
  }, [inView]);

  const shown = SCRIPT.slice(0, n);

  return (
    <div ref={ref} className="flex h-full flex-col bg-paper">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-[#efede9] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex items-center gap-1.5 text-ink">
          <LogoMark size={12} />
          <span className="font-display text-[11px] font-bold">
            ProxyForm — live negotiation
          </span>
        </div>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-ink-faint">
          <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot" /> session pxf-demo
        </span>
      </div>
      {/* agents header */}
      <div className="flex items-center justify-between px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
        <span>◼ Stadt Zürich agent</span>
        <span className="text-accent">Your agent ◼</span>
      </div>
      {/* feed */}
      <div className="flex flex-1 flex-col gap-2 overflow-hidden px-4 pb-4">
        <AnimatePresence>
          {shown.map((ev, i) => (
            <EventBubble key={i} ev={ev} />
          ))}
        </AnimatePresence>
        {n < SCRIPT.length && (
          <motion.div layout className="flex gap-1 self-start px-2 py-1">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-ink-faint"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function Theater() {
  return (
    <section
      id="theater"
      className="snap-slide relative flex min-h-screen items-center overflow-hidden px-4 py-24"
    >
      <div className="ghost-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>04 — Watch it happen</SectionLabel>
          <SectionHeadline className="mt-6">
            Two agents. One form.
            <br />
            <span className="text-ink-faint">Zero typing.</span>
          </SectionHeadline>
          <SectionSub className="mx-auto mt-6">
            This is the live negotiation view. Their agent asks, yours answers from your
            record — and when it hits a gap, your phone buzzes exactly once.
          </SectionSub>
        </div>
        <motion.div
          className="mt-14"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <MacBook>
            <TheaterScreen />
          </MacBook>
        </motion.div>
      </div>
    </section>
  );
}
