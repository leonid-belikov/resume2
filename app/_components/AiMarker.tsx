import type { ReactNode } from "react";

export default function AiMarker({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`box-decoration-clone bg-linear-to-t from-ai-marker from-50% to-transparent to-50% px-[0.3em] font-mono text-ink ${className}`}
    >
      {children}
    </span>
  );
}
