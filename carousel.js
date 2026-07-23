// Horizontal scroll-snap carousel with prev/next arrows.
// Two flavors:
//   <div class="carousel" data-dir="assets/food" data-link="food.html"></div>
//     -> fills itself with images from <dir>/manifest.json, each slide linking to data-link
//   <div class="carousel"> ...static <a class="slide"> children... </div>
//     -> just wraps existing slides with the track + arrows
(function () {
  function arm(el, track) {
    const prev = document.createElement("button");
    const next = document.createElement("button");
    prev.className = "car-btn prev"; next.className = "car-btn next";
    prev.textContent = "←"; next.textContent = "→";
    prev.setAttribute("aria-label", "Scroll back");
    next.setAttribute("aria-label", "Scroll forward");
    const step = () => Math.max(track.clientWidth * 0.8, 200);
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    el.append(prev, next);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".carousel").forEach(async (el) => {
      const track = document.createElement("div");
      track.className = "track";
      while (el.firstElementChild) track.appendChild(el.firstElementChild);
      el.appendChild(track);

      const dir = el.dataset.dir;
      if (dir) {
        let items = [];
        try { items = await (await fetch(dir + "/manifest.json")).json(); } catch { /* leave empty */ }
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
      if (track.children.length > 1) arm(el, track);
    });
  });
})();
