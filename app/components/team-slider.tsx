"use client";

import { useRef } from "react";
import Link from "next/link";
import { team, type TeamMember } from "../data";
import type { CSSVars } from "../types";
import { ArrowLeft, ArrowUpLeft } from "./vira-icons";

function TeamAvatar({ member }: { member: TeamMember }) {
  if (member.photo) {
    return <img src={member.photo} alt={member.name} loading="lazy" />;
  }
  return (
    <span
      className="v-avatar-fallback"
      style={{ "--accent": member.color } as CSSVars}
      aria-hidden="true"
    >
      {member.initial}
    </span>
  );
}

export default function TeamSlider() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: "prev" | "next") => {
    const viewport = trackRef.current;
    if (!viewport) return;
    const card = viewport.querySelector<HTMLElement>(".v-team-card");
    const amount = card ? card.offsetWidth + 20 : 380;
    viewport.scrollBy({
      left: direction === "next" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="v-team-slider">
      <button
        type="button"
        className="v-team-arrow v-team-arrow--prev"
        onClick={() => scroll("prev")}
        aria-label="اعضای قبلی"
      >
        <ArrowLeft size={20} />
      </button>

      <div className="v-team-viewport" ref={trackRef}>
        {team.map((member) => (
          <article className="v-team-card" key={member.slug}>
            <div className="v-team-details">
              <h3>{member.name}</h3>
              <small>{member.role}</small>
              <Link href={`/team/${member.slug}`}>
                صفحهٔ شخصی
                <ArrowUpLeft size={12} />
              </Link>
            </div>
            <Link
              className="v-team-avatar"
              href={`/team/${member.slug}`}
              aria-label={`صفحهٔ ${member.name}`}
            >
              <TeamAvatar member={member} />
            </Link>
          </article>
        ))}
      </div>

      <button
        type="button"
        className="v-team-arrow v-team-arrow--next"
        onClick={() => scroll("next")}
        aria-label="اعضای بعدی"
      >
        <ArrowLeft size={20} />
      </button>
    </div>
  );
}
