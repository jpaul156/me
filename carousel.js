// Center-stage rotating carousel: one slide is prominent, the rest dim;
// auto-advances through the loop, pauses on hover or manual scrolling.
// Two flavors:
//   <div class="carousel" data-dir="assets/food" data-link="food.html"></div>
//     -> fills itself from <dir>/manifest.json, each slide linking to data-link
//   <div class="carousel"> ...static <a class="slide"> children... </div>
(function () {
  const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ROTATE_MS = 3500;
  const MANUAL_PAUSE_MS = 8000;

  async function fillFromManifest(el, track) {
    const dir = el.dataset.dir;
    let items = [];
    try { items = await (await fetch(dir + "/manifest.json")).json(); } catch { return; }
    for (const item of items) {
      const a = document.createElement("a");
      a.className = "slide";
      a.href = el.dataset.link || "#";
      const img = document.createElement("img");
      img.loading = "lazy";
      img.src = dir + "/" + (item.thumb || item.src);
      img.alt = item.caption || "";
      a.appendChild(img);
      if (item.caption) {
        const cap = document.createElement("span");
        cap.className = "slide-cap";
        cap.textContent = item.caption;
        a.appendChild(cap);
      }
      track.appendChild(a);
    }
  }

  function init(el, track) {
    const slides = [...track.querySelectorAll(".slide")];
    if (slides.length === 0) return;
    let idx = 0;
    let pausedUntil = 0;
    let hovering = false;

    function center(i, smooth = true) {
      idx = ((i % slides.length) + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle("active", n === idx));
      const s = slides[idx];
      track.scrollTo({
        left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2,
        behavior: smooth ? "smooth" : "auto",
      });
    }

    if (slides.length > 1) {
      const prev = document.createElement("button");
      const next = document.createElement("button");
      prev.className = "car-btn prev"; next.className = "car-btn next";
      prev.textContent = "←"; next.textContent = "→";
      prev.setAttribute("aria-label", "Previous");
      next.setAttribute("aria-label", "Next");
      prev.addEventListener("click", () => { pausedUntil = Date.now() + MANUAL_PAUSE_MS; center(idx - 1); });
      next.addEventListener("click", () => { pausedUntil = Date.now() + MANUAL_PAUSE_MS; center(idx + 1); });
      el.append(prev, next);

      el.addEventListener("pointerenter", () => { hovering = true; });
      el.addEventListener("pointerleave", () => { hovering = false; });

      // manual drag/scroll: pause the rotation and adopt whichever slide lands nearest center
      let scrollDebounce;
      track.addEventListener("scroll", () => {
        pausedUntil = Math.max(pausedUntil, Date.now() + 1500);
        clearTimeout(scrollDebounce);
        scrollDebounce = setTimeout(() => {
          const mid = track.scrollLeft + track.clientWidth / 2;
          let best = 0, bestDist = Infinity;
          slides.forEach((s, n) => {
            const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
            if (d < bestDist) { bestDist = d; best = n; }
          });
          idx = best;
          slides.forEach((s, n) => s.classList.toggle("active", n === idx));
        }, 120);
      }, { passive: true });

      if (!REDUCED_MOTION) {
        setInterval(() => {
          if (!hovering && Date.now() > pausedUntil && document.visibilityState === "visible") {
            center(idx + 1);
          }
        }, ROTATE_MS);
      }
    }

    center(0, false);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".carousel").forEach(async (el) => {
      const track = document.createElement("div");
      track.className = "track";
      while (el.firstElementChild) track.appendChild(el.firstElementChild);
      el.appendChild(track);
      if (el.dataset.dir) await fillFromManifest(el, track);
      init(el, track);
    });
  });
})();
