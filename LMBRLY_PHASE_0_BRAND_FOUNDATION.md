# LMBRLY Phase 0: Brand and Product Foundation

**Status:** Superseded for brand direction by the owner-provided `brand/` starter package. Retained as historical planning context; implementation has begun from the official assets and guidance.

## Purpose

This historical brief recorded early product-direction and compatibility recommendations before the official brand starter was supplied. Its implementation guidance is retained where still relevant, but its proposed identity and approval status have been superseded.

## Product position

**LMBRLY is a workshop management workspace that adapts to the way each person works.** It should feel capable and dependable for a professional shop while remaining calm and approachable for a new woodworker. The product promise is that people can bring projects, materials, builds, quotes, and shop routines together without needing every feature turned on at once.

### Brand character

- **Capable:** precise, clear, and dependable around measurements, inventory, and money.
- **Considered:** helps people see the next useful action without crowding the screen.
- **Craft-aware:** respects the care and judgment behind making, without relying on rustic decoration.
- **Modern:** organized software with a durable offline experience.

### Voice

Use plain, direct language. Prefer “Add a material” to “Create a new inventory asset.” Explain consequences before destructive actions, and describe sync status in terms people understand (“Saved on this device,” “Waiting to sync,” “Choose a copy”). Avoid trade-specific language when a general term is clearer.

**Earlier proposed tagline:** “Your workshop, in order.” The official starter package now specifies **PLAN. MANAGE. MAKE.** and takes precedence.

## Visual identity proposal

### Approved direction: LM joinery monogram

Develop a custom geometric **LM** mark based on alignment and interlocking planes. The letters must both be present and legible; the mark must not collapse into an L-only symbol. Use a compact silhouette with a precise joint detail such as a mortise, tenon, half-lap, or measured offset. Pair it with a confident LMBRLY wordmark. The symbol should read as a software identity first; a secondary interpretation of structure or joinery is a bonus. The current final modular comparison includes thicker mirrored-L LML marks and five reversed-L LBL marks in [`brand-concepts/LMBRLY-final-modular-LML-LBL.html`](brand-concepts/LMBRLY-final-modular-LML-LBL.html). Earlier explorations remain in the six-concept and ten-refinement galleries.

Avoid literal saw blades, hammers, wood-grain fills, and detailed workshop scenes as the primary mark. The current `icon.svg` uses a green rounded square with an outlined isometric box. It is a practical placeholder, but its generic box reads as a container and is not distinctive enough to anchor the new product.

### Asset family to design from one master mark

1. Primary horizontal logo: symbol plus LMBRLY wordmark.
2. Secondary stacked logo for narrow spaces.
3. Standalone symbol for app icons, avatars, and loading states.
4. Wordmark-only lockup for documents and compact headers.
5. Monochrome light and dark variants.
6. Favicon and PWA icons, including a maskable icon with safe padding.
7. Windows and macOS application icon sets derived from the same master.
8. Login, account creation, and onboarding lockups.
9. Lightweight dashboard and empty-state illustrations using the same geometry.
10. Customer-facing quote/invoice styling that leaves the customer’s own shop identity primary.

### Recommended product palette

Separate LMBRLY product colors from the shop colors already stored in `settings.branding`. The latter are customer personalization and should continue to drive customer-specific business documents where intended.

| Token | Proposed value | Use |
|---|---:|---|
| Pine | `#173D34` | Primary brand, selected navigation, primary action |
| Deep pine | `#102D28` | Pressed/strong contrast and dark-surface accents |
| Sage | `#DCE8DF` | Soft selected surfaces and supporting accents |
| Canvas | `#F5F6F2` | Light application background |
| Surface | `#FFFFFF` | Cards, dialogs, fields |
| Ink | `#202722` | Primary text |
| Muted | `#68736B` | Secondary text |
| Border | `#DDE3DC` | Dividers and control boundaries |
| Amber | `#B8782E` | Attention and in-progress guidance |
| Brick | `#A84C3D` | Destructive/error states |

For dark theme, define a separately tuned semantic palette rather than inverting these values: charcoal-green canvas, raised forest surfaces, pale text, restrained sage accents, and status colors checked for contrast. Keep status meaning consistent in both themes and never rely on color alone.

These values are a starting direction based on the existing forest-green and warm-neutral design, not final production tokens. Check contrast and real component states before adopting them.

### Typography and UI materials

- Use a highly legible sans-serif for application UI and dense data, with tabular numerals for measurements, dates, and costs.
- Keep a distinctive display face only for page titles or editorial moments. Do not let decorative typography reduce scanning speed in tables or forms.
- The current CSS names `DM Sans` and `DM Serif Display`, but no local font asset is present in the repository file inventory. For a genuinely offline PWA, either bundle appropriately licensed fonts or use a tested system-font stack. Do not depend on a remote font request for the core interface.
- Adopt one icon family with consistent stroke/filled treatment and accessible labels. The current interface mixes glyph characters and text symbols, which can vary by platform.
- Use a small radius scale (tight controls, standard cards, large dialogs), one spacing scale, restrained elevation, and consistent focus/hover/pressed/disabled states.

## Feature taxonomy recommendation

Organize the catalog by customer job, not by implementation module. These categories can power onboarding cards, navigation groups, dashboard recommendations, and later plan descriptions.

