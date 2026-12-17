# Launch runbook — `https://vinitdev.cv`

This document is the operational handover for the production launch. It records
what is already true in the code, what must be configured outside the repository,
and the exact DNS records Vercel needs. Nothing here is executed automatically:
DNS changes and production deployment remain owner-controlled. The latest Stage I–O work is local on `arena/73e89a93-vinit-portfolio`; it has not been pushed, merged or deployed. Do not publish it without a separate owner instruction.

---

## 1. Production target

| Item | Value |
| --- | --- |
| Canonical origin | `https://vinitdev.cv` |
| Hosting | Vercel (Next.js native) |
| Domain registrar | Ola.cv (do not transfer) |
| DNS host | Ola.cv nameservers (`ns1.hola.cv` / `ns2.hola.cv`) — records edited in the Ola.cv dashboard. Cloudflare appears only as the back-end infrastructure; there is no Cloudflare dashboard for this domain. |
| Rendering | ISR/SSR — **no static export** |
| Runtime env vars | `NEXT_PUBLIC_SITE_URL` (optional override), `VERCEL_ENV` (set by Vercel) |
| Production deployment | **Live since 2026-12-17** — Vercel project `vinit-portfolio` (`prj_4w8yQJaSjUhG9NWLTyxkMuzd8qZc`), deployment `dpl_xSfjFn5askaR7itsJhpcH46X1aqY` (built from `main` @ `c9891fe`), READY/PROMOTED. Alias `https://vinit-portfolio-ruby.vercel.app` also serves the same build. |

The canonical origin is compiled into the site as the default in
`src/config/site.ts`. It is what `metadataBase`, canonical links, the sitemap,
`robots.txt` and Open Graph URLs use. A preview deployment that sets
`NEXT_PUBLIC_SITE_URL` to its own origin will emit that origin instead, so it
never claims `vinitdev.cv`.

### Rendering model (why this matters on Vercel)

The homepage is cached with `revalidate = 3600` (ISR) and revalidates in the
background. Case studies are pre-rendered with `generateStaticParams`. The
Open Graph and Apple touch icons render on the **edge** runtime, so they cost no
server work and are cached at the CDN. There is no `output: "export"` and no
`getServerSideProps`-free static build — Vercel's default Next.js deployment is
correct as-is. Do not add `output: "export"`; it would break the GitHub data
refresh, the edge-rendered images and the preview noindex guard.

---

## 2. DNS: live state (verified 2026-12-17)

The records below are **live**. Confirmed with DNS resolution from the build
sandbox and independently by Vercel, which now reports both domains as
configured (`misconfigured: false`, apex `configured_by: A`, `www`
`configured_by: CNAME`, certificate challenge `http-01` accepted).

| Record | Live value |
| --- | --- |
| NS | `ns1.hola.cv`, `ns2.hola.cv` (unchanged) |
| `vinitdev.cv` A | `216.198.79.1`, `64.29.17.1` |
| `vinitdev.cv` AAAA | none — not required |
| `www.vinitdev.cv` CNAME | `bd88e62bd21180ab.vercel-dns-017.com` |
| `www.vinitdev.cv` A / AAAA | none — the old Cloudflare anycast records were removed |

Verified behaviour on the live host:

- `https://vinitdev.cv/` → `200` over TLS with a valid certificate.
- `http://vinitdev.cv/` → redirects to `https://vinitdev.cv/`.
- `https://www.vinitdev.cv/` → `308` to `https://vinitdev.cv/`.
- `robots.txt` allows crawling and names `https://vinitdev.cv/sitemap.xml`.

> Right after a DNS change, answers can look inconsistent for a few minutes —
> resolvers cache negative answers, so an `ENODATA` does not immediately mean
> the record is missing. Re-query before concluding anything.

### Previous `www` values (needed only for a rollback)

| Host | Type | Value |
| --- | --- | --- |
| `www.vinitdev.cv` | A | `104.21.39.151`, `172.67.146.107` |
| `www.vinitdev.cv` | AAAA | `2606:4700:3033::6815:2797`, `2606:4700:3035::ac43:926b` |

The apex previously had no address record at all.

---

## 3. Exact records Vercel needs

**Read this section again before editing DNS** — the values below were read back
from the live Vercel project on 2026-12-17 via `get_domain_config`, not copied
from generic Vercel documentation. The project-specific CNAME in particular
differs from the generic `cname.vercel-dns.com`.

| Field | Value |
| --- | --- |
| Vercel project | `vinit-portfolio` (`prj_4w8yQJaSjUhG9NWLTyxkMuzd8qZc`) |
| Domain status | `vinitdev.cv` added, **verified**, set as apex; `www.vinitdev.cv` added with a **308 redirect** to `vinitdev.cv` |
| DNS service | `external`, nameservers `ns1.hola.cv` / `ns2.hola.cv` |
| Current state | **configured** — both domains verified and serving (see §2) |

### Where to edit

