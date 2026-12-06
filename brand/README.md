# LMBRLY Brand Starter Pack

This is a practical starter asset package for implementing the LMBRLY identity in the application.

## Brand direction
- Symbol: rounded geometric orange L inside a graphite circle.
- Tagline: PLAN. MANAGE. MAKE.
- Style: restrained, modern, architectural/industrial, premium.
- Do not add blueprint grids, rulers, saw blades, trees, or extra illustrations to the primary mark.

## Colors
- Graphite: #20252A
- Warm Amber: #D98236
- Parchment: #E8DDC9
- Sage: #657C70

## Typography
- Brand/headings: Montserrat (SemiBold/ExtraBold)
- UI/body: Inter (Regular/Medium)
- SVG wordmarks use font-family fallbacks. For production, install/load Montserrat and Inter or convert final wordmark lettering to paths after approval.

## Files
- `svg/`: scalable vector masters. Prefer these in the app and website.
- `png/app-icons/`: raster app icons at common sizes.
- `png/logos/`: quick-use raster lockups for mockups and previews.
- `docs/brand-tokens.css`: starter CSS variables.
- `docs/brand-usage.md`: implementation notes.

## Important design note
These are clean, editable starter vectors reconstructed from the supplied brand reference, not the original designer's source files. Treat them as the implementation starting point and compare them against the reference image before final production. The exact font rendering may vary by environment.

## Recommended Codex workflow
1. Inspect the current app structure before changing files.
2. Copy `svg/` into the public branding directory.
3. Use the dark icon for dark contexts and light icon for light contexts.
4. Load Montserrat and Inter consistently.
5. Centralize the provided color tokens.
6. Replace old branding without altering app logic, Supabase, authentication, subscriptions, or user data.
7. Verify logo visibility at 16, 32, 48, 192, and 512 pixels and check mobile layouts.
