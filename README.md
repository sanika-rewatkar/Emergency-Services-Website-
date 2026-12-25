# Emergency Services

Review draft of an India-focused emergency guide. This is not a dispatch service or an approved public release. In an emergency in India, call 112 and follow the dispatcher.

The draft includes the home page, 16 category pages, and 145 incident guides. Each category lists India's 112 emergency number, plus verified additional contacts where relevant. Check the coverage before using an additional contact.

All 293 written steps have a short animated diagram, a still option, and an original captioned WebM demonstration. The media illustrate the written actions rather than replacing them or hands-on training.

## Run locally

Use Node.js 20 or newer for building and testing. There are no npm dependencies to install. If `dist` is already built, run just the Python command to preview it locally.

```powershell
node .\build.mjs
node --test
python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open [the local draft](http://127.0.0.1:4173/) while the preview command is running. Stop it with `Ctrl+C`. The generated `dist` folder contains static files and does not require Node.js to serve.

## Update the draft

Edit `catalog.mjs` for categories and the three original guides, and the modules in `content` for the other guides and their sources. A guide's primary category owns its URL; `alsoIn` adds links from other categories. Treat existing URLs as stable when revising titles.

Edit `contacts.mjs` to update phone numbers, documented service coverage, sources, and verification dates. Keep 112 as the primary number for immediate emergencies across India, and identify any additional line's narrower coverage or non-dispatch purpose.

The included demo assets are silent illustrations. Update the action and caption for expanded guides in `content/storyboards.mjs`. With Python, Pillow, and OpenCV (VP8 WebM support) installed, run `npm run media` to regenerate the expanded illustrations and `python .\media\render_demos.py` for the six original demos. Run the site build after changing media or captions. The pages use a still image when reduced motion is requested and request video only when **Play demo** is used.

## Required before publication

- Have qualified emergency-care and safety reviewers check the advice for India, including when to call, what not to do, and where roles differ for an affected person and a bystander.
- Review the diagrams, videos, and captions against the written steps. Prioritise CPR/AED, choking, pregnancy/newborn care, chemical exposure, and other instructions where an incorrect depiction could lead to harm.
- Recheck published phone numbers, documented coverage, and each number's purpose before release. Verification is against official sources; do not make test calls to live emergency lines.

The site remains a review draft until qualified reviewers sign off.

## Host on Netlify

The site is static, so Netlify only needs the generated `dist` folder. `node .\build.mjs` replaces `dist` with a clean build that includes `404.html` and the `_headers` file.

- **Netlify Drop:** sign in at [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `dist` folder onto the page. To update the live site, drag a new `dist` onto the project's **Deploys** page. Netlify recommends deploys under 50 MB; this build is about 41 MB.
- **Netlify CLI:** `npx netlify-cli deploy --dir=dist` creates a draft URL for checking. Add `--prod` to publish to the live URL. The live project is `emergency-services-guide` at https://emergency-services-guide.netlify.app, so after `npx netlify-cli login` you can update it with `npx netlify-cli deploy --site emergency-services-guide --dir=dist --no-build` (draft) and the same command with `--prod` (live).
- **Git:** connect a repository and Netlify runs the build command in `netlify.toml`. The generated media in `assets` must be committed.

`deploy/_headers` is copied into `dist` and deployed with the site. It stops browsers guessing file types, blocks other sites from framing these pages, and limits referrer information.

The free plan adds a fixed "Powered by Netlify" badge to the bottom-right of public pages, so the footer has extra bottom padding to keep the emergency number clear of it. Do not hide the badge; removing it is a paid feature. A strict `Content-Security-Policy` is not set because it breaks that badge's styling. If you move to a plan without the badge, this policy was tested with this markup and can be added to `_headers`: `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`. Because the pages use no inline scripts or styles, it blocks nothing the site needs.

While the guidance is under review, keep the site unlisted. Every page has `<meta name="robots" content="noindex">` and the footer says the guidance is pending safety review; both come from `page()` in `build.mjs`. Remove them only after the checklist above is complete. Netlify starts new projects on teams created after 28 July 2026 as private; this project's production and preview visibility were switched to **Public** under **Project configuration > General > Visitor access > Project visibility**. Set it back to Private there to take the site offline for visitors without deleting it.

Netlify's free plan is credit-based. A production deploy uses 15 credits, bandwidth uses credits, and when the monthly credits run out Netlify pauses every site on the account until the next cycle. Draft deploys do not use production-deploy credits, so check changes in a draft first and publish deliberately. See [how credits work](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work/).
