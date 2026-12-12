"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, CheckMark } from "./vira-icons";

const needs = [
  "سایت شرکتی",
  "فروشگاه اینترنتی",
  "منوی آنلاین",
  "ربات تلگرام",
  "چیز دیگر",
];

export default function ViraContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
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
      <div className="v-contact-form v-form-success" role="status">
        <span className="v-form-success-icon" aria-hidden="true">
          <CheckMark size={28} />
        </span>
        <h3>درخواستتان ثبت شد</h3>
        <p>به‌زودی در تلگرام یا با تماس تلفنی پاسخ می‌دهیم و برآورد را می‌فرستیم.</p>
        <button type="button" className="v-btn v-btn-ghost" onClick={() => setSent(false)}>
          فرستادن درخواست دیگر
        </button>
      </div>
    );
  }

  return (
    <form className="v-contact-form" onSubmit={handleSubmit} noValidate>
      <div className="v-contact-form-head">
        <span>فرم برآورد</span>
        <h3>از پروژه‌تان برایمان بگویید</h3>
        <p>برآورد هزینه و زمان را در تلگرام یا با تماس تلفنی می‌گیرید.</p>
      </div>

      <div className="v-form-row">
        <label className="v-field">
          <span>
            نام <em>*</em>
          </span>
          <input name="name" type="text" autoComplete="name" placeholder="نام و نام خانوادگی" required />
        </label>
        <label className="v-field">
          <span>
            شمارهٔ تماس <em>*</em>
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

      <label className="v-field">
        <span>چه چیزی لازم دارید؟</span>
        <select name="need" defaultValue="سایت شرکتی">
          {needs.map((need) => (
            <option key={need} value={need}>
              {need}
            </option>
          ))}
        </select>
      </label>

      <label className="v-field">
        <span>
          توضیح کوتاه <small>(اختیاری)</small>
        </span>
        <textarea
          name="message"
          rows={4}
          placeholder="دربارهٔ کسب‌وکار و پروژه‌تان بنویسید…"
        />
      </label>

      <div className="v-hp" aria-hidden="true">
        <label>
          این فیلد را خالی بگذارید
          <input name="fax_only_leave_empty" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {error && (
        <p className="v-form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="v-btn v-btn-primary v-contact-submit">
        فرستادن درخواست
        <ArrowLeft size={18} />
      </button>
    </form>
  );
}
