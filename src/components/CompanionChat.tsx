import { useEffect, useRef, useState } from "react";

/**
 * Cozy Companion — free, rule-based site helper ($0, no paid AI, no tracking).
 * Answers from verified Cozy product info in the browser; nothing typed here
 * leaves the device. It also "watches" the site: on open it fetches the
 * same-origin companion-manifest.json and shows live status.
 * Anything it cannot answer routes to the support email.
 */
type Msg = { from: "companion" | "visitor"; text: string; link?: { href: string; label: string } };

const SUPPORT = "cozycreationsbyautumn@gmail.com";

const RULES: { match: RegExp; reply: Msg }[] = [
  { match: /ready ?to ?turn|maintenance app|turnover app/i, reply: { from: "companion", text: "ReadyToTurn is the maintenance & turnover records app for iPhone, Android, and desktop browser — properties, jobs, checklists, photos, and parts together, then export a clean PDF. $19.99 one-time; records stay on your device/browser, so back up regularly.", link: { href: "https://payhip.com/b/3J4zV", label: "Get ReadyToTurn" } } },
  { match: /ready ?to ?roll|auto|car|vehicle app/i, reply: { from: "companion", text: "ReadyToRoll is the personal vehicle repair record app for iPhone, Android, and desktop browser — services, parts, costs, photos, and PDF records. $19.99 one-time; records stay on your device/browser, so back up regularly.", link: { href: "https://payhip.com/b/cS97j", label: "Get ReadyToRoll" } } },
  { match: /toolkit|punch|forms?|walkthrough|handoff/i, reply: { from: "companion", text: "The Maintenance & Turnover Toolkit is five reusable printable/fillable forms: room-by-room walkthrough, repair punch list, parts & measurements, final checks, and handoff. $14.99 — 25% off with code ProductLaunchSale through Dec 31, 2026.", link: { href: "https://payhip.com/b/yP0NK", label: "See the Toolkit" } } },
  { match: /free|sample/i, reply: { from: "companion", text: "Yes — the Repair Punch List sample is free, so you can try a Toolkit form before buying.", link: { href: "https://payhip.com/b/n1Ope", label: "Get the free sample" } } },
  { match: /logbook|mileage|business mileage/i, reply: { from: "companion", text: "Printed logbooks are on Amazon: Vehicle Maintenance Logbook ($9.99 paperback / $15.99 hardcover) and Business Mileage Logbook ($9.99). See the Books & Logbooks page for current links.", link: { href: "/books-and-logbooks", label: "Books & Logbooks" } } },
  { match: /pip|children|coloring|storybook|book/i, reply: { from: "companion", text: "Cozy also makes children's storybooks and coloring books, including Pip's Cloud Magic. Browse the books page for what's available now.", link: { href: "/books-and-logbooks", label: "Browse books" } } },
  { match: /price|cost|how much|sale|discount|code/i, reply: { from: "companion", text: "Apps are $19.99 one-time each (no subscription). The Toolkit is $14.99, with 25% off using ProductLaunchSale through Dec 31, 2026. Logbooks start at $9.99 on Amazon.", link: { href: "/shop", label: "Visit the shop" } } },
  { match: /refund|return|guarantee/i, reply: { from: "companion", text: `Apps come with a 30-day any-reason refund. Email ${SUPPORT} with your order details and Autumn will sort it out.`, link: { href: `mailto:${SUPPORT}`, label: "Email support" } } },
  { match: /install|download|android|iphone|ios|desktop|apk/i, reply: { from: "companion", text: "After purchase, your Payhip download includes step-by-step instructions: Android installs from the included APK file, iPhone and desktop use the browser version (link is in your buyer files). Keep your backup file safe and don't uninstall without backing up first." } },
  { match: /backup|sync|cloud|privacy|data|account/i, reply: { from: "companion", text: "No account and no cloud sync — your records stay on your device/browser. Use the in-app backup regularly; restoring merges without duplicates. This chat also sends nothing anywhere." } },
  { match: /support|help|contact|email|human|autumn/i, reply: { from: "companion", text: `For anything I can't answer, email Autumn at ${SUPPORT} — that's the one support inbox.`, link: { href: `mailto:${SUPPORT}`, label: "Email Autumn" } } },
  { match: /shop|buy|products?|what.*(sell|offer)/i, reply: { from: "companion", text: "Cozy Creations by Autumn makes practical logbooks, the Maintenance & Turnover Toolkit forms, the ReadyToTurn and ReadyToRoll apps, and children's/coloring books.", link: { href: "/shop", label: "Visit the shop" } } },
];

const QUICK = ["What's ReadyToTurn?", "What's in the Toolkit?", "Is there a free sample?", "Prices?", "Refunds?"];
const GREETING: Msg = { from: "companion", text: "Hi, I'm the Cozy Companion 💜 Ask me about the apps, Toolkit, logbooks, prices, or refunds — or tap a question below." };

export function CompanionChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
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
    const hit = RULES.find((r) => r.match.test(q));
    const reply: Msg = hit ? hit.reply : { from: "companion", text: `I don't have that one yet. Email Autumn at ${SUPPORT} and she'll help directly.`, link: { href: `mailto:${SUPPORT}`, label: "Email Autumn" } };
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
            {QUICK.map((q) => (
              <button key={q} type="button" onClick={() => ask(q)} className="rounded-full border border-gold bg-cream px-2.5 py-1 text-xs font-bold text-ink hover:bg-gold-soft focus-visible:outline-2 focus-visible:outline-red">{q}</button>
            ))}
          </div>
          <form className="flex gap-2 border-t border-gold/40 px-3 py-3" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <label className="sr-only" htmlFor="companion-input">Ask the Cozy Companion</label>
            <input id="companion-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }} placeholder="Ask about apps, forms, prices…" className="min-h-11 flex-1 rounded-full border-2 border-gold/60 bg-white px-4 text-sm text-ink placeholder:text-ink-soft focus-visible:outline-2 focus-visible:outline-red" />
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
