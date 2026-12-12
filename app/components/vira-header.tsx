"use client";

import { useEffect, useState } from "react";

const nav = [
  { label: "صفحه اصلی", href: "#top", active: true },
  { label: "نمونه‌کارها", href: "#portfolio" },
  { label: "تیم", href: "#team" },
  { label: "خدمات", href: "#services" },
  { label: "درباره ما", href: "#about" },
];

export default function ViraHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="v-header">
      <div className="v-container v-header-inner">
        <a className="v-brand" href="/">
          <img src="/images/logos.png" alt="" width="44" height="44" />
          <strong>Arta Code</strong>
        </a>

        <button
          className="v-mobile-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="v-mobile-nav"
          aria-label={open ? "بستن منو" : "نمایش منو"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>

        <nav className="v-nav" aria-label="منوی اصلی">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={item.active ? "is-active" : ""}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="v-btn v-btn-primary v-btn-small v-header-cta" href="#contact">
          درخواست برآورد
          <span aria-hidden="true">←</span>
        </a>
      </div>

      <div className={`v-mobile-nav${open ? " is-open" : ""}`} id="v-mobile-nav">
        <div className="v-mobile-head">
          <span>منو</span>
          <button type="button" onClick={() => setOpen(false)} aria-label="بستن منو">
            ×
          </button>
        </div>
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
                <span aria-hidden="true">←</span>
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" onClick={() => setOpen(false)}>
              سؤالات و برآورد
              <span aria-hidden="true">←</span>
            </a>
          </li>
        </ul>
        <a className="v-btn v-btn-primary" href="#contact" onClick={() => setOpen(false)}>
          درخواست برآورد
          <span aria-hidden="true">←</span>
        </a>
      </div>
    </header>
  );
}
