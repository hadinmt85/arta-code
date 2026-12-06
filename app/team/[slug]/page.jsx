import { notFound } from "next/navigation";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import MemberPhoto from "../../components/member-photo";
import { ArrowIcon, PinIcon, UsersIcon } from "../../components/icons";
import { memberBySlug, team } from "../../data";

export function generateStaticParams() {
  return team.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const member = memberBySlug[slug];

  if (!member) {
    return { title: "عضو پیدا نشد" };
  }

  return {
    title: member.name,
    description: `${member.name} — ${member.role} در تیم طراحی و برنامه‌نویسی وب اردبیل.`,
  };
}

export default async function TeamMemberPage({ params }) {
  const { slug } = await params;
  const member = memberBySlug[slug];

  if (!member) notFound();

  const others = team.filter((item) => item.slug !== member.slug);

  return (
    <div className="profile-page">
      <SiteHeader />

      <main id="main" className="profile-main">
        <div className="container">
          <a className="back-link" href="/#team">
            <ArrowIcon size={18} />
            بازگشت به تیم
          </a>

          <div className="profile-grid">
            <div
              className="profile-photo"
              style={{ "--accent": member.color }}
            >
              <span className="profile-photo__tape" aria-hidden="true" />
              <MemberPhoto
                member={member}
                className="profile-img"
                variant="profile"
                width="480"
                height="600"
              />
            </div>

            <div className="profile-info">
              <span className="kicker">
                <span className="kicker__index">۰۳</span>
                عضو تیم
              </span>
              <h1>{member.name}</h1>
              <p
                className="profile-role"
                style={{ "--accent": member.color }}
              >
                {member.role}
              </p>
              <p className="profile-lead">
                یکی از هفت نفر تیم طراحی و برنامه‌نویسی وب در اردبیل. برای صحبت
                دربارهٔ پروژه، مستقیم با ما در تماس باشید.
              </p>

              <div className="profile-actions">
                <a className="btn btn--orange" href="/#contact">
                  درخواست برآورد
                  <ArrowIcon />
                </a>
                <a className="btn" href="/#work">
                  نمونه‌کارهای تیم
                </a>
              </div>

              <div className="profile-meta">
                <span>
                  <PinIcon size={18} />
                  اردبیل
                </span>
                <span>
                  <UsersIcon size={18} />
                  ۷ نفر، یک تیم
                </span>
              </div>
            </div>
          </div>

          <section className="profile-others" aria-labelledby="others-title">
            <h2 id="others-title">بقیهٔ تیم</h2>
            <ul>
              {others.map((item) => (
                <li key={item.slug}>
                  <a href={`/team/${item.slug}`}>
                    <MemberPhoto member={item} className="mini-img" />
                    <span>
                      <strong>{item.short}</strong>
                      <small>{item.role}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
