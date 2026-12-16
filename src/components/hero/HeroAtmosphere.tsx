/**
 * Layer 4 — atmospheric depth.
 *
 * Controlled gradient overlays keep the left-hand copy legible while leaving
 * the right-side scenery open. A dedicated text scrim softens the clouds and
 * mountains immediately behind the headline without flattening the sunset.
 * Colours come from theme tokens, so the light theme gets a daylight-
 * appropriate scrim rather than an inverted dark one.
 */
export function HeroAtmosphere() {
  return (
    <div
      data-entrance="atmosphere"
      className="pointer-events-none absolute inset-0 z-[1]"
      aria-hidden="true"
    >
      {/* Left copy scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(97deg, var(--scrim-left) 0%, var(--scrim-mid) 30%, transparent 60%)",
        }}
      />
      {/* Local text-bed softening behind the headline column */}
      <div
        className="absolute inset-y-0 left-0 w-[min(46rem,58%)]"
        style={{
          background:
            "radial-gradient(120% 78% at 22% 42%, var(--scrim-text) 0%, transparent 72%)",
        }}
      />
      {/* Top navigation scrim */}
      <div
        className="absolute inset-x-0 top-0 h-[22%]"
        style={{
          background: "linear-gradient(180deg, var(--scrim-top) 0%, transparent 100%)",
        }}
      />
      {/* Bottom controls scrim */}
      <div
        className="absolute inset-x-0 bottom-0 h-[62%] lg:h-[30%]"
        style={{
          background:
            "linear-gradient(0deg, var(--scrim-bottom) 0%, color-mix(in srgb, var(--scrim-bottom) 55%, transparent) 42%, transparent 100%)",
        }}
      />
      {/* Cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(128% 108% at 58% 42%, transparent 52%, color-mix(in srgb, var(--bg) 66%, transparent) 100%)",
        }}
      />
    </div>
  );
}
