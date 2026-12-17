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
  engineering: { challenge: string; decision: string; tradeoff: string };
  result: string;
  limitation: string;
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
      "Vinit’s merged PR #47 defines the API contract; PR #48 establishes the FastAPI foundation. The default branch is primarily documentation, so these PRs—not a complete live dashboard—are the implementation evidence.",
    engineering: {
      challenge: "Labour-market sources can differ in geography, time period and meaning. Combining them without provenance can make sample data look official or imply a skill-gap result the source data cannot support.",
      decision: "I defined API contracts that keep official and sample figures distinct, then added FastAPI request tracing and consistent error responses with four pytest cases.",
      tradeoff: "Keep unsupported analytics unavailable instead of publishing a more complete-looking but unvalidated dashboard result.",
    },
    result: "My résumé records the API contract and FastAPI foundation, including four tests for health, missing routes and request-ID handling. The related PRs are merged.",
    limitation: "The complete dashboard API and validated labour-market analytics remain incomplete. The merged foundation does not establish forecasting or a finished dashboard.",
    problem: {
      summary:
        "A labour-market dashboard is only useful when a planner can tell official figures from sample data and understand which source, place and period each result represents.",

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
      "The public repository has merged PRs #4, #9 and #10 for the freelancer workspace, integration baseline and accessible product tour. The repository’s 40 passing checks are team backend results, not end-to-end acceptance; the external demo was not verified for this release.",
    engineering: {
      challenge: "Illustrative example: a client asks for online booking. Does that mean a request for staff approval, or a time slot confirmed immediately? A polished brief can hide that unanswered decision.",
      decision: "I led a five-person team and integrated Gemini suggestions beside the client’s original message. Freelancers compare the proposal with its source before choosing whether to accept it.",
      tradeoff: "A human review step takes longer than silently accepting an AI completion, but keeps a suggestion from becoming a client commitment without approval.",
    },
    result: "The team delivered the freelancer workflow. My résumé records 10 frontend regression tests for stale responses, unsupported decisions and brief export order/Unicode, plus a six-card tour with swipe, keyboard and reduced-motion support.",
    limitation: "The project remains a release candidate. Integrated browser and full production acceptance are unverified; the reported 40 backend checks are not end-to-end acceptance.",
    problem: {
      summary:
        "Illustrative example: a client asks for online booking. That could mean a request for staff approval or an instantly confirmed slot. BriefReady is designed to surface this ambiguity before it becomes a commitment.",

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
      "Vinit’s résumé identifies a frontend redesign contribution. The linked commit records the redesign in a team repository; no live product demo or production deployment was verified.",
    engineering: {
      challenge: "The prototype brings cargo, shipments and station inventory into one interface for a complex logistics context. The public evidence verifies the redesign contribution, not whether the workflow was field-tested.",
      decision: "I redesigned the frontend interface around the project’s logistics workflow. I keep my claim to that interface contribution rather than attributing the whole team prototype to myself.",
      tradeoff: "A clearer interface can organize the prototype, but without usability testing or an operational deployment it cannot establish that the workflow works in the field.",
    },
    result: "My résumé records a frontend redesign for the PolarLog logistics prototype; the linked commit is the public source evidence.",
    limitation: "This remains a team prototype. The linked source does not verify deployment, backend behavior, AI assistance, offline reliability or field use.",
    problem: {
      summary:
        "PolarLog’s prototype brings cargo, shipments and station inventory into a shared logistics interface for research stations.",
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
