import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { LogoMark } from "./Logo";

export type ChatMsg = {
  from: "agent" | "user" | "system";
  text: ReactNode;
};

export function WhatsAppScreen({
  title = "ProxyForm Agent",
  messages,
  /** seconds between message reveals when animated in-view */
  step = 0.55,
  animate = true,
}: {
  title?: string;
  messages: ChatMsg[];
  step?: number;
  animate?: boolean;
}) {
  return (
    <div className="flex h-full flex-col bg-[#0b141a] font-sans">
      {/* header */}
      <div className="flex items-center gap-2.5 bg-[#202c33] px-3 pb-2.5 pt-12">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#7c5cff] to-[#2dd4bf] text-white">
          <LogoMark size={14} />
        </div>
        <div className="min-w-0">
          <div className="truncate text-[13px] font-semibold text-[#e9edef]">{title}</div>
          <div className="text-[10px] text-[#8696a0]">online</div>
        </div>
      </div>
      {/* chat */}
      <div
        className="flex flex-1 flex-col gap-1.5 overflow-hidden px-3 py-3"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(233,237,239,0.05) 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      >
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={animate ? { opacity: 0, y: 14, scale: 0.96 } : false}
            whileInView={animate ? { opacity: 1, y: 0, scale: 1 } : undefined}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.3 + i * step, duration: 0.35, ease: "easeOut" }}
            className={
              m.from === "system"
                ? "self-center rounded-lg bg-[#182229] px-2.5 py-1 text-center text-[10px] text-[#8696a0]"
                : m.from === "user"
                  ? "max-w-[82%] self-end rounded-xl rounded-tr-[4px] bg-[#005c4b] px-2.5 py-1.5 text-[12px] leading-snug text-[#e9edef]"
                  : "max-w-[82%] self-start rounded-xl rounded-tl-[4px] bg-[#202c33] px-2.5 py-1.5 text-[12px] leading-snug text-[#e9edef]"
            }
          >
            {m.text}
          </motion.div>
        ))}
      </div>
      {/* input bar */}
      <div className="flex items-center gap-2 bg-[#202c33] px-3 py-2.5">
        <div className="flex-1 rounded-full bg-[#2a3942] px-3 py-1.5 text-[11px] text-[#8696a0]">
          Message
        </div>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00a884]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-white">
            <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
