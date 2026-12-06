import { ArrowIcon, StarIcon } from "./components/icons";

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <div className="not-found__card">
        <span className="not-found__star" aria-hidden="true">
          <StarIcon size={40} />
        </span>
        <span className="not-found__brand" lang="en">
          Arta Code
        </span>
        <span className="not-found__code">۴۰۴</span>
        <h1>این صفحه پیدا نشد</h1>
        <p>شاید آدرس را اشتباه وارد کرده‌اید یا صفحه جابه‌جا شده است.</p>
        <a className="btn btn--orange" href="/">
          بازگشت به خانه
          <ArrowIcon />
        </a>
      </div>
    </main>
  );
}
