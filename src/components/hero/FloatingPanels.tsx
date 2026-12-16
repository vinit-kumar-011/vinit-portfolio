"use client";

import { PanelLayer } from "@/components/motion/PanelLayer";
import { useProjectDialog } from "@/components/projects/ProjectPreviewDialog";
import { FloatingCodePanel } from "./FloatingCodePanel";
import { FloatingProjectPanel } from "./FloatingProjectPanel";
import {
  BriefReadyCompiler,
  ChipMark,
  PolarLogOps,
  ShramikAnalytics,
  WireframeSurface,
} from "./panel-previews";

/**
 * Layer 5 — floating software panels.
 *
 * Six components suspended around the portal and subject. Each panel runs the
 * full motion stack through PanelLayer: GSAP entrance → shared pointer
 * parallax → independent ambient float → spring hover (project panels only).
 * Three project panels are interactive and open accessible preview dialogs.
 *
 * Featured projects (approved Stage D.5 selection):
 *   · SHRAMIK  — labour-market intelligence   (upper-right, emerald)
 *   · BriefReady — scope compiler             (middle-left, lavender)
 *   · PolarLog — expedition logistics         (middle-right, ice)
 * Decorative: code editor (upper-left), ML wireframe surface, processor chip.
 */
export function FloatingPanels() {
  const { open } = useProjectDialog();

  return (
    <div className="pointer-events-none absolute inset-0 z-[5]">
      {/* briefready.tsx code editor — decorative, upper-left of composition */}
      <PanelLayer
        className="absolute left-[43%] top-[11%] hidden w-[clamp(185px,16vw,230px)] lg:block xl:left-[43.5%] xl:w-[clamp(215px,17vw,282px)]"
        restRotation={{ x: 4, y: -7, z: -0.8 }}
        depth="far"
        float={{ ampY: 8, ampX: 3.2, rot: 1.1, duration: 8.5, delay: 0.3 }}
      >
        <FloatingCodePanel />
      </PanelLayer>

      {/* Abstract machine-learning surface — decorative, upper-centre */}
      <PanelLayer
        className="absolute left-[61%] top-[8.2%] hidden w-[clamp(150px,12vw,198px)] lg:block"
        restRotation={{ x: 3, y: 9, z: -6 }}
        depth="far"
        float={{ ampY: 9, ampX: 4, rot: 1.3, duration: 7.5, delay: 1.8 }}
      >
        <div className="glass-panel panel-edge panel-accent-violet panel-depth-far p-2">
          <WireframeSurface />
        </div>
      </PanelLayer>

      {/* SHRAMIK — upper-right — interactive */}
      <PanelLayer
        className="pointer-events-auto absolute right-[1%] top-[4svh] w-[29vw] sm:top-[5svh] sm:w-[31vw] md:right-[3%] md:top-[5svh] md:w-[30vw] lg:left-[71%] lg:right-auto lg:top-[9.5%] lg:w-[clamp(200px,17vw,245px)] xl:left-[76.2%] xl:top-[10.5%] xl:w-[clamp(228px,18vw,298px)]"
        restRotation={{ x: 0, y: -14, z: 2.5 }}
        depth="mid"
        float={{ ampY: 6.2, ampX: 2.4, rot: 0.8, duration: 10.5, delay: 1.4 }}
        interactive
        label="Open SHRAMIK project preview"
        onOpen={() => open("shramik")}
      >
        <FloatingProjectPanel
          title="SHRAMIK"
          subtitle="Labour Market Intelligence"
          accent="emerald"
          depth="mid"
          icon={
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M4 19V5" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M4 19h16" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" />
              <path
                d="M7 15.5 11 11l3 2.5 5-6"
                fill="none"
                stroke="#34d399"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="19" cy="7.5" r="1.6" fill="#34d399" />
            </svg>
          }
        >
          <ShramikAnalytics />
        </FloatingProjectPanel>
      </PanelLayer>

      {/* BriefReady — middle-left — interactive */}
      <PanelLayer
        className="pointer-events-auto absolute left-[1%] top-[23svh] w-[32vw] md:left-[3%] md:top-[23svh] md:w-[30vw] lg:left-[43%] lg:top-[37%] lg:w-[clamp(195px,15vw,235px)] xl:left-[41%] xl:top-[35.5%] xl:w-[clamp(222px,16.5vw,272px)]"
        restRotation={{ x: 0, y: 10, z: -2 }}
        depth="near"
        float={{ ampY: 7.2, ampX: 2.8, rot: 0.9, duration: 9, delay: 0.8 }}
        interactive
        label="Open BriefReady project preview"
        onOpen={() => open("briefready")}
      >
        <FloatingProjectPanel
          title="BriefReady"
          subtitle="AI-Powered Scope Compiler"
          accent="lavender"
          depth="near"
          icon={
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                d="M12 2.5 20.5 7.5v9L12 21.5 3.5 16.5v-9L12 2.5Z"
                fill="none"
                stroke="var(--lavender)"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M12 8.2l4.2 2.4v4.8L12 17.8l-4.2-2.4v-4.8L12 8.2Z"
                fill="var(--lavender)"
                fillOpacity="0.5"
              />
            </svg>
          }
        >
          <BriefReadyCompiler />
        </FloatingProjectPanel>
      </PanelLayer>

      {/* PolarLog — middle-right — interactive */}
      <PanelLayer
        className="pointer-events-auto absolute right-[1%] top-[31svh] hidden w-[30vw] sm:block md:right-[3%] md:top-[36svh] md:w-[28vw] lg:left-[74%] lg:right-auto lg:top-[38%] lg:w-[clamp(190px,15vw,230px)] xl:left-[81%] xl:top-[36%] xl:w-[clamp(216px,16vw,266px)]"
        restRotation={{ x: 0, y: -16, z: 1.5 }}
        depth="mid"
        float={{ ampY: 5.4, ampX: 3.6, rot: 0.7, duration: 11.5, delay: 2.2 }}
        interactive
        label="Open PolarLog project preview"
        onOpen={() => open("polarlog")}
      >
        <FloatingProjectPanel
          title="PolarLog"
          subtitle="Expedition Logistics & Assets"
          accent="ice"
          depth="mid"
          icon={
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                d="M12 2.8 20.2 7.4v9.2L12 21.2 3.8 16.6V7.4L12 2.8Z"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path d="M12 8v8M8.6 9.8l6.8 4.4M15.4 9.8l-6.8 4.4" stroke="#7dd3fc" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          }
        >
          <PolarLogOps />
        </FloatingProjectPanel>
      </PanelLayer>

      {/* Processor / AI chip — decorative, lower-right */}
      <PanelLayer
        className="absolute right-[8%] top-[64%] hidden w-[clamp(66px,5.2vw,90px)] lg:block"
        restRotation={{ x: 0, y: -11, z: 3 }}
        depth="near"
        float={{ ampY: 6.8, ampX: 2.2, rot: 1.5, duration: 12, delay: 2.8 }}
      >
        <div className="glass-panel panel-edge panel-accent-flame panel-depth-far p-3">
          <ChipMark />
        </div>
      </PanelLayer>
    </div>
  );
}
