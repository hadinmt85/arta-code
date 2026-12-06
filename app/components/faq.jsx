"use client";

import { useState } from "react";
import { faqs } from "../data";
import { PlusIcon } from "./icons";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div
            key={item.question}
            className={`faq-item${isOpen ? " is-open" : ""}`}
          >
            <h3 className="faq-item__title">
              <button
                type="button"
                className="faq-q"
                id={`faq-btn-${index}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  <PlusIcon size={18} />
                </span>
              </button>
            </h3>
            <div
              className="faq-a"
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-btn-${index}`}
              hidden={!isOpen}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
