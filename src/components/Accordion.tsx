"use client";

import { useState } from "react";

export type AccordionItem = { title: string; body: string };

export default function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className="acc">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `acc-panel-${i}-${item.title.toLowerCase()}`;
        return (
          <div className="acc-item" key={item.title}>
            <button
              type="button"
              className="acc-head"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              {item.title}
              <span className="acc-sign" aria-hidden="true" />
            </button>

            {/* Height animates via grid-template-rows, so the panel stays in
                the DOM and screen readers keep the association. */}
            <div className="acc-panel" id={panelId} data-open={isOpen} role="region">
              <div>
                <p className="acc-body">{item.body}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
