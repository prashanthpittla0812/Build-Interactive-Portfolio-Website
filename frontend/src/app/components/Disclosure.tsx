import { useId, useState, type ReactNode } from "react";
import { Plus } from "lucide-react";

/** Button that expands the content below it. Closed content is out of the tab order. */
export function Disclosure({ label, openLabel, about, defaultOpen = false, children }: {
  label: string; openLabel: string; about: string; defaultOpen?: boolean; children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <>
      <div id={id} className="disclosure" data-open={open} ref={(el) => { if (el) el.inert = !open; }}>
        <div>{children}</div>
      </div>
      <button type="button" className="disclosure-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Plus size={18} aria-hidden />
        {open ? openLabel : label}
        <span className="sr-only"> for {about}</span>
      </button>
    </>
  );
}
