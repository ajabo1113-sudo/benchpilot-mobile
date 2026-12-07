# LMBRLY branding implementation

The official starting point for the rebrand is the owner-supplied package in [`brand/`](../brand/). The Brand Starter guide, the preserved Designer Source readme and token specification, and [`brand-usage.md`](brand-usage.md) define the identity. Earlier concept explorations and the Phase 0 planning brief are historical and do not supersede these assets.

## Approved identity and asset use

- Product name: **LMBRLY**.
- Tagline: **PLAN. MANAGE. MAKE.**
- Core colors: graphite `#20252A`, amber `#D98236`, parchment `#E8DDC9`, and sage `#657C70`.
- The join detail uses `#A94F24` as specified in `brand-tokens.json`.
- Main interface/sidebar and sign-in lockups use Designer Source SVGs: the primary graphite wordmark on light surfaces and the parchment wordmark on transparent dark surfaces. The symbol and favicon use supplied mark assets. Installed-app icons use the package's correctly sized PNG exports.
- The 512px icon in the app is sourced from `lmbrly-icon-512.png`. The package file named `pwa-512.png` is actually 1024×1024, so it is not declared as a 512px icon.
- The core logo is an image and is not recolored from workshop profile settings. Customer workshop logos and colors remain separate profile data and continue to apply where they belong, including customer documents.

## Typography

The guidelines specify Montserrat for headings and Inter for interface text. The package does not include font files, and remote font downloads would undermine offline operation. The app therefore uses local font-family fallbacks beginning with Montserrat and Inter, followed by installed system fonts. Exact letterforms depend on fonts available on the device. Add licensed font files only as a separately reviewed, versioned asset update.

## Compatibility boundaries

This is a display and asset rebrand. The current Pages URL remains `https://ajabo1113-sudo.github.io/benchpilot-mobile/` until the owner selects a branded domain. Existing local storage keys, export data versions, Supabase project configuration, `user_workshop` table and JSON snapshot shape, and old launcher filenames remain in place. Imports continue to accept LMBRLY, BenchPilot, and Jabo Workshop backup files. New backup filenames and metadata use LMBRLY.

Historical database migration names and records are retained. The app's Supabase config global and the original customer document snapshots are not renamed or rewritten as part of this visual migration. No database migration or customer data transformation was made.

## Offline delivery

`sw.js` precaches the brand token stylesheet, brand UI overrides, application lockups/icons, and the 180px touch icon with the app shell. The browser cache name is now LMBRLY-branded; activation removes the old BenchPilot app-shell cache after the new shell is installed.

The supplied Brand Starter package and Designer Source package are preserved under `brand/`. The Designer Source's horizontal and stacked master SVGs contained a mismatched closing group tag; the originals remain untouched under `brand/designer-source/`, and the app uses corrected copies under `brand/svg/`. The dark lockup copies omit only the opaque background rectangle so they sit cleanly on the app's dark surfaces; all logo paths, colors, and lettering remain from the source. `docs/brand-tokens.css` is the active root token stylesheet. The root `icon.svg` and 192/512 PNG files are compatibility paths used by existing manifest consumers and resolve to the supplied LMBRLY artwork.
