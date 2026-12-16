import gsap from "gsap";

type EntranceOptions = {
  /** Skip the choreography (returning visits / reduced motion). */
  skip?: boolean;
};

/**
 * Coordinated first-visit entrance (Phase 2-A) — one GSAP timeline owns all
 * entrance transforms so Motion never fights it. Elements default to their
 * final visible state in CSS: if this timeline never runs, the page is still
 * complete and usable.
 *
 * Timeline map (seconds):
 *   0.0–0.3   background reveal
 *   0.2–0.7   portal + atmosphere
 *   0.4–0.9   subject
 *   0.5–1.0   navigation + availability badge
 *   0.7–1.4   masked headline lines
 *   1.0–1.6   description + CTAs
 *   1.1–1.8   floating panels from depth
 *   1.5–2.0   metrics, tech stack, bottom controls
 */
export function runCinematicEntrance({ skip = false }: EntranceOptions = {}): () => void {
  if (skip) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from('[data-entrance="bg"]', { opacity: 0, scale: 1.06, duration: 0.3 }, 0)
      .from('[data-entrance="atmosphere"]', { opacity: 0, duration: 0.5 }, 0.2)
      .from('[data-entrance="portal"]', { opacity: 0, scale: 0.86, duration: 0.5 }, 0.2)
      .from('[data-entrance="subject"]', { opacity: 0, y: 36, duration: 0.5 }, 0.4)
      .from('[data-entrance="nav"]', { opacity: 0, y: -14, duration: 0.45 }, 0.5)
      .from('[data-entrance="badge"]', { opacity: 0, y: 10, duration: 0.45 }, 0.5)
      .from(
        '[data-entrance="headline-line"]',
        { yPercent: 115, duration: 0.7, stagger: 0.11 },
        0.7,
      )
      .from('[data-entrance="description"]', { opacity: 0, y: 18, duration: 0.5 }, 1.0)
      .from('[data-entrance="cta"]', { opacity: 0, y: 18, duration: 0.5 }, 1.1)
      .from(
        '[data-entrance="panel"]',
        { opacity: 0, y: 44, scale: 0.93, duration: 0.6, stagger: 0.09 },
        1.1,
      )
      .from('[data-entrance="metrics"]', { opacity: 0, y: 16, duration: 0.42 }, 1.5)
      .from('[data-entrance="stack"]', { opacity: 0, y: 16, duration: 0.42 }, 1.58)
      .from('[data-entrance="controls"]', { opacity: 0, y: 16, duration: 0.42 }, 1.66);
  });

  return () => ctx.revert();
}
