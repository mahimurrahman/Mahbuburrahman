# Missing assets & rights checklist

Approval gate for the portfolio website. Per the build brief, nothing is
presented as final while its source, copy, asset, or rights status is
unconfirmed.

## 1. Source record (verified 2026-09-06)

| Source | Status | Result |
| --- | --- | --- |
| LinkedIn profile (`mahbuburrahmanart`) | **Blocked** (HTTP 999) | Facts taken from the client-supplied documents only |
| Behance (`mahbub_rahman`) | ✅ Fetched live | 12 public projects; titles + URLs used as real work entries |
| Pinterest (`artmahbub`) | ✅ Fetched live | Boards confirm Bangla typography / character design interest; profile name "Mahbub Rahman" |

## 2. Rights confirmations needed from Mahbubur

Corporate deliverables produced for Bank Asia already exist publicly on his
Behance, but per the brief they must not be presented as final until he
approves public display on this site. All are currently flagged
"Pending rights confirmation" on the site:

- [ ] Annual Integrated Report (behance.net/gallery/180416521)
- [ ] Sustainability Report (behance.net/gallery/80137149)
- [ ] Corporate Outlook Booklet 2022 (behance.net/gallery/185903135)
- [ ] Corporate Outlook 2017 (behance.net/gallery/79794289)
- [ ] Brand event production (signage, X-stands, backdrops) — not yet uploaded anywhere; card is unlinked until assets arrive
- [ ] Corporate presentations — same
- [ ] Campaign visuals — same

Brand identity work (Swift Code, Sadik & Counsel, MTS) is shown as published
via Behance. Confirm he is comfortable deep-linking those three.

## 3. Copy approvals

- [ ] Positioning line (currently the client's verbatim sentence).
- [ ] About intro paragraph (working draft derived from the brief).
- [ ] Services group descriptions.
- [ ] Confirm title rendering: "Brand & Communications Designer".

## 4. Visual direction

- [ ] Approve accent color (`#B8442A` working default).
- [ ] Approve the Bengali typographic accent usage (hero annotation, footer,
      About eyebrow — set in Noto Serif Bengali, SIL OFL).
- [ ] Supply a portrait photo if one is wanted later (currently no photo
      anywhere — intentional, typographic-first).

## 5. Portfolio imagery

Work cards currently use typographic covers (title set on a neutral tint)
because no approved imagery exists. When Mahbubur supplies approved images:

- [ ] Optimize to WebP/AVIF, place in `public/images/`.
- [ ] Replace the typographic cover in `WorkCard.tsx` with `<img>` + alt text.
- [ ] Keep captions and rights flags intact until confirmation.

## 6. Launch gate

- [ ] Home → Work → Services → About → Contact tested on mobile + desktop (done for prototype).
- [ ] All "pending" flags removed only after rights confirmation.
- [ ] Custom domain connected, HTTPS verified.
- [ ] `mailto:` links tested on real devices.
- [ ] Final approval recorded (date + approver): ______________
