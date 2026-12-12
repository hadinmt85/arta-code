import { notFound } from "next/navigation";
import ViraHeader from "../../components/vira-header";
import ViraFooter from "../../components/vira-footer";
import ViraProjectCard from "../../components/vira-project-card";
import DnaBackground from "../../components/dna-background";
import { ArrowLeft, ArrowUpLeft } from "../../components/vira-icons";
import type { CSSVars } from "../../types";
import { memberBySlug, team } from "../../data";
import { portfolioProjects } from "../../portfolio-data";

export function generateStaticParams() {
  return team.map((member) => ({ slug: member.slug }));
}

type TeamPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: TeamPageProps) {
  const { slug } = await params;
  const member = memberBySlug[slug];

  if (!member) return { title: "عضو پیدا نشد" };

  return {
    title: member.name,
    description: `${member.name} — ${member.role} در تیم طراحی و برنامه‌نویسی وب آرتا کد در اردبیل.`,
  };
}

export default async function TeamMemberPage({ params }: TeamPageProps) {
  const { slug } = await params;
  const member = memberBySlug[slug];

  if (!member) notFound();

  const others = team.filter((item) => item.slug !== member.slug);
  const memberProjects = portfolioProjects.filter(
    (project) => project.member === member.slug,
  );

  return (
    <div className="v-profile">
      <ViraHeader />

      <main id="top" className="v-profile-main">
        <DnaBackground variant="neon" className="v-dna-profile" intensity={0.85} />
        <div className="v-container">
          <a className="v-back" href="/#team">
            <ArrowUpLeft size={14} />
            بازگشت به تیم
          </a>

          <div className="v-profile-grid">
            <div className="v-profile-photo" style={{ "--accent": member.color } as CSSVars}>
              {member.photo ? (
                <img src={member.photo} alt={member.name} width="480" height="600" />
              ) : (
                <span className="v-avatar-fallback" aria-hidden="true">
                  {member.initial}
                </span>
              )}
            </div>

            <div className="v-profile-info">
              <span className="v-section-kicker">THE TEAM / 03</span>
              <h1>{member.name}</h1>
              <span className="v-profile-role">{member.role}</span>
              <p className="v-profile-lead">
                یکی از هفت نفر تیم آرتا کد در اردبیل. برای صحبت دربارهٔ پروژه، مستقیم با ما
                در تماس باشید و دربارهٔ ایده‌تان حرف بزنیم.
              </p>
              <div className="v-profile-actions">
                <a className="v-btn v-btn-primary" href="/#contact">
                  درخواست برآورد
                  <ArrowLeft size={16} />
                </a>
                <a className="v-btn v-btn-ghost" href="/#portfolio">
                  نمونه‌کارهای تیم
                </a>
              </div>
            </div>
          </div>

          <section className="v-profile-projects" aria-labelledby="member-projects-title">
            <div className="v-profile-projects-head">
              <div>
                <span className="v-section-kicker">SELECTED WORKS</span>
                <h2 id="member-projects-title">نمونه‌کارهای {member.short}</h2>
              </div>
              <a className="v-btn v-btn-ghost" href="/#portfolio">
                همهٔ نمونه‌کارها
              </a>
            </div>

            {memberProjects.length > 0 ? (
              <div className="v-project-grid v-profile-project-grid">
                {memberProjects.map((project) => (
                  <ViraProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="v-profile-empty">
                <span>به‌زودی</span>
                <p>هنوز نمونه‌کاری از {member.short} منتشر نشده است؛ به‌زودی اینجا قرار می‌گیرد.</p>
              </div>
            )}
          </section>

          <section className="v-profile-others" aria-labelledby="others-title">
            <h2 id="others-title">بقیهٔ تیم</h2>
            <ul>
              {others.map((item) => (
                <li key={item.slug}>
                  <a href={`/team/${item.slug}`}>
                    {item.photo ? (
                      <img src={item.photo} alt={item.name} width="48" height="48" loading="lazy" />
                    ) : (
                      <span className="v-avatar-fallback" style={{ "--accent": item.color } as CSSVars} aria-hidden="true">
                        {item.initial}
                      </span>
                    )}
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

      <ViraFooter />
    </div>
  );
}
