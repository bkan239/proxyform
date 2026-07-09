import { Logo } from "../components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-line px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Logo size={24} />
          <span className="text-xs text-ink-faint">
            Say it once. We'll say it everywhere.
          </span>
        </div>
        <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
          <a href="/apply" className="transition-colors hover:text-ink">
            Portal demo
          </a>
          <a href="/phone" className="transition-colors hover:text-ink">
            Phone sim
          </a>
          <span>ETH Zürich · 2026</span>
        </div>
      </div>
    </footer>
  );
}
