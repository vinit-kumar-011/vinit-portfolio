# Launch runbook — `https://vinitdev.cv`

This document is the operational handover for the production launch. It records
what is already true in the code, what must be configured outside the repository,
and the exact DNS records Vercel needs. Nothing here is executed automatically:
DNS changes and the production deployment require explicit owner approval
(stage **H.11** gate).

---

## 1. Production target

| Item | Value |
| --- | --- |
| Canonical origin | `https://vinitdev.cv` |
| Hosting | Vercel (Next.js native) |
| Domain registrar | Ola.cv (do not transfer) |
| DNS host | Cloudflare (records added in the Cloudflare DNS console) |
| Rendering | ISR/SSR — **no static export** |
| Runtime env vars | `NEXT_PUBLIC_SITE_URL` (optional override), `VERCEL_ENV` (set by Vercel) |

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

## 2. DNS: current observed state (2026-12-17, from the build sandbox)

Recorded with DNS resolution in the sandbox; treat as a snapshot, not a live
monitoring result.

| Record | Observed value |
| --- | --- |
| NS | `ns1.hola.cv`, `ns2.hola.cv` |
| SOA | `ns1.hola.cv`, hostmaster `dns.cloudflare.com` |
| `vinitdev.cv` A | **none** |
| `vinitdev.cv` AAAA | none |
| `vinitdev.cv` CNAME | none |
| `vinitdev.cv` TXT / MX | none |
| `www.vinitdev.cv` A | `104.21.39.151`, `172.67.146.107` (Cloudflare anycast) |
| `www.vinitdev.cv` AAAA | `2606:4700:3033::6815:2797`, `2606:4700:3035::ac43:926b` |
| `www.vinitdev.cv` CNAME | none (it is an A/AAAA record, not a CNAME) |

Two consequences:

1. **The apex has no address record at all**, so `https://vinitdev.cv` cannot
   currently resolve to anything. The canonical URL will not work until the
   apex record below exists.
2. **`www` is pointed at Cloudflare, not at Vercel.** It is a Cloudflare
   address record (likely proxied), so it will keep serving whatever Cloudflare
   is configured to serve and will not reach Vercel until it is changed.

> The sandbox could not complete a TLS handshake to `www.vinitdev.cv`
> (`SSL_ERROR_SYSCALL`). That is consistent with the sandbox's restricted
> network path and is **not** evidence that the domain or its TLS certificate is
> broken. Confirm from a normal network before acting on it.

---

## 3. Exact records Vercel needs

Add these in the **Cloudflare DNS** console (the records live there; Ola.cv
registration is untouched). Delete or repurpose the existing `www` A/AAAA
records.

| Host | Type | Value | TTL | Proxy state |
| --- | --- | --- | --- | --- |
| `vinitdev.cv` | A | `76.76.21.21` | Auto | **DNS only** (grey cloud) |
| `www` | CNAME | `cname.vercel-dns.com` | Auto | **DNS only** (grey cloud) |

`76.76.21.21` is Vercel's documented apex address. Vercel also accepts
`vinitdev.cv` as a CNAME to `cname.vercel-dns.com` (CNAME flattening); the A
record above is the simpler, better-supported choice for Cloudflare.

**Keep both records in DNS-only mode.** Vercel issues and renews the
certificate itself; a proxied (orange-cloud) record makes Cloudflare terminate
TLS instead, which works but removes Vercel's automatic renewal and hides the
origin. If Cloudflare proxying is wanted later, enable it only after the
certificate is valid and confirm the `Strict-Transport-Security` header still
reaches browsers.

### Order of operations

1. In the Vercel dashboard: **Project → Settings → Domains → Add** both
   `vinitdev.cv` and `www.vinitdev.cv`. Vercel shows the same records as a
   checklist.
2. Add the two records in Cloudflare DNS as above.
3. Wait for propagation, then let Vercel verify. Vercel provisions a Let's
   Encrypt certificate automatically once the records resolve to Vercel.
4. Enable **www → apex redirect** in Vercel so `www.vinitdev.cv` lands on the
   canonical apex. The site already declares the apex as canonical, so this
   keeps link equity in one place.

### Verify before declaring success

```bash
dig +short vinitdev.cv A            # expect 76.76.21.21
dig +short www.vinitdev.cv CNAME    # expect cname.vercel-dns.com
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
   - `/resume` reports **not indexed** by design (noindex placeholder);
   - the `www` host redirects to the apex, so only one host is indexed.
5. Request indexing for the homepage and the three case studies.

Bing Webmaster Tools can be pointed at the same sitemap; the `robots.txt` and
sitemap are host-agnostic.

---

## 8. Launch checklist

- [ ] Owner approval for the production deployment and DNS change (H.11 gate).
- [ ] Both DNS records added in Cloudflare, DNS-only, `www` A/AAAA removed.
- [ ] Domain added in Vercel; certificate shows **Valid**.
- [ ] `https://vinitdev.cv/` returns 200 with the security headers in §5.
- [ ] `https://vinitdev.cv/robots.txt` allows `/` and lists the sitemap.
- [ ] `https://vinitdev.cv/sitemap.xml` lists the seven indexable routes.
- [ ] `www` redirects to the apex.
- [ ] Search Console verified and the sitemap submitted.
- [ ] Social cards render (open `https://vinitdev.cv/opengraph-image` and a
      case-study card) and look right in a link preview.
- [ ] Real résumé supplied, or the noindex placeholder stays.
- [ ] Launch report delivered (H.12).

### Rollback

The code has no deployment state of its own. To roll back: redeploy the previous
Vercel deployment (Vercel keeps them), or remove the domain from the project to
stop serving `vinitdev.cv`. DNS changes are reversible by restoring the previous
Cloudflare records — the `www` A/AAAA values are recorded in §2 for that
purpose.
