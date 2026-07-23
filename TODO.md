# Site TODO

Placeholder text on the site is marked with striped `[bracketed]` boxes — search the
HTML for `class="placeholder"` to find them all.

## Needs info / assets from Joel

- [ ] **Ghost Bike** ([ghost-bike.html](ghost-bike.html)) — link to the memorial site, a short
      description of how it works (who is memorialized, how stories/locations are collected,
      how someone contributes), and a photo if there is one. The page is currently concept-only.
- [ ] **Tonight** ([tonight.html](tonight.html)) — screenshots of the current app (event list +
      transit map). Also confirm the description of the current Boston-area version is accurate.
- [ ] **Helm / Compass** ([helm-compass.html](helm-compass.html)) — screenshot pair (TV + phone).
- [ ] **Bounty Board** ([bounty-board.html](bounty-board.html)) — screenshot of the board; confirm
      the description matches how you actually use it with Gabe.
- [ ] **RCV talk** ([projects.html](projects.html)) — link to the talk video (was on the old Wix
      site via Cape Cod Community Media Center / League of Women Voters).
- [ ] **Photo captions** — I drafted captions in `assets/me/captions.json` from looking at the
      photos; reword them in your own voice.
- [ ] Decide on the `assets/food/extra/` photos (currently local-only, not published).

## Multi-user setup work (before removing the signup placeholders)

- [ ] **Helm / Compass** (`jpaul156/helm-compass`) — currently the Firestore rule hard-codes your
      email, so "run your own" = fork + own Firebase project (README covers it). If you instead
      want a *hosted* multi-user version, it needs: per-user data namespacing in Firestore,
      rules keyed on `request.auth.uid` instead of a fixed email, and a signup flow. Then replace
      the `[signup instructions go here]` box on helm-compass.html.
- [ ] **Bounty Board** (`jpaul156/taskmaster`) — same shape of work: it's a single household board
      today. Multi-family use needs per-family boards + auth (or document a fork-and-host path in
      a README — the repo currently has no README at all). Then replace the placeholder on
      bounty-board.html.
- [ ] **Ghost Bike** — whatever's needed to make the memorial site public, then link it.

## Hosting cutover

- [ ] Enable GitHub Pages (Settings → Pages → Source: GitHub Actions) — see README.
- [ ] Point Hover DNS at GitHub Pages, set custom domain, enforce HTTPS — see README.
- [ ] Verify joelpaul.me serves the new site, then cancel the Wix subscription.

## Nice-to-haves

- [ ] Photos for more of the random projects — the homepage carousel has only the Halloween
      costume so far. Drop an image in `assets/projects/` and copy the slide pattern in
      index.html (there's a comment marking the spot).

- [ ] More GabeTreks episodes (the trailer promises a series…), and a page for the
      Mumbai → Trivandrum trip (Feb 2027) when it firms up.
- [ ] A proper Open Graph preview image (og:image) so links shared to chats look good.
- [ ] `blue-view` repo — if it's a real project, decide whether it belongs on the shelf.
