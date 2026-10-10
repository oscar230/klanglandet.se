# Klanglandet Festival 2026
This is the website [klanglandet.se](https://klanglandet.se/) for the festival Klanglandet held during the summer of 2026.

# Develop
Feel free to push a PR with changes if you have any suggestions.
```bash
$ npm install
$ npm run dev
```
Requires Node.js 20 LTS (or any version SvelteKit 2.x supports — see [CLAUDE.md](./CLAUDE.md#toolchain-notes)).

## Test the production build locally
Production (klanglandet.se) is a fully static export served from AWS S3 behind CloudFront — there is no Node server at runtime. Two ways to check that locally, in order of fidelity:

### Quick check
```bash
$ npm run build
$ npm run preview
```
Fast, and good enough for most changes — but Vite's preview server doesn't exactly reproduce how S3 (website hosting) + CloudFront resolve a directory URL to its `index.html`, or serve the custom 404 page with a real 404 status.

### Full parity (do this before shipping anything that touches routing, the 404 page, or asset paths)
Build and serve the exact same `build/` output through a plain static file server configured the same way S3 + CloudFront serve it in production — same directory→`index.html` resolution, same 404 page and status code:
```bash
$ podman build -t klanglandet-se .
$ podman run --rm -p 8080:80 klanglandet-se
```
Then open http://localhost:8080 — try a few routes and a made-up path (e.g. `/does-not-exist`) to confirm the 404 page shows up with an actual 404 status. `docker` works the same way if you don't have `podman`. This container is a local testing tool only; it's not what runs in production — see [CLAUDE.md](./CLAUDE.md) for the real AWS architecture and how deploys work.

### Clean packages
Update and removed unused packages
```bash
$ npx --yes npm-check --update-all
```


## Legal
* Logotypes
    * [Funded by the European Union](https://ec.europa.eu/regional_policy/information-sources/logo-download-center_en)
    * [Karlstads kommun](https://karlstad.se/flytta-till-karlstadsregionen/platsvarumarke/var-logotyp)
    * [Region Värmland](https://www.regionvarmland.se/regionvarmland/om-regionen/grafisk-manual/logotyp)
* Fonts
    * [Poiret One](https://fonts.google.com/specimen/Poiret+One)
    ```
    Copyright (c) 2011, Denis Masharov (denis.masharov@gmail.com)
    This Font Software is licensed under the SIL Open Font License, Version 1.1 . This license is copied below, and is also available with a FAQ at: https://openfontlicense.org
    SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
    ```
    * [Poppins](https://fonts.google.com/specimen/Poppins)
    ```
    Copyright 2020 The Poppins Project Authors (https://github.com/itfoundry/Poppins)
    This Font Software is licensed under the SIL Open Font License, Version 1.1 . This license is copied below, and is also available with a FAQ at: https://openfontlicense.org
    SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
    ```
    * [Zen Dots](https://fonts.google.com/specimen/Zen+Dots)
    ```
    Copyright 2021 The Dots Project Authors (https://github.com/googlefonts/zen-dots)
    This Font Software is licensed under the SIL Open Font License, Version 1.1 . This license is copied below, and is also available with a FAQ at: https://openfontlicense.org
    SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
    ```