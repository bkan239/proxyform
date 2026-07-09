import type { ReactNode } from "react";

/** CSS-only iPhone frame. Children render inside the screen. */
export function IPhone({
  children,
  width = 290,
  className = "",
}: {
  children: ReactNode;
  width?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative select-none ${className}`}
      style={{ width, aspectRatio: "9 / 19" }}
    >
      <div className="absolute inset-0 rounded-[3rem] bg-[#1a1a1c] shadow-[0_30px_60px_-18px_rgba(22,21,15,0.45),inset_0_0_0_2px_#3a3a3e]" />
      {/* side buttons */}
      <div className="absolute -left-[3px] top-[18%] h-10 w-[3px] rounded-l bg-[#2c2c2f]" />
      <div className="absolute -left-[3px] top-[28%] h-14 w-[3px] rounded-l bg-[#2c2c2f]" />
      <div className="absolute -right-[3px] top-[22%] h-20 w-[3px] rounded-r bg-[#2c2c2f]" />
      {/* screen */}
      <div className="absolute inset-[10px] overflow-hidden rounded-[2.4rem] bg-[#0b141a]">
        {children}
      </div>
      {/* dynamic island */}
      <div className="absolute left-1/2 top-[20px] h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}

/** CSS-only MacBook frame. Children render inside the screen. */
export function MacBook({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`select-none ${className}`}>
      <div className="relative mx-auto w-full max-w-3xl">
        {/* lid */}
        <div className="rounded-[18px] bg-[#1a1a1c] p-[10px] pb-[14px] shadow-[0_40px_80px_-24px_rgba(22,21,15,0.5),inset_0_0_0_2px_#3a3a3e]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-paper">
            {children}
          </div>
        </div>
        {/* base */}
        <div className="mx-auto h-[14px] w-[112%] max-w-none -translate-x-[5.5%] rounded-b-[14px] rounded-t-[3px] bg-gradient-to-b from-[#d9d7d2] to-[#b9b7b1] shadow-[0_18px_30px_-14px_rgba(22,21,15,0.45)]">
          <div className="mx-auto h-[5px] w-[14%] rounded-b-[8px] bg-[#a3a19b]" />
        </div>
      </div>
    </div>
  );
}
