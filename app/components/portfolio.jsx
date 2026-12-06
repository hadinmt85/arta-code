"use client";

import { useMemo, useState } from "react";
import { memberBySlug, projects, team } from "../data";
import { ArrowIcon, PlusIcon } from "./icons";

const filters = [{ slug: "all", short: "همه" }, ...team];

export default function Portfolio() {
  const [active, setActive] = useState("all");

  const visible = useMemo(
    () =>
      active === "all"
        ? projects
        : projects.filter((project) => project.member === active),
    [active],
  );

  return (
    <div className="portfolio">
      <div
        className="filters"
        role="group"
        aria-label="نمایش نمونه‌کار بر اساس عضو"
      >
        {filters.map((filter) => {
          const count =
            filter.slug === "all"
              ? projects.length
              : projects.filter((project) => project.member === filter.slug)
                  .length;
          return (
            <button
              key={filter.slug}
              type="button"
              className={`filter${active === filter.slug ? " is-active" : ""}`}
              aria-pressed={active === filter.slug}
              onClick={() => setActive(filter.slug)}
            >
              {filter.short}
              <span className="filter__count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="work-grid">
        {visible.map((project, index) => {
          const member = memberBySlug[project.member];
          const isLatinDomain = /^[a-z]/i.test(project.domain);
          const card = (
            <>
              <div className="work-card__media">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width="800"
                    height="500"
                    loading={index < 2 ? "eager" : "lazy"}
                  />
                ) : (
                  <div
                    className="work-card__empty"
                    style={{ "--accent": member.color }}
                  >
                    <span className="work-card__plus" aria-hidden="true">
                      <PlusIcon size={30} />
                    </span>
                    <span>جای نمونه‌کار</span>
                  </div>
                )}
                {project.placeholder && (
                  <span className="work-card__soon">به‌زودی</span>
                )}
              </div>
              <div className="work-card__body">
                <div className="work-card__head">
                  <h3>{project.title}</h3>
                  <span
                    className="member-chip"
                    style={{ "--accent": member.color }}
                  >
                    {member.short}
                  </span>
                </div>
                <p className="work-card__desc">{project.description}</p>
                <div className="work-card__foot">
                  <span className="work-card__credit">
                    ساخته‌شده توسط <b>{member.short}</b>
                  </span>
                  <span
                    className="work-card__domain"
                    dir={isLatinDomain ? "ltr" : "rtl"}
                  >
                    {project.domain}
                    {project.href && <ArrowIcon size={15} />}
                  </span>
                </div>
              </div>
            </>
          );

          if (project.href) {
            return (
              <a
                key={project.id}
                className="work-card"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {card}
              </a>
            );
          }

          return (
            <article
              key={project.id}
              className={`work-card${project.placeholder ? " work-card--placeholder" : ""}`}
            >
              {card}
            </article>
          );
        })}
      </div>
    </div>
  );
}
