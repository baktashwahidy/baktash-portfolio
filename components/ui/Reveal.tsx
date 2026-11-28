import type { CSSProperties, ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  return (
    <div
      className={"scroll-reveal " + className}
      style={{ "--delay": delay + "s" } as CSSProperties}
    >
      {children}
    </div>
  );
}
