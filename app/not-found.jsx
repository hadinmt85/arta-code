export default function NotFound() {
  return (
    <main id="top" className="v-notfound">
      <div className="v-notfound-card">
        <img src="/images/arta-logo.svg" alt="" width="64" height="64" />
        <span className="v-notfound-code">۴۰۴</span>
        <h1>این صفحه پیدا نشد</h1>
        <p>شاید آدرس را اشتباه وارد کرده‌اید یا صفحه جابه‌جا شده است.</p>
        <a className="v-btn v-btn-primary" href="/">
          بازگشت به خانه
        </a>
      </div>
    </main>
  );
}
