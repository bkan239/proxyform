import { Logo } from "./Logo";

const links = [
  { href: "#problem", label: "Why" },
  { href: "#how", label: "How it works" },
  { href: "#theater", label: "Live negotiation" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl border border-line/70 bg-paper/80 px-4 py-2.5 backdrop-blur-md sm:px-6">
        <a href="#top" className="shrink-0">
          <Logo size={26} />
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#get-agent" className="btn-ink !px-4 !py-2 text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot" />
          Get your agent
        </a>
      </div>
    </header>
  );
}
