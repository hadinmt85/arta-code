"use client";

import { useMemo, useState } from "react";
import { portfolioProjects } from "../portfolio-data";
import ViraProjectCard from "./vira-project-card";

const filters = [
  { id: "all", label: "همه پروژه‌ها" },
  { id: "shop", label: "فروشگاه اینترنتی" },
  { id: "menu", label: "منوی آنلاین" },
  { id: "restaurant", label: "سایت رستوران" },
  { id: "corporate", label: "سایت شرکتی" },
  { id: "personal", label: "سایت شخصی" },
  { id: "clinic", label: "سایت کلینیک" },
  { id: "beauty", label: "سالن زیبایی" },
  { id: "legal", label: "سایت حقوقی" },
  { id: "tool", label: "ابزار آنلاین" },
];

export default function ViraPortfolio() {
  const [active, setActive] = useState("all");
  const visible = useMemo(
    () =>
      active === "all"
        ? portfolioProjects
        : portfolioProjects.filter((project) => project.filter === active),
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
        {visible.map((project) => (
          <ViraProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
