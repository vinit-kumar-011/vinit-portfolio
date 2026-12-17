import type { ProjectId } from "@/data/projects";

export type WalkthroughStep = {
  id: string;
  label: string;
  title: string;
  description: string;
  evidenceNote: string;
};

export type ArchitectureNode = {
  title: string;
  detail: string;
};

export type ArchitectureGroup = {
  label: string;
  nodes: ArchitectureNode[];
};

export type CaseStudyData = {
  positioning: string;
  illustrationCaption: string;
  sourceNote: string;
  problem: {
    summary: string;
    audience: string;
    limitation: string;
    intent: string;
  };
  solution: {
    summary: string;
    implemented: string[];
    prototype: string[];
    planned: string[];
  };
  walkthrough: WalkthroughStep[];
  architecture: {
    summary: string;
    groups: ArchitectureGroup[];
    note: string;
  };
  decisions: {
    title: string;
    rationale: string;
  }[];
  verification: {
    title: string;
    detail: string;
    qualification?: string;
  }[];
  futureDirection: string[];
};

/**
 * Case-study copy is intentionally separate from the canonical project
 * registry: names, links, contribution, stack and maturity are read once from
 * src/data/projects.ts and are not repeated here.
 */
export const caseStudies: Record<ProjectId, CaseStudyData> = {
  shramik: {
    positioning:
      "A workforce-intelligence workspace designed to make labour-market evidence easier to inspect without pretending unlike data is directly comparable.",
    illustrationCaption:
      "Conceptual interface artwork — not a product screenshot and not a live labour-market chart.",
    sourceNote:
      "The unified workspace is present on the public feature/frontend-unified-app branch. The current main branch is documentation-only; module availability and data status below follow the workspace’s own README and release notes.",
    problem: {
      summary:
        "Workforce planning depends on evidence scattered across different sources, periods and levels of detail. A dashboard can make those signals easier to explore, but only if it keeps their source and limitations visible.",
      audience:
        "The project is positioned for workforce planners and analysts comparing labour-market indicators across places and occupations.",
      limitation:
        "The repository’s data audit says public historical district-level demand and skill/trade supply do not yet establish a consistent district × skill × year vacancy series. Treating them as a direct skill-gap measure would overstate the evidence.",
      intent:
        "SHRAMIK aims to organize source-backed evidence and clearly separate available context, synthetic previews and analytical outputs that are still unavailable.",
    },
    solution: {
      summary:
        "The public workspace combines a shared dashboard shell with data adapters and dedicated modules. Its documented release boundary favors an explicit unavailable state over filling missing analytics with invented values.",
      implemented: [
        "A unified React, TypeScript and Vite workspace with a shared application shell and module routing.",
        "Data-adapter boundaries for dashboard reads and module-specific REST integrations, with illustrative mock data visibly identified.",
        "Repository modules for demand, supply, skill gaps, forecasts and early warnings, reports, data quality and related workflows.",
      ],
      prototype: [
        "The workspace can read selected published dashboard views; its release notes say validated demand, supply, forecast, emerging-skill and early-warning outputs are not yet available as a complete supported set.",
        "Some module previews use synthetic assumptions. They are not presented as official labour-market statistics or calibrated forecasts.",
      ],
      planned: [
        "Complete and contract-test the analytical services and publish comparable, provenance-backed outputs before enabling official gap or forecast claims.",
        "Expand validated source coverage while preserving the grain and limitations of each source.",
      ],
    },
    walkthrough: [
      {
        id: "evidence",
        label: "01 · Evidence",
        title: "Start with what a source actually measures",
        description:
          "The intended flow records source, period, geography and provenance before an observation becomes a dashboard signal. Missing detail stays missing rather than being inferred from a broader aggregate.",
        evidenceNote:
          "Documented data-model and source-audit rule; this panel is a conceptual explanation, not a live ingestion trace.",
      },
      {
        id: "signals",
        label: "02 · Signals",
        title: "Keep demand, supply and skills distinct",
        description:
          "The workspace brings related modules into one shell, while the project’s release notes explicitly mark unsupported analytics unavailable. A published context indicator is not silently relabelled as a forecast or labour-supply measure.",
        evidenceNote:
          "Workspace module routes are present in source. Validated analytical rows and complete service contracts remain a stated gap.",
      },
      {
        id: "decision",
        label: "03 · Decision support",
        title: "Show the evidence boundary beside the insight",
        description:
          "The project’s documented direction is decision support: let a planner inspect provenance, compare eligible measures and understand where more source-backed data is needed.",
        evidenceNote:
          "Conceptual workflow derived from repository architecture and release-readiness documentation; no outcome or accuracy claim is made.",
      },
    ],
    architecture: {
      summary:
        "The current UI is a Vite-powered React workspace. The repository also contains a FastAPI service package and a Supabase/PostgreSQL read path, but documents that the API scaffold does not yet implement every dashboard contract.",
      groups: [
        {
          label: "Unified workspace read path",
          nodes: [
            {
              title: "React · TypeScript · Vite",
              detail:
                "One client application owns the shared shell, module routes and page composition.",
            },
            {
              title: "Adapter boundary",
              detail:
                "UI modules select documented data adapters; mock previews are labelled and missing service outputs remain unavailable.",
            },
            {
              title: "Supabase / PostgreSQL views",
              detail:
                "Approved source-backed dashboard and reference reads are documented; missing analytics are not filled with synthetic values.",
            },
          ],
        },
        {
          label: "Separate API handoff",
          nodes: [
            {
              title: "Python · FastAPI",
              detail:
                "A backend scaffold and health endpoint exist in the repository.",
            },
            {
              title: "REST contracts",
              detail:
                "The workspace documentation says the complete dashboard API is not yet implemented and contract-tested.",
            },
          ],
        },
      ],
      note:
        "This depicts repository boundaries, not a claim that every adapter, analytics endpoint or production data pipeline is live.",
    },
    decisions: [
      {
        title: "Preserve the source grain",
        rationale:
          "The data model keeps source-specific geography and occupation grain explicit. The repository warns against turning aggregate labour-market pressure into a skill-level shortage without evidence.",
      },
      {
        title: "Keep demo data separate from evidence",
        rationale:
          "Mock values carry an illustrative provenance label, while unavailable service outputs stay unavailable. A rendered chart is not treated as proof of a real analytical result.",
      },
      {
        title: "Keep UI and transport behind adapters",
        rationale:
          "A shared adapter boundary lets modules render approved reads, labelled previews or unavailable states without embedding an assumed backend contract in each component.",
      },
    ],
    verification: [
      {
        title: "Public source reviewed",
        detail:
          "The feature branch contains the unified React workspace, Vite package, module routes, adapter implementations and a FastAPI service package.",
        qualification:
          "The public main branch at audit time contains only a short README; the workspace is on a feature branch.",
      },
      {
        title: "Repository-reported CI evidence",
        detail:
          "The workspace README records a successful GitHub Actions run at commit 6338d9a for clean install, TypeScript checks, automated tests, Vite build and production-preview route/asset checks.",
        qualification:
          "That is evidence for the named commit, not a fresh run against the branch head reviewed for this case study.",
      },
      {
        title: "Analytics release boundary",
        detail:
          "Project release notes say several source-backed analytic result sets and the complete FastAPI dashboard contract are not yet available; unavailable states and synthetic labels are intentional.",
      },
    ],
    futureDirection: [
      "Validate compatible source-backed demand and supply histories before publishing skill-gap or forecast outputs.",
      "Complete and test the module service contracts, then re-run release checks against the exact candidate branch and deployment.",
    ],
  },
  briefready: {
    positioning:
      "A scope compiler for freelancers and small teams: turn an ambiguous client request into an evidence-backed, editable brief without silently promoting assumptions into commitments.",
    illustrationCaption:
      "Conceptual workflow artwork — the project repository labels its visuals illustrative; this is not a product screenshot.",
    sourceNote:
      "Status follows the public BriefReady repository’s contract v4.1.2 release-candidate notes and backend deployment evidence. The 40/40 gate result is backend evidence, not proof of full production readiness.",
    problem: {
      summary:
        "A request can sound agreed while leaving material decisions unresolved. A one-shot brief generator may turn those gaps into plausible features that were never discussed, increasing the risk of rework and scope disputes.",
      audience:
        "The project is designed for freelancers, small development teams and non-technical clients who need clear commitments and useful questions in business language.",
      limitation:
        "A conversational AI can suggest interpretations, but it cannot establish that a client approved them. Unknown, unsupported or ambiguous answers need to remain visible for human review.",
      intent:
        "BriefReady aims to preserve the original request, surface evidence and open decisions, and produce a working draft that remains editable even when the compiler verdict is not clear.",
    },
    solution: {
      summary:
        "The repository implements a typed Next.js application and backend contract around a deterministic scope compiler. Gemini proposes candidate requirements; application rules and human review control what becomes agreed scope.",
      implemented: [
        "A Next.js App Router application with route handlers, typed request/response contracts and Zod validation.",
        "A source ledger, candidate extraction path, review workflow and deterministic requirement checks in the project codebase.",
        "A documented client-question flow for publishing a fixed questionnaire, receiving answers and reviewing a server-projected impact before acceptance.",
      ],
      prototype: [
        "The project calls contract v4.1.2 a release candidate. Repository evidence records a live backend smoke flow and 40/40 backend deployment gates.",
        "The release notes explicitly leave the integrated browser experience, final build and full deployed acceptance checks unverified in that integration record.",
      ],
      planned: [
        "The repository’s later roadmap lists OCR with speaker review, adaptive multi-round clarification and scope-diff/version intelligence.",
        "These roadmap items are future direction, not completed capabilities of the release candidate.",
      ],
    },
    walkthrough: [
      {
        id: "source",
        label: "01 · Source",
        title: "Keep the original request intact",
        description:
          "The documented workflow starts by saving the client request as source evidence. Later analysis refers back to that source instead of replacing it with an AI-written summary.",
        evidenceNote:
          "The live backend smoke record documents one original source being saved during compile; it does not verify every UI state.",
      },
      {
        id: "review",
        label: "02 · Review",
        title: "AI proposes; code and people decide",
        description:
          "Candidate requirements remain unconfirmed until supporting evidence and meaning are reviewed. Deterministic rules own the verdict; unclear or unsupported proposals stay separate from agreed scope.",
        evidenceNote:
          "This is a stated system rule in the shared contract and release documentation.",
      },
      {
        id: "clarify",
        label: "03 · Clarify",
        title: "Ask, preview, then accept",
        description:
          "A fixed client question can collect a decision. The documented backend flow stores the answer, checks for stale scope and offers an impact preview; acceptance is a separate reviewed action.",
        evidenceNote:
          "Repository live smoke evidence covers backend operations. Full integrated browser acceptance is still qualified as unverified.",
      },
    ],
    architecture: {
      summary:
        "The repository describes one Next.js application with server-side route handlers, a shared Zod contract and a Supabase-backed persistence boundary. Gemini extraction is a proposal input; the compiler remains deterministic.",
      groups: [
        {
          label: "Request-to-scope path",
          nodes: [
            {
              title: "Next.js · React · TypeScript",
              detail:
                "The browser workspace calls same-origin application routes rather than writing directly to the database.",
            },
            {
              title: "Route handlers + Zod contract",
              detail:
                "The server validates request envelopes, sessions, ownership and revision state.",
            },
            {
              title: "Gemini candidate extraction",
              detail:
                "Structured suggestions are validated; the model does not decide verdicts or mutate confirmed scope.",
            },
            {
              title: "Deterministic compiler",
              detail:
                "Rules, evidence review and human acceptance determine the brief and unresolved checks.",
            },
            {
              title: "Supabase · PostgreSQL · Auth · RLS",
              detail:
                "Server-side persistence and controlled operations are described in the project contract.",
            },
          ],
        },
      ],
      note:
        "Live evidence in the repository exercises backend deployment routes. This diagram does not imply that every integrated UI or production gate is complete.",
    },
    decisions: [
      {
        title: "Treat AI output as a candidate, not a commitment",
        rationale:
          "The shared contract keeps confirmation in deterministic rules and explicit human review, reducing the risk that a plausible completion becomes accepted scope without evidence.",
      },
      {
        title: "Retain exact source evidence",
        rationale:
          "Candidate requirements can point to source spans; ambiguous or unsupported material remains pending rather than being silently promoted.",
      },
      {
        title: "Guard updates with revisions and transactions",
        rationale:
          "The backend contract checks scope revisions and documents atomic review behavior so stale questionnaire responses do not overwrite newer project state.",
      },
    ],
    verification: [
      {
        title: "40/40 backend deployment gates recorded",
        detail:
          "The public repository’s live evidence file records 40 passing backend gates, including account isolation, input limits, direct REST/RPC denial, stale-response handling and concurrent operations.",
        qualification:
          "These gates apply to the tested backend deployment. They are not evidence that all production requirements, the integrated browser UI or every release gate passed.",
      },
      {
        title: "Live backend smoke flow documented",
        detail:
          "The repository records authenticated job operations, public questionnaire submission, review, and rejection of duplicate or stale actions on its documented deployment.",
        qualification:
          "This audit could not independently fetch the external Vercel host; the deployment URL and evidence are repository-documented.",
      },
      {
        title: "Integrated release remains qualified",
        detail:
          "The release-candidate document says full integrated browser questionnaire, final build and deployed acceptance checks remained unverified in that integration session.",
      },
    ],
    futureDirection: [
      "Complete the release-candidate checklist with fresh integrated browser, build, database and two-device acceptance evidence.",
      "Keep OCR, adaptive clarification and scope-version comparison visibly on the roadmap until implemented and verified.",
    ],
  },
  polarlog: {
    positioning:
      "A logistics and asset-management prototype for keeping cargo, shipment, station inventory and operational records in view across Indian polar expeditions.",
    illustrationCaption:
      "Conceptual operations illustration — the project README says product screenshots are not yet published.",
    sourceNote:
      "Status follows the public PolarLog README and source tree. The project is described as an active Smart India Hackathon prototype; no live demo or production deployment is claimed here.",
    problem: {
      summary:
        "Remote expeditions coordinate supplies, stations, people and shipments in conditions where connectivity may be unreliable. Disconnected manual records can make it harder to answer what is moving, where it is needed and what requires attention.",
      audience:
        "The repository positions the system for expedition coordinators and teams managing logistics and station operations for Indian polar missions.",
      limitation:
        "A unified interface alone does not prove that synchronization, role controls or alerts are reliable in a live field deployment. The repository describes an in-development prototype and does not publish product screenshots or a verified deployment.",
      intent:
        "PolarLog aims to bring operational records into one workflow and account for intermittent connectivity without presenting the prototype as a deployed mission system.",
    },
    solution: {
      summary:
        "The repository contains a browser-based application, Flask API modules and MySQL schema for logistics records. It also includes a service worker, local offline storage and queued-sync code; production behavior is not claimed.",
      implemented: [
        "Repository modules and API routes for cargo, shipments, inventory, personnel, stations and alerts.",
        "A documented HTML/CSS/JavaScript frontend with Bootstrap components and Chart.js, backed by a Python Flask API and MySQL 8 schema.",
        "Source files for app-shell caching, IndexedDB-backed offline data and a synchronization manager.",
      ],
      prototype: [
        "The project README labels PolarLog as an active prototype and says the architecture and functionality may evolve.",
        "The repository’s product-preview section says screenshots will be added as development progresses; no live demo or deployment evidence is included in the reviewed source.",
      ],
      planned: [
        "The README roadmap lists further offline-first workflow, local storage, synchronization, analytics and operational insight work.",
        "Validate synchronization, access control and operational workflows in a deployment before describing them as field-ready.",
      ],
    },
    walkthrough: [
      {
        id: "cargo",
        label: "01 · Cargo",
        title: "Record what is being moved",
        description:
          "The source tree includes cargo and shipment screens and corresponding Flask route modules. This conceptual view shows the relationship between an item, its destination and its shipment status without inventing example quantities.",
        evidenceNote:
          "Module and route presence verified in repository source; the illustration is not a screenshot or live record.",
      },
      {
        id: "stations",
        label: "02 · Stations",
        title: "Connect station inventory to operations",
        description:
          "Station, inventory, personnel and alert modules are part of the repository structure. A shared operational view is the project’s intended improvement over disconnected manual tracking.",
        evidenceNote:
          "Repository structure and README describe these modules; no adoption or field-use claim is made.",
      },
      {
        id: "offline",
        label: "03 · Offline path",
        title: "Queue work when connectivity drops",
        description:
          "The frontend source includes app-shell caching, an IndexedDB store and a sync manager. These components support the prototype’s offline-first direction, but do not establish successful synchronization in a real expedition environment.",
        evidenceNote:
          "Source presence verified; end-to-end field or deployment verification is not documented.",
      },
    ],
    architecture: {
      summary:
        "The project source separates a static browser client, a Flask REST API and a MySQL database, with a local offline path in the frontend.",
      groups: [
        {
          label: "Online operational path",
          nodes: [
            {
              title: "HTML · CSS · JavaScript",
              detail:
                "Bootstrap 5 provides UI components; Chart.js is listed for data visualizations.",
            },
            {
              title: "Python · Flask REST API",
              detail:
                "Backend route modules expose logistics and operational resources.",
            },
            {
              title: "MySQL 8",
              detail:
                "The documented relational store holds application records such as cargo, inventory and shipments.",
            },
          ],
        },
        {
          label: "Documented offline support path",
          nodes: [
            {
              title: "Service worker + local store",
              detail:
                "The browser caches the application shell and uses IndexedDB-backed offline data/outbox code.",
            },
            {
              title: "Sync manager",
              detail:
                "Queued changes are intended to sync when connectivity returns; live conflict and field behavior are not verified here.",
            },
          ],
        },
      ],
      note:
        "These are repository architecture boundaries. No production deployment, live service integration or field reliability claim is made.",
    },
    decisions: [
      {
        title: "Keep the browser and service responsibilities distinct",
        rationale:
          "The repository separates static frontend modules from Flask API routes and a MySQL persistence layer, making the intended data boundary visible.",
      },
      {
        title: "Plan for interrupted connectivity",
        rationale:
          "A service worker, IndexedDB-backed local data and a sync manager appear in source. They form a prototype offline path, not a verified guarantee of conflict-free synchronization.",
      },
      {
        title: "Preserve conservative team attribution",
        rationale:
          "The public project identifies a team but does not confirm Vinit’s individual responsibilities. This case study does not attribute the full system to one person.",
      },
    ],
    verification: [
      {
        title: "Repository implementation inspected",
        detail:
          "The public source includes frontend modules, Flask routes, database schema, a service worker, local offline storage and sync code.",
      },
      {
        title: "Prototype status retained",
        detail:
          "The project README describes active development for Smart India Hackathon 2026 and says the architecture and functionality may evolve.",
      },
      {
        title: "No screenshot or live deployment claim",
        detail:
          "The README says product screenshots are still to be added. No verified live demo or deployment evidence was present in the reviewed repository.",
      },
    ],
    futureDirection: [
      "Continue the repository’s documented work on offline-first synchronization and local persistence, then validate it under interrupted-network conditions.",
      "Exercise the logistics, station and role workflows against a deployed environment before describing them as operationally ready.",
    ],
  },
};
