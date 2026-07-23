# joelpaul.me

Personal site. Plain HTML/CSS, no framework, no build step for the pages themselves.
Hosted free on GitHub Pages at [joelpaul.me](https://joelpaul.me).

## Adding photos

**Food** — drop a photo into `assets/food/` named as its caption
(`Confit Garlic Foccacia.jpg` shows as "Confit Garlic Foccacia"), commit, push. Done —
the deploy workflow regenerates thumbnails and the gallery automatically.
`assets/food/extra/` is a local-only staging area (gitignored); move a photo up one
level when it's ready to publish.

**Personal** — drop a photo into `assets/me/` (any filename), and optionally add a
caption line to `assets/me/captions.json`:

```json
"20260801_123456.jpg": "What was happening here"
```

Photos without a caption entry still appear, just uncaptioned. Galleries show
newest photos first (by git commit date).

## Previewing locally

```bash
python3 scripts/build_galleries.py   # generates manifests + thumbnails (needs: pip install Pillow)
python3 -m http.server 8000          # then open http://localhost:8000
```

You only need the first command for gallery pages — everything else is static files.

## One-time hosting setup

1. **GitHub Pages**: repo Settings → Pages → Source: **GitHub Actions**.
2. **DNS at Hover** for `joelpaul.me`:
   - Delete existing Wix records (A/CNAME pointing at Wix).
   - Add four A records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Add a CNAME record: `www` → `jpaul156.github.io`
3. Repo Settings → Pages → Custom domain: `joelpaul.me` → wait for the DNS check → tick **Enforce HTTPS**.
4. Once the site is live and confirmed working on the domain: cancel the Wix plan.
