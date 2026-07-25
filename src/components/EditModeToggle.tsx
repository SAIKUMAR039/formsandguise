import { useEffect, useState } from "react";
import { Pencil, Check } from "lucide-react";

const STORAGE_KEY = "fg-edited-content-v1";

export function EditModeToggle() {
  const [on, setOn] = useState(false);

  // Restore saved edits on mount
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Record<string, string>;
      requestAnimationFrame(() => {
        Object.entries(saved).forEach(([id, html]) => {
          const el = document.querySelector<HTMLElement>(`[data-edit-id="${CSS.escape(id)}"]`);
          if (el) el.innerHTML = html;
        });
      });
    } catch {}
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("main [data-edit-id], footer [data-edit-id]");
    const handlers: Array<{ el: HTMLElement; fn: () => void }> = [];

    nodes.forEach((el) => {
      el.contentEditable = on ? "true" : "false";
      el.spellcheck = false;
      if (on) {
        el.classList.add("ring-1", "ring-brass/40", "rounded-sm", "outline-none");
      } else {
        el.classList.remove("ring-1", "ring-brass/40", "rounded-sm", "outline-none");
      }
      const fn = () => {
        try {
          const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
          saved[el.dataset.editId!] = el.innerHTML;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        } catch {}
      };
      if (on) {
        el.addEventListener("blur", fn);
        handlers.push({ el, fn });
      }
    });

    return () => handlers.forEach(({ el, fn }) => el.removeEventListener("blur", fn));
  }, [on]);

  return (
    <button
      onClick={() => setOn((v) => !v)}
      className={`fixed bottom-6 left-6 z-[70] inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-eyebrow shadow-lg transition-all ${
        on ? "bg-brass text-obsidian" : "glass-strong text-bone"
      }`}
      aria-pressed={on}
    >
      {on ? <Check className="h-3.5 w-3.5" /> : <Pencil className="h-3.5 w-3.5" />}
      {on ? "Editing" : "Edit"}
    </button>
  );
}
