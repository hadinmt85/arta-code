import { ServiceIcon, ArrowLeft } from "./vira-icons";
import DnaBackground from "./dna-background";

export default function ViraFooter() {
  return (
    <footer className="v-footer" id="footer">
      <DnaBackground variant="mesh" className="v-dna-footer" intensity={0.9} />
      <div className="v-container v-footer-grid">
        <div className="v-footer-brand">
          <a className="v-brand" href="/">
            <img src="/images/logos.png" alt="" width="48" height="48" />
            <strong>Arta Code</strong>
          </a>
          <p>
            تیم آرتا کد، ارائه‌دهندهٔ خدمات طراحی و برنامه‌نویسی وب در اردبیل است؛ از سایت
            شرکتی و فروشگاه اینترنتی تا ربات تلگرام و پشتیبانی، همراه کسب‌وکار شما در دنیای
            وب هستیم.
          </p>
        </div>

        <div className="v-footer-links">
          <h3>دسترسی سریع</h3>
          <a className="v-footer-link" href="#top">
            <span className="v-footer-ico"><ServiceIcon name="folder" size={15} /></span>
            <span>صفحه اصلی</span>
          </a>
          <a className="v-footer-link" href="#portfolio">
            <span className="v-footer-ico"><ServiceIcon name="monitor" size={15} /></span>
            <span>نمونه‌کارها</span>
          </a>
          <a className="v-footer-link" href="#team">
            <span className="v-footer-ico"><ServiceIcon name="users" size={15} /></span>
            <span>تیم ما</span>
          </a>
          <a className="v-footer-link" href="#about">
            <span className="v-footer-ico"><ServiceIcon name="shield" size={15} /></span>
            <span>درباره ما</span>
          </a>
        </div>

        <div className="v-footer-contact">
          <h3>راه‌های ارتباطی</h3>
          <span className="v-footer-link">
            <span className="v-footer-ico"><ServiceIcon name="phone" size={15} /></span>
            <span className="is-muted">تلفن و واتساپ: به‌زودی</span>
          </span>
          <span className="v-footer-link">
            <span className="v-footer-ico"><ServiceIcon name="telegram" size={15} /></span>
            <span className="is-muted">تلگرام: به‌زودی</span>
          </span>
          <span className="v-footer-link">
            <span className="v-footer-ico"><ServiceIcon name="pin" size={15} /></span>
            <span>اردبیل، ایران</span>
          </span>
          <span className="v-footer-link">
            <span className="v-footer-ico"><ServiceIcon name="clock" size={15} /></span>
            <span className="is-muted">ساعت کاری: به‌زودی</span>
          </span>
        </div>

        <div className="v-footer-callout">
          <span>LET&apos;S BUILD SOMETHING GREAT</span>
          <h3>برای شروع پروژه آماده‌اید؟</h3>
          <p>ایده‌تان را با ما در میان بگذارید.</p>
          <a className="v-btn v-btn-primary" href="#contact">
            ارتباط با آرتا کد
            <ArrowLeft size={16} />
          </a>
        </div>
      </div>

      <div className="v-footer-bottom">
        <div className="v-container">© ۱۴۰۵ Arta Code — تمامی حقوق محفوظ است.</div>
      </div>
    </footer>
  );
}
