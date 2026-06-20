import { type ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hover = true,
}: Props) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl ${
        hover
          ? "transition-all duration-300 hover:border-purple-400/30 hover:bg-white/[0.05] hover:shadow-lg hover:shadow-purple-500/5"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
