# Storefront release readiness — December 10, 2026

## Verified as of December 10
- PR #43 merged into main. GitHub Storefront build check #103 passed, including release validation and Cloudflare Worker packaging.
- The deployed Shop and Cozy Maintenance pages were observed in a live desktop browser; Shop, return navigation, collection navigation and visible purchase links passed the reported checks. No visible or console errors were reported. The owner confirmed the live iPhone appearance matches. This does not establish a full mobile accessibility or checkout audit.
- Vehicle Maintenance Logbook and Business Mileage Logbook (standard and compact layouts) are marked available in the catalog. The vehicle paperback and hardcover purchase links and both mileage layout links are configured. A completed Amazon purchase has not been tested.
- Pip's Cloud Magic Coloring Book and The Missing Rainbow remain coming soon in the catalog. Confirm KDP publication and exact listing URLs before changing either.
- Cozy Maintenance remains in development. Digital Tools lists the $14.99 Maintenance & Turnover Toolkit and links to its Payhip listing. Verify buyer access separately from the local link check. The contact page links to the business email; delivery has not been independently tested. Newsletter signup remains disabled.

## Automated release gate
Run `npm run check:release` before deploying. This includes asset, purchase-link, experience, type, build, and build-output checks. GitHub CI also runs a Cloudflare packaging dry run; that is not evidence of live deployment. Verify the actual deployed pages after each update.

## Remaining commercial launch gates
- Confirm Pip sample images match the approved final KDP interior. Add only owner-approved artwork and verified live listing URLs.
- Confirm published Amazon product destinations and perform targeted browser checks after changes. Do not place orders.
- Check mobile navigation, keyboard focus, accessibility and horizontal overflow on affected routes; distinguish owner visual confirmation from automated or interactive test evidence.
- Confirm the contact mailbox works and review privacy copy before enabling newsletter or collecting personal data.
- Obtain explicit owner approval before enabling discoverability. Retain `public/robots.txt` disallow and the static noindex rule until then; update associated tests, canonical metadata and sitemap as part of a separately reviewed launch change.
- Keep unreleased apps and digital products clearly labeled, without speculative prices or purchase/download links.

No sale, publication, live-browser pass or deployment should be inferred solely from a successful CI build.
