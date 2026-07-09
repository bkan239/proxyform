import { motion } from "framer-motion";
import { useState } from "react";
import { LogoMark } from "../components/Logo";
import { Reveal, SectionHeadline, SectionLabel, SectionSub } from "../components/Section";

type RegisterResult = { phone: string; token: string; whatsapp: string };

export function GetAgent() {
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RegisterResult | null>(null);

  async function register() {
    const p = phone.trim();
    if (!p || busy) return;
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: p }),
      });
      const d = await r.json();
      if (d.error) {
        setError(d.error);
        return;
      }
      setResult(d);
      localStorage.setItem("pxf_phone", p);
      localStorage.setItem("pxf_token", d.token);
    } catch {
      setError("Could not reach the server. Is the backend running?");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      id="get-agent"
      className="snap-slide relative flex min-h-screen items-center overflow-hidden px-4 py-28"
    >
      <div className="pixel-grid pixel-grid-fade absolute inset-0" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <SectionLabel>05 — Try it now</SectionLabel>
        <SectionHeadline className="mt-6">
          Never fill a form
          <br />
          <span className="text-accent">again.</span>
        </SectionHeadline>
        <SectionSub className="mx-auto mt-6">
          All we need is your phone number. Your agent appears in WhatsApp seconds later —
          tell it anything and it remembers forever.
        </SectionSub>

        <Reveal delay={0.25} className="mx-auto mt-12 max-w-lg">
          <div className="rounded-3xl border border-line bg-white/80 p-7 text-left shadow-[0_30px_70px_-30px_rgba(22,21,15,0.35)] backdrop-blur-sm sm:p-9">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
                <LogoMark size={18} />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-ink">Get your agent</div>
                <div className="text-sm text-ink-soft">Free · takes ten seconds</div>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && register()}
                placeholder="+41 79 123 45 67"
                autoComplete="tel"
                className="min-w-0 flex-1 rounded-[14px] border border-line bg-paper px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-ink"
              />
              <button onClick={register} disabled={busy} className="btn-ink shrink-0 disabled:opacity-60">
                {busy ? "Creating…" : "Create my agent"}
              </button>
            </div>

            {error && (
              <p className="mt-3 text-sm font-medium text-accent" role="alert">
                {error}
              </p>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-sm text-ink-soft">
                    Your agent just messaged you. Your ProxyForm token:
                  </p>
                  <div className="dot-headline mt-2 text-4xl text-accent">{result.token}</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`/phone?phone=${encodeURIComponent(result.phone)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ink flex-1 text-center text-sm"
                    >
                      Open WhatsApp {result.whatsapp === "twilio" ? "" : "simulator"}
                    </a>
                    <a
                      href="/apply"
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 rounded-[14px] border border-line bg-paper px-5 py-3 text-center text-sm font-semibold text-ink transition-colors hover:border-ink-faint"
                    >
                      Try the housing portal
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.4} className="mx-auto mt-12 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
          {[
            {
              n: "01",
              t: "Tell it once",
              d: "Write anything about yourself in WhatsApp. Your agent keeps a private record that grows with every conversation.",
            },
            {
              n: "02",
              t: "Hand over a token",
              d: "Any form, any portal, any institution: paste your token instead of typing. Their agent talks to yours.",
            },
            {
              n: "03",
              t: "Approve, not type",
              d: "The agents exchange exactly what is needed. If something is missing, your phone buzzes once. The finished paperwork just appears.",
            },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-line bg-card/50 p-5">
              <div className="font-mono text-xs font-bold text-accent">{s.n}</div>
              <div className="mt-2 font-semibold text-ink">{s.t}</div>
              <div className="mt-1 text-[13px] leading-relaxed text-ink-soft">{s.d}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
