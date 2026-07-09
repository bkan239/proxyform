import { motion } from "framer-motion";
import { LogoPixels } from "../components/Logo";

/**
 * Connector-node diagram: pills for the world's institutions on both sides,
 * thin curved lines converging on the central ProxyForm tile — the two red
 * paths are "you" talking to your agent once.
 */
function Pill({
  x,
  y,
  label,
  anchor = "start",
  delay,
}: {
  x: number;
  y: number;
  label: string;
  anchor?: "start" | "end";
  delay: number;
}) {
  const w = label.length * 7.2 + 26;
  const rx = anchor === "start" ? x : x - w;
  return (
    <motion.g
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <rect x={rx} y={y - 13} width={w} height={26} rx={13} fill="#fbfaf8" stroke="var(--color-line)" />
      <text
        x={rx + w / 2}
        y={y + 4}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        letterSpacing="1"
        fill="var(--color-ink-soft)"
      >
        {label.toUpperCase()}
      </text>
    </motion.g>
  );
}

function Flow({ d, red = false, delay }: { d: string; red?: boolean; delay: number }) {
  return (
    <>
      <motion.path
        d={d}
        fill="none"
        stroke={red ? "var(--color-accent)" : "var(--color-ink-faint)"}
        strokeWidth={red ? 1.6 : 1.1}
        strokeOpacity={red ? 0.9 : 0.55}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 1.1, ease: "easeInOut" }}
      />
      {red && (
        <circle r="3.5" fill="var(--color-accent)">
          <animateMotion dur="3s" repeatCount="indefinite" path={d} />
        </circle>
      )}
    </>
  );
}

function HeroDiagram() {
  return (
    <svg viewBox="0 0 1000 380" className="w-full" aria-hidden>
      {/* left flows */}
      <Flow d="M 150 80 C 300 80, 340 160, 424 172" red delay={0.5} />
      <Flow d="M 120 190 C 280 190, 330 190, 424 190" delay={0.65} />
      <Flow d="M 150 300 C 300 300, 340 220, 424 208" delay={0.8} />
      {/* right flows */}
      <Flow d="M 850 80 C 700 80, 660 160, 576 172" delay={0.65} />
      <Flow d="M 880 190 C 720 190, 670 190, 576 190" delay={0.8} />
      <Flow d="M 850 300 C 700 300, 660 220, 576 208" red delay={0.95} />

      {/* endpoint node dots */}
      {[
        [150, 80],
        [120, 190],
        [150, 300],
        [850, 80],
        [880, 190],
        [850, 300],
      ].map(([cx, cy], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r="4"
          fill="var(--color-ink)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.1 }}
        />
      ))}

      {/* pills */}
      <Pill x={140} y={80} label="You" anchor="end" delay={0.55} />
      <Pill x={110} y={190} label="WhatsApp" anchor="end" delay={0.7} />
      <Pill x={140} y={300} label="Guarantor" anchor="end" delay={0.85} />
      <Pill x={860} y={80} label="Housing portal" delay={0.7} />
      <Pill x={890} y={190} label="Municipality" delay={0.85} />
      <Pill x={860} y={300} label="Signed lease" delay={1.0} />

      {/* central tile */}
      <motion.g
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "500px 190px" }}
      >
        <rect x="410" y="100" width="180" height="180" rx="40" fill="#e7e5e0" />
        <rect x="424" y="114" width="152" height="152" rx="32" fill="#f9f8f6" stroke="var(--color-line)" />
        <g transform="translate(456, 141) scale(1.0)">
          <LogoPixels fill="#16150f" />
        </g>
      </motion.g>
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="snap-slide relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-12"
    >
      <div className="pixel-grid pixel-grid-fade absolute inset-0" aria-hidden />
      <div className="ghost-grid absolute inset-x-0 top-0 h-72 opacity-60" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
        <motion.h1
          className="dot-headline text-[clamp(2.6rem,8vw,7rem)] leading-[0.95] text-ink"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          SAY IT ONCE.
        </motion.h1>

        <div className="-my-2 sm:-my-6">
          <HeroDiagram />
        </div>

        <motion.h1
          className="dot-headline text-[clamp(1.6rem,4.6vw,4rem)] leading-[0.95] text-ink"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          WE'LL SAY IT <span className="text-accent">EVERYWHERE.</span>
        </motion.h1>

        <motion.p
          className="mx-auto mt-8 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          ProxyForm gives you a personal agent that remembers everything you tell it —
          and fills every form, portal and application on your behalf.
        </motion.p>

        <motion.div
          className="mt-8 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <a href="#get-agent" className="btn-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot" />
            Get your agent
          </a>
          <a
            href="#problem"
            className="rounded-[14px] border border-line bg-white/60 px-6 py-3 text-[15px] font-semibold text-ink transition-colors hover:border-ink-faint"
          >
            See the story
          </a>
        </motion.div>

        <motion.div
          className="mt-12 flex flex-col items-center gap-2 text-ink-faint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
        >
          <span className="font-mono text-[11px] tracking-[0.2em]">SCROLL</span>
          <motion.svg
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-none stroke-current"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <path d="M12 4v16m0 0l-6-6m6 6l6-6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </motion.div>
      </div>
    </section>
  );
}
