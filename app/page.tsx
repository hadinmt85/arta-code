import ViraHeader from "./components/vira-header";
import ViraFooter from "./components/vira-footer";
import TeamSlider from "./components/team-slider";
import ViraPortfolio from "./components/vira-portfolio";
import ViraFaq from "./components/vira-faq";
import ViraContactForm from "./components/vira-contact-form";
import DnaBackground from "./components/dna-background";
import { ServiceIcon, ArrowLeft, ArrowUpLeft } from "./components/vira-icons";
import type { CSSVars } from "./types";
import { steps, team, values } from "./data";

const services = [
  {
    title: "طراحی وب سایت",
    desc: "طراحی زیبا و کارآمد متناسب با کسب‌وکار شما",
    icon: "monitor",
    hue: 0,
  },
  {
    title: "فروشگاه اینترنتی",
    desc: "فروشگاه آنلاین با پرداخت، سبد خرید و مدیریت سفارش",
    icon: "cart",
    hue: 1,
  },
  {
    title: "طراحی رابط کاربری",
    desc: "طراحی رابط و تجربهٔ کاربری حرفه‌ای و اختصاصی",
    icon: "pen",
    hue: 2,
  },
  {
    title: "منوی آنلاین",
    desc: "منوی دیجیتال کافه و رستوران، فارسی و مناسب گوشی",
    icon: "book",
    hue: 3,
  },
  {
    title: "ربات تلگرام",
    desc: "ربات سفارش، پشتیبانی و اطلاع‌رسانی در تلگرام",
    icon: "bot",
    hue: 0,
  },
  {
    title: "پنل مدیریت",
    desc: "پنل مدیریت فارسی برای کنترل کامل محتوا",
    icon: "panel",
    hue: 1,
  },
  {
    title: "صفحهٔ فرود",
    desc: "صفحهٔ فرود سریع برای کمپین‌های تبلیغاتی",
    icon: "target",
    hue: 2,
  },
  {
    title: "نگهداری و میزبانی",
    desc: "پشتیبانی، نگهداری و میزبانی امن سایت",
    icon: "server",
    hue: 3,
  },
];

const stats = [
  { value: "+۷", label: "متخصص کنار هم", icon: "users" },
  { value: "+۱۰", label: "پروژهٔ منتشرشده", icon: "folder" },
  { value: "۱۰۰٪", label: "طراحی اختصاصی", icon: "shield" },
];

const clientLogos = [
  { en: "FESQELY", fa: "فسقلی‌شاپ" },
  { en: "KAFEYAR", fa: "کافه‌یار" },
  { en: "HADI DIGITAL", fa: "هادی دیجیتال" },
  { en: "ANDISHEH ARTA", fa: "اندیشه آرتا" },
  { en: "PRICE COMPARE", fa: "مقایسه قیمت" },
  { en: "MENU ONLINE", fa: "منوی آنلاین" },
  { en: "ARTA CODE", fa: "آرتا کد" },
  { en: "ARDEBIL", fa: "اردبیل" },
];

const plans = [
  {
    tone: 0,
    title: "وب سایت شرکتی",
    desc: "مناسب برای معرفی حرفه‌ای کسب‌وکار",
    badge: "مناسب کسب‌وکار",
    features: [
      "طراحی وب سایت اختصاصی",
      "پنل مدیریت فارسی",
      "نمایش درست روی گوشی",
      "ثبت دامنه و هاست",
      "گواهی امنیتی SSL",
      "آموزش و پشتیبانی بعد از تحویل",
    ],
  },
  {
    tone: 1,
    title: "وب سایت فروشگاهی",
    desc: "راه‌اندازی فروشگاه آنلاین حرفه‌ای",
    badge: "پرفروش",
    features: [
      "طراحی فروشگاه اینترنتی",
      "سبد خرید و درگاه پرداخت",
      "مدیریت محصولات و سفارش‌ها",
      "پیامک سفارش برای مشتری",
      "دامنه، هاست و SSL",
      "پشتیبانی و به‌روزرسانی",
    ],
  },
  {
    tone: 2,
    title: "وب سایت اختصاصی",
    desc: "طراحی سفارشی مطابق نیاز کسب‌وکار",
    badge: "کاملاً اختصاصی",
    features: [
      "طراحی رابط کاربری اختصاصی",
      "توسعهٔ سفارشی با Next.js",
      "پنل مدیریت اختصاصی",
      "ربات تلگرام و API",
      "دامنه، هاست و SSL",
      "پشتیبانی بلندمدت",
    ],
  },
];

