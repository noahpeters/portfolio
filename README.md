# Portfolio

Static portfolio website.

## Deployment

The production URL is https://noah.peters.haus/. The custom domain in `wrangler.jsonc` serves the entire hostname, with `index.html` at `/`. Use the Cloudflare account that manages the `peters.haus` zone.

Cloudflare Workers Builds connects directly to GitHub. Once connected, each push to `main`, including a merged pull request, deploys the static site. Cloudflare manages the deployment token. This workflow requires no GitHub Actions secrets.

### Repository settings

- [wrangler.jsonc](wrangler.jsonc) sets the Worker name, compatibility date, and repository root as the static asset directory.
- [.assetsignore](.assetsignore) includes root HTML and CSS files plus `styles/` and `assets/`. It excludes `_template.html`, the README, and tooling files. Update it when adding a new asset directory.

### One-time Cloudflare setup

After the configuration lands on `main`, open **Workers & Pages** in the [Cloudflare dashboard](https://dash.cloudflare.com/). Create a Worker from GitHub or connect the existing Worker under **Settings → Builds**. Grant the Cloudflare GitHub app access to `noahpeters/portfolio`.

| Setting | Value |
| --- | --- |
| Worker name | `noah-peters-portfolio` |
| Repository | `noahpeters/portfolio` |
| Production branch | `main` |
| Automatic production deployments | Enabled |
| Root directory | Repository root |
| Build command | Leave blank |
| Deploy command | `npx wrangler deploy` |
| Deployment credentials | Use the Cloudflare-generated build token |

Cloudflare stores the GitHub connection and build triggers. Update this table if those settings change.

### Verification

Run `npx wrangler deploy --dry-run` from the repository root to check packaging locally. After a merge, check the Worker’s build history for the matching commit and a successful deployment. Open the deployed URL and check the homepage, the Bulletin case study, and the full-size screenshots.
