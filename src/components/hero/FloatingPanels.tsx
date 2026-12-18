"use client";

import { PanelLayer } from "@/components/motion/PanelLayer";
import { useProjectDialog } from "@/components/projects/ProjectPreviewDialog";
import { FloatingProjectPanel } from "./FloatingProjectPanel";
import { BriefReadyCompiler, PolarLogOps, ShramikAnalytics } from "./panel-previews";

/**
 * Three interactive project panels stay in the open right-hand composition on
 * laptop/desktop. The panels are intentionally omitted on compact screens so
 * Vinit's name, role and actions always lead the experience.
 */
export function FloatingPanels() {
  const { open } = useProjectDialog();

  return (
    <div className="pointer-events-none absolute inset-0 z-[5] hidden lg:block" role="group" aria-label="Featured project shortcuts">
      <PanelLayer
        className="pointer-events-auto absolute right-[2.5%] top-[11%] w-[clamp(190px,17vw,248px)]"
        restRotation={{ x: 0, y: -10, z: 1.5 }}
        depth="mid"
        float={{ ampY: 5, ampX: 2, rot: 0.5, duration: 10, delay: 0.7 }}
        interactive
        label="Open SHRAMIK project preview"
        onOpen={() => open("shramik")}
      >
        <FloatingProjectPanel title="SHRAMIK" subtitle="Labour market data · API contracts" accent="emerald" depth="mid">
          <ShramikAnalytics />
        </FloatingProjectPanel>
      </PanelLayer>

      <PanelLayer
        className="pointer-events-auto absolute right-[2.5%] top-[40%] w-[clamp(190px,17vw,248px)]"
        restRotation={{ x: 0, y: 9, z: -1.2 }}
        depth="near"
        float={{ ampY: 6, ampX: 2.4, rot: 0.6, duration: 9, delay: 1.1 }}
        interactive
        label="Open BriefReady project preview"
        onOpen={() => open("briefready")}
      >
        <FloatingProjectPanel title="BriefReady" subtitle="AI-assisted project briefs" accent="lavender" depth="near">
          <BriefReadyCompiler />
        </FloatingProjectPanel>
      </PanelLayer>

      <PanelLayer
        className="pointer-events-auto absolute right-[2.5%] top-[69%] w-[clamp(190px,16vw,230px)]"
        restRotation={{ x: 0, y: -8, z: 1 }}
        depth="mid"
        float={{ ampY: 4.5, ampX: 2, rot: 0.45, duration: 11, delay: 1.8 }}
        interactive
        label="Open PolarLog project preview"
        onOpen={() => open("polarlog")}
      >
        <FloatingProjectPanel title="PolarLog" subtitle="Polar logistics prototype" accent="ice" depth="mid">
          <PolarLogOps />
        </FloatingProjectPanel>
      </PanelLayer>
    </div>
  );
}