const processNotes = [
  "نیازتان را می‌شنویم و برآورد هزینه و زمان را مکتوب می‌فرستیم.",
  "طرح صفحه‌ها را می‌بینید و تا تأیید شما اصلاح می‌کنیم.",
  "سایت را می‌سازیم و نسخهٔ آزمایشی را برای بررسی در اختیارتان می‌گذاریم.",
  "سایت روی دامنهٔ شما بالا می‌آید و کار با پنل را یاد می‌گیرید.",
];

const contactMeta = [
  { icon: "phone", label: "تلفن و واتساپ", value: "به‌زودی اعلام می‌شود" },
  { icon: "telegram", label: "تلگرام", value: "به‌زودی اعلام می‌شود" },
  { icon: "pin", label: "محل", value: "اردبیل" },
  { icon: "clock", label: "ساعت کاری", value: "به‌زودی اعلام می‌شود" },
];

const faDigits = (value: number) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

export default function HomePage() {
  return (
    <>
      <ViraHeader />

      <main id="top">
        <section className="v-hero">
          <DnaBackground variant="aurora" className="v-dna-hero" intensity={1.05} />
          <div className="v-hero-halo" aria-hidden="true" />
          <div className="v-container v-hero-grid">
            <div className="v-hero-copy">
              <h1>
                <span className="v-hero-line1">آرتا کد،</span>
                <span className="v-hero-line2">تیم طراحی و برنامه‌نویسی وب</span>
              </h1>
              <p className="v-hero-desc">
                سایت شرکتی، فروشگاه اینترنتی، منوی آنلاین و ربات تلگرام برای کسب‌وکارها
                می‌سازیم. از اردبیل، همراه کسب‌وکار شما در مسیر رشد دیجیتال.
              </p>
              <div className="v-actions">
                <a className="v-btn v-btn-primary" href="#contact">
                  درخواست برآورد
                  <ArrowLeft size={17} />
                </a>
                <a className="v-btn v-btn-ghost" href="#portfolio">
                  دیدن نمونه‌کارها
                </a>
              </div>
              <div className="v-hero-stats">
                {stats.map((stat) => (
                  <div className="v-stat" key={stat.label}>
                    <span className="v-stat-icon" aria-hidden="true">
                      <ServiceIcon name={stat.icon} size={18} />
                    </span>
                    <div>
                      <strong>{stat.value}</strong>
                      <small>{stat.label}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="v-hero-visual">
              <img
                className="v-hero-img"
                src="/images/hero-arta2.png"
                alt="نمای طراحی وب‌سایت و پنل اختصاصی آرتا کد"
                width="1672"
                height="941"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <section className="v-section v-services" id="services">
          <div className="v-container">
            <div className="v-heading">
              <span className="v-section-kicker">WHAT WE DO / 01</span>
              <h2>خدمات آرتا کد</h2>
              <p>راهکارهایی کامل برای رشد و توسعه کسب‌وکار شما</p>
            </div>
            <div className="v-services-grid">
              {services.map((service) => (
                <article className="v-service-card" key={service.title}>
                  <span className={`v-service-icon v-hue-${service.hue}`} aria-hidden="true">
                    <ServiceIcon name={service.icon} size={23} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v-why" id="about">
          <div className="v-why-photo" aria-hidden="true">
            <div className="v-why-collage">
              {team.map((member) => (
                <div className="v-why-face" key={member.slug}>
                  {member.photo ? (
                    <img src={member.photo} alt="" loading="eager" />
                  ) : (
                    <span
                      className="v-why-initial"
                      style={{ "--accent": member.color } as CSSVars}
                    >
                      {member.initial}
                    </span>
                  )}
                </div>
              ))}
              <div className="v-why-team-badge">
                <img src="/images/logos.png" alt="" width="42" height="42" />
                <span>۷ نفر، یک تیم</span>
              </div>
            </div>
            <div className="v-why-photo-overlay" />
          </div>

          <div className="v-container v-why-inner">
            <div className="v-why-body">
              <span className="v-why-mark" aria-hidden="true">
                <img src="/images/logos.png" alt="" />
              </span>
              <span className="v-why-kicker">درباره ما</span>
              <h2>با آرتا کد هوشمندانه آیندهٔ دیجیتال خود را بسازید!</h2>
              <p>
                ما هفت طراح و برنامه‌نویس وب در اردبیل هستیم که به‌عنوان یک تیم کار می‌کنیم.
                هر کدام در کاری قوی‌تریم و برای ساختن یک تجربهٔ خوب، کنار هم قرار می‌گیریم.
              </p>
              <div className="v-why-pillars">
                {values.map((value, index) => (
                  <article
                    className={`v-why-pillar v-why-tone-${["cyan", "amber", "azur"][index]}`}
                    key={value.title}
                  >
                    <span className="v-why-pillar-icon" aria-hidden="true" />
                    <strong>{value.title}</strong>
                    <small>{value.text}</small>
                  </article>
                ))}
              </div>
              <div className="v-why-actions">
                <a className="v-why-cta" href="#portfolio">
                  مشاهده نمونه‌کارهای آرتا کد
                  <ArrowLeft size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="v-section v-clients">
          <div className="v-container">
            <h2 className="v-clients-title">مورد اعتماد کسب‌وکارهایی که می‌شناسید</h2>
            <div className="v-clients-grid">
              {clientLogos.map((client) => (
                <span className="v-client" key={client.en}>
                  <b>{client.en}</b>
                  <small>{client.fa}</small>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="v-section v-team" id="team">
          <div className="v-container">
            <div className="v-heading">
              <span className="v-section-kicker">THE TEAM / 03</span>
              <h2>تیم آرتا کد</h2>
              <p>با هر کدام مستقیم حرف بزنید؛ هفت نفر، یک استاندارد.</p>
            </div>
            <TeamSlider />
          </div>
        </section>

        <section className="v-section v-plans" id="plans">
          <div className="v-container">
            <div className="v-heading">
              <span className="v-section-kicker">WEBSITE PLANS / 04</span>
              <h2>مسیرهای شروع همکاری</h2>
              <p>قیمت را بعد از گفت‌وگو برآورد می‌کنیم.</p>
            </div>
            <div className="v-plans-grid">
              {plans.map((plan) => (
                <article className={`v-plan v-plan-${plan.tone}`} key={plan.title}>
                  <div className="v-plan-top">
                    <span className="v-plan-symbol" aria-hidden="true">
                      <ServiceIcon name="award" size={30} />
                    </span>
                    <span className="v-plan-badge">{plan.badge}</span>
                  </div>
                  <h3>{plan.title}</h3>
                  <p>{plan.desc}</p>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <span aria-hidden="true">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a className="v-btn v-btn-white v-plan-cta" href="#contact">
                    دریافت برآورد
                    <ArrowLeft size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v-section v-portfolio" id="portfolio">
          <div className="v-container">
            <div className="v-heading">
              <span className="v-section-kicker">SELECTED WORKS / 05</span>
              <h2>نمونه‌کارهای طراحی وب آرتا کد</h2>
              <p>منتخبی از پروژه‌های طراحی و توسعهٔ وب‌سایت</p>
            </div>
            <ViraPortfolio />
          </div>
        </section>

        <section className="v-section v-process" id="process">
          <div className="v-container">
            <div className="v-heading">
              <span className="v-section-kicker">PROCESS / 06</span>
              <h2>روند کار</h2>
              <p>چهار قدم روشن تا سایت شما</p>
            </div>
            <div className="v-process-grid">
              {steps.map((step, index) => (
                <article className="v-process-card" key={step.title}>
                  <div className={`v-process-art v-process-art--${index + 1}`}>
                    <span className="v-process-art-num">{faDigits(index + 1)}</span>
                    <span className="v-process-art-label">STEP {faDigits(index + 1)}</span>
                  </div>
                  <div className="v-process-body">
                    <small>STEP {faDigits(index + 1)}</small>
                    <h3>{step.title}</h3>
                    <p>{processNotes[index]}</p>
                    <a href="#contact">
                      شروع این مرحله
                      <ArrowUpLeft size={12} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v-section v-faq-contact" id="contact">
          <DnaBackground variant="mesh" className="v-dna-contact" intensity={0.85} />
          <div className="v-container">
            <div className="v-heading">
              <span className="v-section-kicker">FAQ / 07</span>
              <h2>سؤال‌هایتان را جواب می‌دهیم</h2>
              <p>اگر جواب سوالتان اینجا نبود، مستقیم برایمان بنویسید.</p>
            </div>

            <div className="v-faq-contact-grid">
              <div className="v-faq-col" id="faq">
                <h3 className="v-subheading">سؤالات رایج</h3>
                <ViraFaq />
              </div>

              <div className="v-contact-col">
                <ViraContactForm />
                <div className="v-contact-meta">
                  {contactMeta.map((item) => (
                    <div key={item.label}>
                      <span className="v-contact-meta-icon" aria-hidden="true">
                        <ServiceIcon name={item.icon} size={17} />
                      </span>
                      <span>
                        <small>{item.label}</small>
                        <strong>{item.value}</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ViraFooter />
    </>
  );
}
