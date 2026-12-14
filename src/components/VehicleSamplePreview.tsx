import { useId, useRef, useState } from "react";

import { button } from "./buttonStyles";
import { assetSrc } from "~/data/catalog";

const brakeRepair = [
  { label: "Date", value: "June 12, 2026", x: 14, y: 19.9 },
  { label: "Mileage", value: "68,420 mi", x: 53, y: 19.9 },
  { label: "Service type", value: "Brakes", x: 14, y: 28.4 },
  { label: "Work requested or quoted", value: "Replace front brake pads and rotors.", x: 14, y: 37.3 },
  { label: "Parts and estimated cost", value: "Front pads $85 · two rotors $160", x: 14, y: 53.4 },
  { label: "Quoted total", value: "$420.00", x: 14, y: 68.6 },
  { label: "Deposit paid", value: "$0.00", x: 53, y: 68.6 },
  { label: "Quote notes", value: "Labor $175. Awaiting approval.", x: 14, y: 77.5 },
];

export function VehicleSamplePreview({ sample, primary = false }: { sample: string; primary?: boolean }) {
  const [showExample, setShowExample] = useState(false);
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const scrollPosition = useRef({ left: 0, top: 0 });

  function openPreview() {
    if (!dialog.current || dialog.current.open) return;
    scrollPosition.current = { left: window.scrollX, top: window.scrollY };
    dialog.current.showModal();
  }

  function closePreview() {
    setShowExample(false);
    trigger.current?.focus({ preventScroll: true });
    window.scrollTo({ ...scrollPosition.current, behavior: "instant" });
  }

  return (
    <>
      <button ref={trigger} type="button" aria-haspopup="dialog" onClick={openPreview} className={button(primary ? "primary" : "secondary", "md")}>
        Peek inside <span aria-hidden="true">+</span>
      </button>
      <dialog
        ref={dialog}
        className="vehicle-preview"
        aria-labelledby={titleId}
        onClose={closePreview}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="vehicle-preview-panel">
          <header className="vehicle-preview-header">
            <div>
              <h2 id={titleId}>Peek inside</h2>
              <p>Vehicle Maintenance Logbook</p>
            </div>
            <button type="button" autoFocus onClick={() => dialog.current?.close()} className={button("secondary", "md", "shrink-0 px-4")}>Close</button>
          </header>
          <p className="vehicle-preview-label" aria-live="polite">
            {showExample ? "Fictional example · Front brake repair" : "Blank page · Plan & Quote"}
          </p>
          <figure className="vehicle-quote-sheet">
            {showExample ? (
              <div className="vehicle-filled-example">
                <img src={assetSrc(sample)} alt="" width={648} height={972} loading="lazy" decoding="async" />
                <div aria-hidden="true">
                  {brakeRepair.map((entry) => (
                    <span key={entry.label} style={{ left: `${entry.x}%`, top: `${entry.y}%` }}>{entry.value}</span>
                  ))}
                </div>
                <dl className="sr-only">
                  {brakeRepair.map((entry) => (
                    <div key={entry.label}><dt>{entry.label}</dt><dd>{entry.value}</dd></div>
                  ))}
                </dl>
              </div>
            ) : (
              <img src={assetSrc(sample)} alt="Official blank Plan & Quote page with fields for date, mileage, service type, requested work, parts, total, deposit, and notes" width={648} height={972} loading="lazy" decoding="async" />
            )}
          </figure>
          <button type="button" onClick={() => setShowExample((value) => !value)} className={button("quiet", "md", "mt-1")}>
            {showExample ? "Back to the blank page" : "See a filled-in example"}
          </button>
        </div>
      </dialog>
    </>
  );
}
