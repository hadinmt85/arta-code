"use client";

import { useState } from "react";
import { ArrowIcon, CheckIcon } from "./icons";

const needs = [
  "سایت شرکتی",
  "فروشگاه اینترنتی",
  "منوی آنلاین",
  "ربات تلگرام",
  "چیز دیگر",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    if (String(data.get("fax_only_leave_empty") || "").length > 0) return;

    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();

    if (name.length < 2 || phone.length < 7) {
      setError("لطفاً نام و شمارهٔ تماس را کامل وارد کنید.");
      return;
    }

    setError("");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon" aria-hidden="true">
          <CheckIcon size={34} />
        </span>
        <h3>درخواستتان ثبت شد</h3>
        <p>به‌زودی در تلگرام یا با تماس تلفنی پاسخ می‌دهیم و برآورد را می‌فرستیم.</p>
        <button
          type="button"
          className="btn btn--ink"
          onClick={() => setSent(false)}
        >
          فرستادن درخواست دیگر
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__head">
        <span className="contact-form__badge">فرم برآورد</span>
        <h3>درخواست برآورد</h3>
      </div>

      <div className="form-row">
        <label className="field">
          <span>
            نام <em aria-hidden="true">*</em>
          </span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="نام و نام خانوادگی"
            required
          />
        </label>
        <label className="field">
          <span>
            شمارهٔ تماس <em aria-hidden="true">*</em>
          </span>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            dir="ltr"
            required
          />
        </label>
      </div>

      <label className="field">
        <span>چه چیزی لازم دارید؟</span>
        <select name="need" defaultValue="سایت شرکتی">
          {needs.map((need) => (
            <option key={need} value={need}>
              {need}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>
          توضیح کوتاه <small>(اختیاری)</small>
        </span>
        <textarea
          name="message"
          rows="4"
          placeholder="دربارهٔ کسب‌وکار و پروژه‌تان بنویسید…"
        />
      </label>

      <div className="hp" aria-hidden="true">
        <label>
          این فیلد را خالی بگذارید
          <input
            name="fax_only_leave_empty"
            type="text"
            tabIndex="-1"
            autoComplete="off"
          />
        </label>
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn--orange contact-form__submit">
        فرستادن درخواست
        <ArrowIcon size={20} />
      </button>
      <p className="contact-form__note">
        برآورد هزینه و زمان را در تلگرام یا با تماس تلفنی می‌گیرید.
      </p>
    </form>
  );
}
