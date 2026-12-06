import Link from "next/link";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import SectionHead from "./components/section-head";
import Portfolio from "./components/portfolio";
import Faq from "./components/faq";
import ContactForm from "./components/contact-form";
import MemberPhoto from "./components/member-photo";
import {
  ArrowIcon,
  CheckIcon,
  ClockIcon,
  PhoneIcon,
  PinIcon,
  StarIcon,
  TelegramIcon,
  UserIcon,
  UsersIcon,
} from "./components/icons";
import {
  businessTypes,
  included,
  services,
  steps,
  team,
  values,
} from "./data";

const valueIcons = {
  user: UserIcon,
  users: UsersIcon,
  pin: PinIcon,
};

const marqueeItems = [
  "سایت شرکتی",
  "فروشگاه اینترنتی",
  "منوی آنلاین",
  "ربات تلگرام",
  "طراحی رابط کاربری",
  "پنل مدیریت",
  "پشتیبانی",
];

const faDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const marqueeSets = Array.from({ length: 5 }, () => marqueeItems).flat();

function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((group) => (
          <div className="ticker__group" key={group}>
            {marqueeSets.map((item, index) => (
              <span className="ticker__item" key={`${group}-${index}-${item}`}>
                {item}
                <StarIcon size={14} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__copy">
              <p className="eyebrow">
                <span className="eyebrow__star" aria-hidden="true">
                  <StarIcon size={13} />
                </span>
                اردبیل · تیم هفت‌نفرهٔ وب
              </p>

              <h1 className="hero__title" id="hero-title">
                تیم طراحی و{" "}
                <span className="hl hl--blue">برنامه‌نویسی وب</span>{" "}
                <span className="hl-underline">در اردبیل</span>
              </h1>

              <p className="hero__lead">
                سایت شرکتی، فروشگاه اینترنتی، منوی آنلاین و ربات تلگرام برای
                کسب‌وکارها می‌سازیم.
              </p>

              <div className="hero__actions">
                <a className="btn btn--orange" href="#contact">
                  درخواست برآورد
                  <ArrowIcon />
                </a>
                <a className="btn" href="#work">
                  دیدن نمونه‌کارها
                </a>
              </div>

              <div className="hero-team">
                <ul className="avatar-stack" aria-label="اعضای تیم">
                  {team.map((member) => (
                    <li key={member.slug}>
                      <MemberPhoto
                        member={member}
                        className="avatar-img"
                        loading="eager"
                      />
                    </li>
                  ))}
                </ul>
                <div className="hero-team__text">
                  <span>هفت نفر، یک تیم</span>
                  <p>امیررضا، هادی، اصغر، مهدیه، امین، نیما، و بهناز</p>
                </div>
              </div>
            </div>

            <div className="hero__art" aria-hidden="true">
              <div className="ticket">
                <div className="ticket__top">
                  <span>ARTA CODE</span>
                  <span>NO. 0007</span>
                </div>
                <div className="ticket__body">
                  <div className="ticket__big">۷</div>
                  <div className="ticket__info">
                    <strong>یک تیم کامل</strong>
                    <span>طراحی · فرانت‌اند · بک‌اند</span>
                    <span>ربات · پشتیبانی</span>
                  </div>
                </div>
                <div className="ticket__perf" />
                <div className="ticket__bottom">
                  <span>ARDEBIL / IRAN</span>
                  <span className="barcode" />
                </div>
              </div>
              <span className="sticker sticker--orange">آمادهٔ پروژه</span>
              <span className="sticker sticker--blue">۷ تخصص</span>
              <span className="hero__spark">✳</span>
            </div>
          </div>
        </section>

        <Ticker />

        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="container">
            <SectionHead
              index="۰۱"
              kicker="درباره ما"
              titleId="about-title"
              title={
                <>
                  ما هفت طراح و برنامه‌نویس وب در اردبیل هستیم که به‌عنوان{" "}
                  <span className="mark">یک تیم</span> کار می‌کنیم.
                </>
              }
            />

            <div className="values">
              {values.map((value, index) => {
                const Icon = valueIcons[value.icon];
                return (
                  <article
                    className="value-card"
                    key={value.title}
                    style={{ "--accent": value.color }}
                  >
                    <span className="value-card__icon" aria-hidden="true">
                      <Icon size={26} />
                    </span>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                    <span className="value-card__num" aria-hidden="true">
                      {faDigits(index + 1)}
                    </span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section work" id="work" aria-labelledby="work-title">
          <div className="container">
            <SectionHead
              light
              index="۰۲"
              kicker="نمونه‌کارها"
              titleId="work-title"
              title="کار هر عضو را جدا هم می‌توانید ببینید"
              lead="پروژه‌های واقعی تیم و جاهایی که هنوز منتظر نمونه‌کاریم."
            />
            <Portfolio />
          </div>
        </section>

        <section className="section team" id="team" aria-labelledby="team-title">
          <div className="container">
            <SectionHead
              index="۰۳"
              kicker="تیم"
              titleId="team-title"
              title="با هر کدام مستقیم حرف بزنید"
              lead="هفت نفر با تخصص‌های مختلف، کنار هم."
            />

            <div className="team-grid">
              {team.map((member, index) => (
                <Link
                  key={member.slug}
                  href={`/team/${member.slug}`}
                  className="team-card"
                  style={{ "--accent": member.color }}
                >
                  <div className="team-card__photo">
                    {member.lead && (
                      <span className="team-card__lead">سرپرست تیم</span>
                    )}
                    <MemberPhoto
                      member={member}
                      className="team-img"
                      variant="portrait"
                      width="400"
                      height="500"
                      loading={index < 4 ? "eager" : "lazy"}
                    />
                  </div>
                  <div className="team-card__body">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                    <span className="team-card__link">
                      صفحهٔ شخصی
                      <ArrowIcon size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section services"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="container">
            <SectionHead
              light
              index="۰۴"
              kicker="خدمات"
              titleId="services-title"
              title="قیمت را بعد از گفت‌وگو برآورد می‌کنیم"
              lead="از سایت شرکتی تا فروشگاه و ربات؛ هر چه لازم دارید."
            />

            <div className="services-grid">
              {services.map((service, index) => (
                <article
                  className="service-card"
                  key={service.title}
                  style={{ "--accent": service.color }}
                >
                  <span className="service-card__num" aria-hidden="true">
                    {faDigits(index + 1)}
                  </span>
                  <h3>{service.title}</h3>
                  <span className="service-card__arrow" aria-hidden="true">
                    <ArrowIcon size={22} />
                  </span>
                </article>
              ))}
            </div>

            <div className="biz">
              <h3>برای چه کسب‌وکارهایی کار کرده‌ایم</h3>
              <div className="biz__grid">
                {businessTypes.map((type) => (
                  <a
                    className="biz-card"
                    key={type.title}
                    href="#work"
                    style={{ "--accent": type.color }}
                  >
                    <span className="biz-card__title">{type.title}</span>
                    <span className="biz-card__example">{type.example}</span>
                    <ArrowIcon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="included">
              <div className="included__intro">
                <span className="kicker kicker--ink">در هر پروژه</span>
                <h3>این‌ها همیشه جزو تحویل هستند</h3>
              </div>
              <ul className="included__list">
                {included.map((item) => (
                  <li key={item}>
                    <span className="included__check" aria-hidden="true">
                      <CheckIcon size={16} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          className="section process"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="container">
            <SectionHead
              index="۰۵"
              kicker="روند کار"
              titleId="process-title"
              title="از گفت‌وگو تا تحویل"
              lead="چهار قدم روشن، بدون ابهام."
            />

            <div className="process-grid">
              {steps.map((step, index) => (
                <article
                  className="step-card"
                  key={step.title}
                  style={{ "--accent": step.color }}
                >
                  <span className="step-card__num" aria-hidden="true">
                    {faDigits(index + 1)}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <div className="container faq__grid">
            <div className="faq__intro">
              <SectionHead
                index="۰۶"
                kicker="سؤالات رایج"
                titleId="faq-title"
                title="سؤال‌هایتان را جواب می‌دهیم"
                lead="اگر جواب سوالتان اینجا نبود، مستقیم بپرسید."
              />
              <a className="btn btn--ink" href="#contact">
                سؤال دیگری دارید؟ بپرسید
                <ArrowIcon />
              </a>
              <span className="faq__mark" aria-hidden="true">
                ؟
              </span>
            </div>

            <Faq />
          </div>
        </section>

        <section
          className="section contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="container contact__grid">
            <div className="contact__intro">
              <SectionHead
                index="۰۷"
                kicker="شروع کنیم"
                titleId="contact-title"
                title="از پروژه‌تان برایمان بگویید"
                lead="فرم را پر کنید؛ برآورد هزینه و زمان را در تلگرام یا با تماس تلفنی می‌گیرید."
              />

              <ul className="contact-list">
                <li>
                  <span className="contact-list__icon" aria-hidden="true">
                    <PhoneIcon />
                  </span>
                  <div>
                    <span>تلفن و واتساپ</span>
                    <strong className="is-muted">به‌زودی اعلام می‌شود</strong>
                  </div>
                </li>
                <li>
                  <span className="contact-list__icon" aria-hidden="true">
                    <TelegramIcon />
                  </span>
                  <div>
                    <span>تلگرام</span>
                    <strong className="is-muted">به‌زودی اعلام می‌شود</strong>
                  </div>
                </li>
                <li>
                  <span className="contact-list__icon" aria-hidden="true">
                    <PinIcon />
                  </span>
                  <div>
                    <span>محل</span>
                    <strong>اردبیل</strong>
                  </div>
                </li>
                <li>
                  <span className="contact-list__icon" aria-hidden="true">
                    <ClockIcon />
                  </span>
                  <div>
                    <span>ساعت کاری</span>
                    <strong className="is-muted">به‌زودی اعلام می‌شود</strong>
                  </div>
                </li>
              </ul>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
