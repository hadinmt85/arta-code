import { navItems, services } from "../data";
import { ArrowUpIcon, StarIcon } from "./icons";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__star" aria-hidden="true">
              <StarIcon size={46} />
            </span>
            <span className="footer__word" lang="en">
              Arta Code
            </span>
            <p>طراحی و برنامه‌نویسی وب در اردبیل.</p>
          </div>

          <div className="footer__cols">
            <div>
              <h3>دسترسی</h3>
              <ul>
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
                <li>
                  <a href="/#contact">درخواست برآورد</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>خدمات</h3>
              <ul>
                {services.slice(0, 6).map((service) => (
                  <li key={service.title}>
                    <a href="/#services">{service.title}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>تماس</h3>
              <ul className="footer__contact">
                <li>اردبیل</li>
                <li>
                  تلفن و واتساپ: <span className="is-muted">به‌زودی</span>
                </li>
                <li>
                  تلگرام: <span className="is-muted">به‌زودی</span>
                </li>
                <li>
                  ساعت کاری: <span className="is-muted">به‌زودی</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© ۱۴۰۵ Arta Code — همهٔ حقوق محفوظ است.</span>
          <a href="#main" className="footer__top-link">
            بازگشت به بالا
            <ArrowUpIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
