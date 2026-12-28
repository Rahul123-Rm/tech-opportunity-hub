# Tech Opportunity Hub

Single-page IT job and freelance dashboard: live searches, location and date filters, saved openings and editable WhatsApp-ready posts. The app never posts or sends messages automatically.

## Deploy on GitHub Pages (recommended)

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose branch **main** and folder **/(root)** or **/docs**, then click **Save**. Both publish the dashboard.
4. After GitHub finishes the deployment, visit https://rahul123-rm.github.io/tech-opportunity-hub/.

The static edition fetches direct company career listings (Lever) and Freelancer projects using their browser-compatible public APIs. Himalayas is omitted in the Pages edition because its API does not expose cross-origin access. Available roles and budgets are source-dependent. Saved/posted status, settings and manual listings stay in the user's browser; the site itself is public.

When editing the Worker source, run `npm run build:pages`, commit the regenerated `index.html` and `docs/index.html`, and push to `main`. GitHub Pages publishes the updated static site from that branch. No separate hosting or API credentials are required.

Official Pages guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Optional Worker edition

The original server-backed edition is retained in `worker/index.js`; it also supports Himalayas. To host it separately on Cloudflare Workers, use `npm install`, `npm run check`, and `npm run dev`. Connect this repo to Workers Builds and use `npx wrangler deploy` as the deployment command (requires your own Cloudflare account). If private access is desired, configure Cloudflare Access before sharing the URL.

Never commit account tokens or credentials.