The domain's authoritative nameservers are **`ns1.hola.cv` / `ns2.hola.cv`**,
i.e. Ola.cv's own DNS. **Edit the records in the Ola.cv dashboard** (Domain →
`vinitdev.cv` → DNS / Nameservers). Ola.cv uses Cloudflare infrastructure on the
back end, but that does not give access to a Cloudflare dashboard — do not go
looking for one. Leave the nameservers, registration and any unrelated records
exactly as they are.

### Records to set

| Host | Type | Value | Notes |
| --- | --- | --- | --- |
| `vinitdev.cv` | A | `216.198.79.1` | Vercel's rank-1 recommended apex address for this project |
| `vinitdev.cv` | A | `64.29.17.1` | Rank-1 secondary — add for redundancy, or omit for a single record |
| `www` | CNAME | `bd88e62bd21180ab.vercel-dns-017.com` | **Project-specific** rank-1 target (ignore the trailing dot in the Ola.cv form) |

Remove or repurpose the existing `www` A and AAAA records
(`104.21.39.151`, `172.67.146.107`, `2606:4700:3033::6815:2797`,
`2606:4700:3035::ac43:926b`) — a CNAME and an A record for the same host
conflict.

### Fallback values (only if the above are rejected)

| Host | Type | Value |
| --- | --- | --- |
| `vinitdev.cv` | A | `76.76.21.21` (Vercel's classic apex address, rank 2) |
| `www` | CNAME | `cname.vercel-dns.com` (generic, rank 2) |

Prefer the rank-1 values. Vercel also accepts the apex as a CNAME to
`bd88e62bd21180ab.vercel-dns-017.com` (CNAME flattening) if the Ola.cv DNS editor
refuses an apex A record.

**Do not proxy these records through any third-party CDN.** Vercel issues and
renews the certificate itself; a proxied record terminates TLS elsewhere, which
works but removes Vercel's automatic renewal and hides the origin.

### Order of operations

1. Domains are already added on the Vercel side (done 2026-12-17): `vinitdev.cv`
   is the apex, `www.vinitdev.cv` redirects to it with a 308.
2. Add the records in the **Ola.cv** DNS editor as above and remove the
   conflicting `www` A/AAAA records.
3. Wait for propagation. Vercel re-checks automatically and provisions a Let's
   Encrypt certificate once the records resolve to Vercel — no further action
   in the Vercel dashboard.
4. Nothing else to enable: the www → apex redirect is already configured in
   Vercel, and the site declares the apex as canonical.

### Verify before declaring success

```bash
dig +short vinitdev.cv A            # expect 216.198.79.1 (and 64.29.17.1)
dig +short www.vinitdev.cv CNAME    # expect bd88e62bd21180ab.vercel-dns-017.com
curl -sI https://vinitdev.cv/ | head -20
```

Expected on the production host:

- `HTTP/2 200`
- `strict-transport-security: max-age=63072000; includeSubDomains; preload`
- `content-security-policy: …` (see §5)
- no `x-powered-by: Next.js` header

Then check `https://vinitdev.cv/robots.txt` and
`https://vinitdev.cv/sitemap.xml`.

---

## 4. Environment variables

| Name | Required | Value | Effect |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | `https://vinitdev.cv` | Canonical origin. Already the built-in default, so it only needs setting to override it (for example on a preview deployment). |
| `VERCEL_ENV` | No | set by Vercel | `preview` ⇒ noindex + `robots.txt` disallow. |

No other environment variables exist in the codebase. There is no token, no
database connection string and no analytics key. The GitHub integration is
unauthenticated public REST and needs no credentials.

---

## 5. Security posture (verified locally)

Headers applied to every route in `next.config.ts`:

```
Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:;
  font-src 'self' data:; style-src 'self' 'unsafe-inline';
  script-src 'self' 'unsafe-inline'; connect-src 'self' https://api.github.com;
  worker-src 'self' blob:; object-src 'none'; base-uri 'self';
  form-action 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
X-Frame-Options: DENY
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
```

The CSP is deliberately tight for this architecture:

- No third-party script, style, font or image host. Fonts are self-hosted by
  `next/font`; all imagery is local or an inline `data:`/`blob:` URL.
- `script-src` allows `'unsafe-inline'` because Next.js streams React Flight
  data and the theme bootstrap as inline scripts; **`'unsafe-eval'` is not
  present**, and no external script origin is allowed.
- `connect-src` allows only `https://api.github.com` — there is no analytics or
  tracking beacon, so there is nothing else to allow.
- `frame-ancestors 'none'` plus `X-Frame-Options: DENY` blocks clickjacking.

Verified with a browser sweep across all nine routes: **0 CSP violations, 0
blocked requests** (see `tests/shots/csp-check.mjs`, a local helper). Re-run it
after any change that adds a script, font or remote asset.

---

## 6. Analytics — decision and options (not enabled)

**No analytics is installed.** The site is complete and correct without it, and
the CSP above has no analytics host to allow. Enabling anything is a separate,
explicit owner decision.

Options, in order of preference for this project:

| Option | Cost | Privacy | Notes |
| --- | --- | --- | --- |
| **None (current)** | Free | Best | No cookies, no beacon, nothing to disclose in a privacy notice. |
| Vercel Analytics | Paid add-on on some plans | Good — no cookies, no personal data | Requires owner approval for the paid tier; would need `connect-src`/`script-src` updates and a disclosure. |
| Self-hosted (Plausible/Umami) | Free software, but needs a host | Good | Adds infrastructure the brief explicitly avoids; not recommended. |
| Google Analytics | Free | Poor — third-party cookies, IP storage | Not recommended; would need consent handling and a substantially looser CSP. |

If analytics is enabled later, do it in this order: pick the provider, add its
origins to the CSP **and** document the disclosure, then re-run the CSP sweep.
Never loosen `script-src` to `'unsafe-eval'` or add a broad `https:` source to
make a tracker work.

---

## 7. Search Console

1. Go to **Google Search Console → Add property → URL prefix** and enter
   `https://vinitdev.cv`.
2. Verify with the **HTML tag** method: add the verification meta tag to
   `src/app/layout.tsx` metadata (`verification.google`) and deploy. The tag is
   the least fragile method here — no file upload, no DNS TXT record to manage.
3. Submit `https://vinitdev.cv/sitemap.xml` under **Sitemaps**.
4. Confirm the expected state:
   - `/`, `/projects`, the three case studies, `/about`, `/contact`, `/lab`
     are indexable;
   - `/resume` is the indexable HTML recruiter view; the raw `/Vinit_Kumar_Resume.pdf` is noindexed by response header;
   - the `www` host redirects to the apex, so only one host is indexed.
5. Request indexing for the homepage and the three case studies.

Bing Webmaster Tools can be pointed at the same sitemap; the `robots.txt` and
sitemap are host-agnostic.

---

## 8. Verifying a deployment

A deployed URL cannot be checked from every network, so the repository ships an
on-demand smoke harness. `.github/workflows/live-smoke.yml` is a manual
`workflow_dispatch` that checks out the repo and runs, against a URL you
supply:

- `tests/stage-h-tests.mjs` — robots/sitemap, canonical origin, per-route
  metadata, heading structure, JSON-LD, social-card dimensions, security headers
  and the KNN label;
- `tests/live-smoke.mjs` — every route, axe across all nine, theme switching and
  persistence, homepage reveal settling, the algorithm visualizer, k-NN
  playground and terminal, the command palette, mobile overflow and menu, plus
  console / CSP / blocked-request health. When the target is `vinitdev.cv` it
  also asserts the HTTPS certificate, the HTTP→HTTPS redirect and the
  www→apex redirect.

Run it from GitHub (**Actions → Live smoke test → Run workflow**) or:

```bash
gh workflow run live-smoke.yml -f url=https://vinitdev.cv
gh run watch $(gh run list --workflow=live-smoke.yml --limit 1 --json databaseId --jq '.[0].databaseId')
```

`PORTFOLIO_URL` / `BASE_URL` also work when running the scripts by hand.

## 9. Launch checklist

- [x] Historical production deployment and DNS state recorded above.
- [ ] Owner approval for any future deployment or DNS change (still required).
- [x] DNS records added in the **Ola.cv** dashboard, `www` A/AAAA removed.
- [x] Domain added in Vercel; certificate shows **Valid**.
- [x] `https://vinitdev.cv/` returns 200 with the security headers in §5.
- [x] `https://vinitdev.cv/robots.txt` allows `/` and lists the sitemap.
- [x] `https://vinitdev.cv/sitemap.xml` lists all nine indexable routes (home,
      projects, three case studies, lab, about, contact and HTML résumé).
- [x] `www` redirects to the apex.
- [ ] Search Console verified and the sitemap submitted.
- [ ] Social cards render (open `https://vinitdev.cv/opengraph-image` and a
      case-study card) and look right in a link preview.
- [x] Supplied PDF résumé is linked from the indexable HTML recruiter view; the raw PDF remains noindexed.
- [ ] Launch report delivered (H.12).

### Rollback

The code has no deployment state of its own. To roll back: redeploy the previous
Vercel deployment (Vercel keeps them), or remove the domain from the project to
stop serving `vinitdev.cv`. DNS changes are reversible by restoring the previous
DNS records — the current `www` A/AAAA values are recorded in §2 for that
purpose.


## Current branch handoff boundary (2026-12-17)

The production details above document the existing deployment, not the current branch. Stage I–O implementation commits on `arena/73e89a93-vinit-portfolio` are local and are not represented on the live site. No push, pull request, merge, redeploy or DNS change is authorized by this runbook. Before a later release, review the branch diff and run the current README verification commands; update the deployment ID, routes and test evidence only after the owner separately approves and the release actually happens.
