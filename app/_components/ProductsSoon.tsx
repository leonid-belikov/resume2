// Products has no page yet: announced as a disabled link, not focusable.
export default function ProductsSoon({ className }: { className: string }) {
  return (
    <span
      role="link"
      aria-disabled="true"
      className={`cursor-default text-ink-disabled ${className}`}
    >
      Products{" "}
      <span className="rounded-full border border-line-strong px-[7px] py-0.5 text-badge text-ink-muted">
        Soon
      </span>
    </span>
  );
}
