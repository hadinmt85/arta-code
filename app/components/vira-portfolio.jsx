"use client";

import { useMemo, useState } from "react";
import { ArrowUpLeft } from "./vira-icons";

const filters = [
  { id: "all", label: "همه پروژه‌ها" },
  { id: "shop", label: "فروشگاه اینترنتی" },
  { id: "menu", label: "منوی آنلاین" },
  { id: "corporate", label: "سایت شرکتی" },
  { id: "tool", label: "ابزار آنلاین" },
];

const projects = [
  {
    id: "fesqely",
    title: "فسقلی‌شاپ",
    category: "فروشگاه اینترنتی",
    filter: "shop",
    image: "/work/fesqely.jpg",
    alt: "نمونه‌کار فسقلی‌شاپ",
    href: "https://fesqely.com",
  },
  {
    id: "kafeyar",
    title: "کافه‌یار",
    category: "منوی آنلاین",
    filter: "menu",
    image: "/work/kafeyar.jpg",
    alt: "نمونه‌کار کافه‌یار",
    href: "https://menu-online-fawn.vercel.app",
  },
  {
    id: "hadistore",
    title: "هادی دیجیتال",
    category: "فروشگاه اینترنتی",
    filter: "shop",
    image: "/work/hadistore.jpg",
    alt: "نمونه‌کار هادی دیجیتال",
    href: "https://hadi-digital.ir",
  },
  {
    id: "andishearta",
    title: "اندیشه آرتا",
    category: "سایت شرکتی",
    filter: "corporate",
    image: "/work/andishearta.jpg",
    alt: "نمونه‌کار اندیشه آرتا",
  },
  {
    id: "price",
    title: "مقایسهٔ قیمت گوشی",
    category: "ابزار آنلاین",
    filter: "tool",
    image: "/work/price.jpg",
    alt: "نمونه‌کار مقایسهٔ قیمت گوشی",
    href: "https://github.com/asgharnasiri1990/AiProjects/tree/main/price-compare",
  },
  {
    id: "mahdieh",
    title: "پروژهٔ مهدیه",
    category: "در حال ساخت",
    filter: "soon",
    initial: "م",
    accent: "var(--pink)",
  },
  {
    id: "amin",
    title: "پروژهٔ امین",
    category: "در حال ساخت",
    filter: "soon",
    initial: "ا",
    accent: "var(--mint)",
  },
  {
    id: "behnaz",
    title: "پروژهٔ بهناز",
    category: "در حال ساخت",
    filter: "soon",
    initial: "ب",
    accent: "var(--sky)",
  },
];

export default function ViraPortfolio() {
  const [active, setActive] = useState("all");
  const visible = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.filter === active)),
    [active],
  );

  return (
    <div className="v-portfolio-inner">
      <div className="v-filters" role="group" aria-label="فیلتر نمونه‌کارها">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={active === filter.id ? "active" : ""}
            aria-pressed={active === filter.id}
            onClick={() => setActive(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="v-project-grid">
        {visible.map((project) => {
          const media = project.image ? (
            <div className="v-project-image">
              <img src={project.image} alt={project.alt} loading="lazy" />
            </div>
          ) : (
            <div
              className="v-project-image v-project-placeholder"
              style={{ "--accent": project.accent }}
            >
              <span>{project.initial}</span>
              <small>جای نمونه‌کار</small>
            </div>
          );

          return (
            <article className="v-project" key={project.id}>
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
        })}
      </div>
    </div>
  );
}
