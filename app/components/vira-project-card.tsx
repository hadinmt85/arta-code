import { memberBySlug } from "../data";
import type { PortfolioProject } from "../portfolio-data";
import type { CSSVars } from "../types";
import { ArrowUpLeft } from "./vira-icons";

export default function ViraProjectCard({ project }: { project: PortfolioProject }) {
  const member = memberBySlug[project.member];

  const media = project.image ? (
    <div className="v-project-image">
      <img src={project.image} alt={project.alt} loading="lazy" />
    </div>
  ) : (
    <div
      className="v-project-image v-project-placeholder"
      style={{ "--accent": project.accent } as CSSVars}
    >
      <span>{project.initial}</span>
      <small>جای نمونه‌کار</small>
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
          {media}
        </a>
      ) : (
        media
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
