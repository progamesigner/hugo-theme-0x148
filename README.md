[![GitHub release](https://img.shields.io/github/release/progamesigner/hugo-theme-0x148.svg?style=for-the-badge)](https://github.com/progamesigner/hugo-theme-0x148/releases/latest)
[![GitHub Release Date](https://img.shields.io/github/release-date/progamesigner/hugo-theme-0x148.svg?style=for-the-badge)](https://github.com/progamesigner/hugo-theme-0x148/releases)
[![license](https://img.shields.io/github/license/progamesigner/hugo-theme-0x148.svg?style=for-the-badge)](LICENSE)

![0x148](images/screenshot.png?raw=true)

# 0x148

A theme for Hugo with customizations.

## Features
 - Responsive and mobile friendly
 - Configurable menu of navbar, navbar links, share menu
 - Pages for archives, categories, and tags
 - Post archetype features:
    - Hero covers
    - Table of contents
 - Shortcodes:
    - expand
    - figure
    - hero
    - mailvelope
    - message
 - Support multilingual mode and internationalization (i18n)
 - Support code highlighting (based on Chroma / Pygments)
 - Support search and filters in taxonomy terms page
 - Support Google AMP
 - Support Open Graph, Twitter card, and google news (via Hugo built-in templates)
 - Easily and extensively customizations
    - Custom CSS
    - Custom JS
    - Custom Head / Header / Footer
 - Intergrated with Google Analytics, Disqus, and Iconify

## Quick Start

```shell
mkdir themes
cd themes
git clone https://github.com/0x148/hugo-theme-0x148.git
```

## Documentation

Check the [documentation](https://theme.0x148.com) for detailed documentation of hugo-theme-0x148.

If it's your first time using Hugo, please check [Hugo official documentation](https://gohugo.io/overview/introduction/) also.

## Development

If you find a bug or want to request a new feature, feel free to open an issue.

## Deploying to Cloudflare

The demo site at <https://theme.0x148.com> runs on Cloudflare Workers with static assets and no Worker script. `vite.config.mts` uses Cloudflare Vite plugin 2.x to package `docs/public/` and Cloudflare returns the nearest Hugo `404.html` for unknown paths.

```sh
npm ci
npm run deploy:prod   # production webpack assets and the Hugo demo site (needs Hugo extended)
npm run preview       # serve docs/public/ with cf dev
npm run build:dev     # development assets and drafts
```

GitHub Actions runs the checks in `checks.yaml` before `deploy.yaml` uploads a preview for every branch push, including `main`. The run summary shows the preview URL. Dependabot only runs checks and builds. Cloudflare credentials are available only to the upload and production deployment steps.

Push a SemVer `v*` tag to run `release.yaml`. The tag must match the root `VERSION` file (currently `1.3.6`, without `v`); the theme remains a Go module and has no package version. The same commit must already have a successful `main` push workflow. The workflow verifies that run and the remote tag before publishing a GitHub Release. Stable releases such as `v1.2.3` call the production job in `deploy.yaml`; prereleases such as `v1.2.3-rc.1` only publish on GitHub. If deployment fails, rerun the original tag workflow.

The deploy jobs run `cf build --mode preview` and `cf workers versions create --prebuilt --mode preview --preview-alias` for previews, and `cf build --mode production` and `cf deploy --prebuilt --mode production` for production, from the repository root. The workflow needs the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. `cloudflare.config.ts` sets the custom domain to `theme.0x148.com`, turns off the production `workers.dev` URL, and keeps preview URLs on.

## License

The hugo-theme-0x148 is licensed under the MIT license. Check the [LICENSE](LICENSE) file for details.
