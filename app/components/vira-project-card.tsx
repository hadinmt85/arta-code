import { memberBySlug } from "../data";
import { fullPageProjects } from "../portfolio-full-images";
import type { PortfolioProject } from "../portfolio-data";
import type { CSSVars } from "../types";
import { ArrowUpLeft } from "./vira-icons";

function displayUrl(href: string) {
  try {
    const url = new URL(href);
    const path = url.pathname.replace(/\/$/, "");
    return `${url.hostname.replace(/^www\./, "")}${path}`;
  } catch {
    return href.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
}

export default function ViraProjectCard({ project }: { project: PortfolioProject }) {
  const member = memberBySlug[project.member];
  const url = project.href ? displayUrl(project.href) : "در حال ساخت";
  const fullImage =
    project.href && fullPageProjects.has(project.id) ? `/work/full/${project.id}.webp` : undefined;

  const media = project.image ? (
    fullImage ? (
      <div className="v-project-scroll">
        <img src={fullImage} alt={project.alt ?? project.title} loading="lazy" decoding="async" />
      </div>
    ) : (
      <div className="v-project-image">
        <img src={project.image} alt={project.alt ?? project.title} loading="lazy" />
      </div>
    )
  ) : (
    <div
      className="v-project-image v-project-placeholder"
      style={{ "--accent": project.accent } as CSSVars}
    >
      <span>{project.initial}</span>
      <small>جای نمونه‌کار</small>
    </div>
  );

  const frame = (
    <div className={`v-project-browser${project.href ? "" : " v-project-browser--soon"}`}>
      <div className="v-project-browser-bar">
        <span className="v-project-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="v-project-url">
          <span className="v-project-url-icon" aria-hidden="true">
            ⌁
          </span>
          <span className="v-project-url-text">{url}</span>
        </span>
        <span className="v-project-browser-menu" aria-hidden="true">
          ⋯
        </span>
      </div>
      <div
        className="v-project-shot"
        style={project.image ? { backgroundImage: `url(${project.image})` } : undefined}
      >
        {media}
        {project.href ? (
          <span className="v-project-overlay">
            <span className="v-project-visit">
              مشاهدهٔ سایت
              <ArrowUpLeft size={13} />
            </span>
          </span>
        ) : null}
      </div>
    </div>
  );

  return (
    <article className="v-project">
      {project.href ? (
        <a
          className="v-project-media-link"
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`مشاهدهٔ ${project.title}`}
        >
          {frame}
        </a>
      ) : (
        frame
      )}
      <div className="v-project-bottom">
        <div>
          <small>{project.category}</small>
          <h3>{project.title}</h3>
          <span className="v-project-author">
            ساخته‌شده توسط <b>{member?.short}</b>
          </span>
        </div>
        {project.href ? (
          <a
            className="v-project-link"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`مشاهدهٔ ${project.title}`}
          >
            <ArrowUpLeft size={15} />
          </a>
        ) : (
          <span className="v-project-soon">به‌زودی</span>
        )}
      </div>
    </article>
  );
}