| Category | Feature capabilities |
|---|---|
| **Plan work** | Projects, tasks/status, project notes, cut lists, cut drawings, material requirements |
| **Reuse designs** | Reusable builds, build drafts, version history, project build assignments |
| **Manage materials** | Material catalog, on-hand inventory, project allocations, purchase history, replacement pricing, labels |
| **Serve customers** | Customer records, estimates/quotes, invoices, payments, reusable line items |
| **Run the shop** | Equipment inventory, maintenance schedules/history, work/time tracking, shop notes |
| **Workshop tools** | Measurement converter, cut calculator, area/volume, angle, weight/quantity, timers, saved calculations |
| **Organize the space** | Storage locations, storage labels, QR-linked records, dashboard widgets |

Use multi-select onboarding prompts based on intent, for example: “What do you want LMBRLY to help with first?” Each category can open a few concise capabilities. A hobbyist should be able to choose projects and cut planning without being asked to configure invoicing or equipment.

Keep this taxonomy independent from plan packaging. A capability’s category describes its purpose; a separate entitlement catalog determines availability.

## URL and deployment recommendation

### Approved sequence

1. Keep `https://ajabo1113-sudo.github.io/benchpilot-mobile/` as the active application URL during the initial rebrand. Do not change existing customer access, PWA scope, or Supabase Auth redirects as part of the visual rename.
2. Select and acquire a LMBRLY-owned domain before promising a permanent branded URL. Then stage a new app URL, configure HTTPS and Supabase confirmation redirects, verify service-worker scope and install behavior, and provide a compatibility landing/redirect at the old URL.
3. Keep the old URL serving a useful transition path for already-installed PWAs and old launcher shortcuts. A redirect must be verified for installed-app navigation and Auth callbacks before retiring the old app shell.

The repository currently points both Windows launcher scripts and README/Auth instructions at the GitHub Pages URL. That URL change is therefore a coordinated deployment and account-access project, not just a text edit. Domain availability and ownership have not been checked in this assessment.

## Compatibility rules

1. **Do not rename data identity as part of product branding.** Keep `jabo-workshop-data-v1`, per-user local keys, legacy claim keys, cloud revision/base keys, and the existing Supabase table until a separately planned storage migration.
2. **Preserve backup import.** Continue accepting valid version 1–13 snapshots and files labeled BenchPilot or Jabo Workshop. New exports may identify as LMBRLY, but export version and data structure remain separate from the product display name.
3. **Preserve financial history.** Do not rewrite customer-facing quote/invoice snapshots, payments, totals, or logos during a rebrand. Newly created documents may use the new document template and current workshop profile.
4. **Coordinate cache versions and state versions.** A service-worker cache version is a shell release marker, not the data schema version. Upgrade the shell and state compatibility deliberately, and avoid a stale client writing snapshots it cannot understand.
5. **Retain old launcher filenames and links as aliases** through a transition period. Update visible titles and messages separately from filenames.
6. **Keep a configuration compatibility alias** if the Supabase config global is renamed. The old hosted app may still be loaded by a cached browser shell.
7. **Audit Auth and redirects explicitly.** Do not change Supabase Auth allowlists until the new deployment URL is verified and active.
8. **Use explicit brand migration mapping.** Categorize each match as customer-visible identity, internal compatibility identifier, deployment/URL, or historical documentation. Never do a blind global replacement.

## Repository touchpoints found

| Area | Current source | Phase 0 treatment |
|---|---|---|
| Product name/tagline | `app.js` `BRAND` near line 3 | Replace only after identity approval; retain stable data constants. |
| Local data identity | `app.js` `STORE_KEY` near line 4 | Preserve for compatibility. |
| Config global | `supabase-config.js` and `app.js` near line 55 | Preserve alias during any later rename. |
| Main app shell/wordmark | `index.html` lines 9–22 | Rebrand title, Apple title, aria label, wordmark, and shell mark together. |
| PWA identity | `manifest.webmanifest` | Update name, short name, theme/background colors, icon assets after visual approval. |
| Offline shell cache | `sw.js` line 1 and cache cleanup prefix | Establish a new shell release identifier; do not conflate with snapshot version. |
| Windows launchers | `Launch BenchPilot.ps1`, `Launch Jabo Workshop.ps1`, matching `.cmd` files | Update visible copy; retain legacy entry files as aliases. |
| Backup and recovery output | `app.js` near lines 976–977 and restore handler near line 1169 | Change new filename/display labels deliberately; keep import compatibility and stable key. |
| User-visible copy | `app.js` timer, account/settings, sync, and error strings | Audit for customer-facing terms, especially around onboarding and recovery. |
| Existing customer documents | invoice render path in `app.js`, document snapshots | Preserve existing snapshots; change only templates for new documents. |
| Documentation and deployment | `README.md`, implementation plans, `supabase/MIGRATION_REVIEW.md`, SQL comments | Update with explicit historical/operational context, not global replacement. |

No separate website metadata/social preview image, app-store listing, native icon bundle, or design-token file currently appears in the repository inventory. These become new deliverables when those distribution channels are started.

## Owner decisions

This brief predates the official starter package and is retained as an audit trail. The owner later supplied the authoritative logo assets, palette, and tagline **PLAN. MANAGE. MAKE.** The current URL remains during the rebrand, with a branded domain to be selected later.

The following logo-concept decision is superseded by the supplied official assets:

1. **LM construction:** the supplied brand package is now the source of truth.

The feature taxonomy remains planning context. Selecting and acquiring a branded domain is a later decision.
