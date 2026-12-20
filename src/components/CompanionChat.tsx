import { useEffect, useRef, useState } from "react";
import { answerCompanion, GREETING, QUICK_QUESTIONS } from "./companionHelp";

/**
 * Cozy Companion — free, rule-based site helper ($0, no paid AI, no tracking).
 * Answers from verified Cozy product info in the browser; nothing typed here
 * leaves the device. It also "watches" the site: on open it fetches the
 * same-origin companion-manifest.json and shows live status.
 * Anything it cannot answer routes to the support email.
 */
type Msg = { from: "companion" | "visitor"; text: string; link?: { href: string; label: string } };

export function CompanionChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "companion", text: GREETING }]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"checking" | "ok" | "unknown">("checking");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    // Watch: same-origin health manifest, no data sent.
    fetch("/companion-manifest.json", { headers: { accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((m) => setStatus(m && (m.status === "ok" || (m.schemaVersion === 1 && Array.isArray(m.products) && m.products.length > 0)) ? "ok" : "unknown"))
      .catch(() => setStatus("unknown"));
  }, [open]);

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight }); }, [msgs, open]);

  function ask(raw: string) {
    const q = raw.trim();
    if (!q) return;
    const reply: Msg = { from: "companion", ...answerCompanion(q) };
    setMsgs((m) => [...m, { from: "visitor", text: q }, reply]);
    setInput("");
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <section aria-label="Cozy Companion chat" className="flex max-h-[70dvh] w-[min(92vw,360px)] flex-col overflow-hidden rounded-3xl border-2 border-gold/50 bg-cream shadow-lift">
          <header className="flex items-center justify-between gap-2 bg-red px-4 py-3 text-cream">
            <div>
              <p className="font-display text-lg font-bold leading-tight">Cozy Companion</p>
              <p className="text-xs opacity-90">
                <span aria-hidden="true">{status === "ok" ? "● " : "○ "}</span>
                {status === "ok" ? "Site status: all good" : status === "checking" ? "Checking site status…" : "Site status unknown"}
              </p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="min-h-11 min-w-11 rounded-full text-2xl leading-none hover:bg-red-deep focus-visible:outline-2 focus-visible:outline-cream">×</button>
          </header>
          <div ref={listRef} className="flex flex-col gap-2 overflow-y-auto px-4 py-3" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "visitor" ? "self-end rounded-2xl rounded-br-sm bg-red px-3 py-2 text-cream" : "self-start rounded-2xl rounded-bl-sm bg-cream-deep px-3 py-2 text-ink"}>
                <p className="text-sm leading-relaxed">{m.text}</p>
                {m.link && (
                  <a href={m.link.href} {...(m.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-1 inline-block text-sm font-bold underline decoration-gold decoration-2 underline-offset-4">
                    {m.link.label} →
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 px-4 pb-2">
            {QUICK_QUESTIONS.map((q) => (
              <button key={q} type="button" onClick={() => ask(q)} className="rounded-full border border-gold bg-cream px-2.5 py-1 text-xs font-bold text-ink hover:bg-gold-soft focus-visible:outline-2 focus-visible:outline-red">{q}</button>
            ))}
          </div>
          <form className="flex gap-2 border-t border-gold/40 px-3 py-3" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <label className="sr-only" htmlFor="companion-input">Ask the Cozy Companion</label>
            <input id="companion-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }} placeholder="Ask: compare, start, backup, prices…" className="min-h-11 flex-1 rounded-full border-2 border-gold/60 bg-white px-4 text-sm text-ink placeholder:text-ink-soft focus-visible:outline-2 focus-visible:outline-red" />
            <button type="submit" className="min-h-11 rounded-full bg-red px-4 text-sm font-bold text-cream hover:bg-red-deep focus-visible:outline-2 focus-visible:outline-red">Ask</button>
          </form>
          <p className="px-4 pb-3 text-[11px] leading-snug text-ink-soft">Free on-site helper — answers from Cozy product info, nothing you type is sent or stored.</p>
        </section>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close Cozy Companion chat" : "Open Cozy Companion chat"} className="min-h-12 rounded-full bg-red px-5 py-3 font-bold text-cream shadow-lift hover:bg-red-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red">
        💜 Ask Cozy
      </button>
    </div>
  );
}
