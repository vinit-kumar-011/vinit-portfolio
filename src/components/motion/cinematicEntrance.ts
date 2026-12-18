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
 * Foreground content is never delayed: name, role, actions and navigation
 * render at their final position immediately. Only environmental artwork
 * and desktop project panels use the entrance choreography.
 */
export function runCinematicEntrance({ skip = false }: EntranceOptions = {}): () => void {
  if (skip) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    const compactViewport = window.matchMedia("(max-width: 1023px)").matches;

    tl.from('[data-entrance="bg"]', { opacity: 0, scale: 1.06, duration: 0.3 }, 0)
      .from('[data-entrance="atmosphere"]', { opacity: 0, duration: 0.5 }, 0.2);

    // The ring is the mobile LCP image. Its resource is already discovered
    // and decoded by the time hydration finishes, so fading it from zero here
    // turns client hydration into an avoidable LCP render delay. Keep the
    // complete cinematic entrance on desktop; on compact screens let the ring
    // paint immediately while the landscape, subject and controls still enter.
    if (!compactViewport) {
      tl.from('[data-entrance="portal"]', { opacity: 0, scale: 0.86, duration: 0.5 }, 0.2);
    }

    tl.from('[data-entrance="subject"]', { opacity: 0, y: 36, duration: 0.5 }, 0.4)
      .from('[data-entrance="nav"]', { opacity: 0, y: -14, duration: 0.45 }, 0.5)
      .from(
        '[data-entrance="panel"]',
        { opacity: 0, y: 28, scale: 0.97, duration: 0.6, stagger: 0.12 },
        0.7,
      );
  });

  return () => ctx.revert();
}
