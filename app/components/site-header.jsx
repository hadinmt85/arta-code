"use client";

import { useEffect, useState } from "react";
import { navItems } from "../data";
import { ArrowIcon, CloseIcon, MenuIcon, StarIcon } from "./icons";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header__inner">
        <a className="brand" href="/" aria-label="Arta Code — صفحهٔ اصلی">
          <span className="brand__mark" aria-hidden="true">
            <StarIcon size={22} />
          </span>
          <span className="brand__text" lang="en">
            Arta Code
          </span>
          <span className="brand__tag">اردبیل</span>
        </a>

        <nav className="nav" aria-label="منوی اصلی">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="btn btn--orange btn--sm header__cta" href="/#contact">
          درخواست برآورد
          <ArrowIcon size={18} />
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span className="sr-only">{open ? "بستن منو" : "باز کردن منو"}</span>
        </button>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="منوی موبایل">
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                    <ArrowIcon size={18} />
                  </a>
                </li>
              ))}
            </ul>
            <a
              className="btn btn--orange mobile-menu__cta"
              href="/#contact"
              onClick={() => setOpen(false)}
            >
              درخواست برآورد
              <ArrowIcon size={18} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
