"use client";

import { useState } from "react";
import { faqs } from "../data";

export default function ViraFaq() {
  const [open, setOpen] = useState(0);

  return (
    <div className="v-faq-list">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`v-faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
            <h3>
              <button
                type="button"
                id={`v-faq-q-${index}`}
                aria-expanded={isOpen}
                aria-controls={`v-faq-a-${index}`}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <span>{item.question}</span>
                <span className="v-faq-icon" aria-hidden="true">
                  +
                </span>
              </button>
            </h3>
            <div
              className="v-faq-a"
              id={`v-faq-a-${index}`}
              role="region"
              aria-labelledby={`v-faq-q-${index}`}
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
