(() => {
  const body = document.body;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const progress = document.querySelector(".present-progress");
  let scrollFrame = 0;
  function updateProgress() {
    scrollFrame = 0;
    if (!progress) return;
    const extent = document.documentElement.scrollHeight - window.innerHeight;
    const value = extent > 0 ? Math.max(0, Math.min(1, window.scrollY / extent)) : 0;
    progress.style.setProperty("--reading-progress", value.toFixed(4));
  }
  function queueProgress() { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress); }
  addEventListener("scroll", queueProgress, { passive: true });
  addEventListener("resize", queueProgress, { passive: true });
  document.addEventListener("toggle", queueProgress, true);
  updateProgress();

  const records = [...document.querySelectorAll(".record")];
  if ("IntersectionObserver" in window && !reduced.matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: .08, rootMargin: "0px 0px 24px 0px" });
    document.querySelectorAll(".record, .lore-entry, .family-file, .arrival, .section-heading").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add("will-reveal");
      observer.observe(el);
    });
    reduced.addEventListener("change", () => {
      if (!reduced.matches) return;
      document.querySelectorAll(".will-reveal").forEach((el) => el.classList.add("is-visible"));
      observer.disconnect();
    }, { once: true });
  }
  if (!fine.matches) return;

  const cursor = document.createElement("div");
  cursor.className = "present-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = `<svg viewBox="0 0 40 40" focusable="false">
    <defs><linearGradient id="present-pointer-color" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#a9d3d9"/><stop offset=".48" stop-color="#e6a45b"/><stop offset="1" stop-color="#d85a42"/>
    </linearGradient></defs>
    <g class="present-cursor__arrow">
      <path d="M3 2.5 24 12 14 15.5 10 27 Z" fill="#171517" stroke="url(#present-pointer-color)" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M5 5 11.6 10.2 10.5 16" fill="none" stroke="#e8b86d" stroke-width="1" opacity=".8"/>
      <path d="m12 9 2.5 2.5-2.5 2.5-2.5-2.5Z" fill="#d6534d"/>
      <path d="m16 20 5 4m-8 0 4 5m5-8 4 3" fill="none" stroke="#d49a55" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>
    </g>
    <path class="present-cursor__corners" d="M26 4h7v7M33 22v7h-7M7 30H2v-6" fill="none" stroke="#e4a75e" stroke-width="1"/>
  </svg><span class="present-cursor__label"></span>`;
  body.appendChild(cursor);
  const label = cursor.querySelector(".present-cursor__label");
  let lastX = 0, lastY = 0, lastGrain = 0, grains = 0;

  function hide() {
    cursor.classList.remove("is-visible", "is-action");
    body.classList.remove("present-cursor-ready");
  }
  function grain(x, y, dx, dy) {
    if (grains >= 24 || reduced.matches) return;
    const el = document.createElement("i");
    el.className = "present-grain";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--grain-x", (dx * -.35 + (Math.random() - .5) * 22) + "px");
    el.style.setProperty("--grain-y", (dy * -.35 + (Math.random() - .5) * 18) + "px");
    el.style.setProperty("--grain-color", Math.random() > .35 ? "#e5ae58" : "#d6534d");
    body.appendChild(el);
    grains++;
    let removed = false;
    function remove() { if (removed) return; removed = true; el.remove(); grains--; }
    el.addEventListener("animationend", remove, { once: true });
    setTimeout(remove, 700);
  }
  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || !fine.matches) { hide(); return; }
    const target = event.target instanceof Element ? event.target : null;
    if (!target || target.closest("input, textarea, [contenteditable=true]")) { hide(); return; }
    const action = target.closest("a, button, summary, [role=button]");
    cursor.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
    cursor.classList.add("is-visible");
    body.classList.add("present-cursor-ready");
    cursor.classList.toggle("is-action", !!action);
    cursor.classList.toggle("is-edge", event.clientX > innerWidth - 160);
    if (action) {
      label.textContent = action.dataset.cursorLabel || (action.tagName === "SUMMARY"
        ? (action.parentElement.open ? "Recolher" : "Expandir")
        : action.tagName === "BUTTON" ? "Ação" : "Acessar");
    }
    const dx = event.clientX - lastX, dy = event.clientY - lastY;
    const now = performance.now();
    if (lastGrain && now - lastGrain > 45 && Math.hypot(dx, dy) > 8) {
      grain(event.clientX + 10, event.clientY + 20, dx, dy);
      lastGrain = now;
    } else if (!lastGrain) lastGrain = now;
    lastX = event.clientX; lastY = event.clientY;
    const record = target.closest(".record");
    if (record && !reduced.matches) {
      const rect = record.getBoundingClientRect();
      record.style.setProperty("--light-x", ((event.clientX - rect.left) / rect.width * 100) + "%");
      record.style.setProperty("--light-y", ((event.clientY - rect.top) / rect.height * 100) + "%");
    }
  }, { passive: true });
  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || reduced.matches) return;
    cursor.classList.remove("is-clicking");
    void cursor.offsetWidth;
    cursor.classList.add("is-clicking");
  }, { passive: true });
  cursor.addEventListener("animationend", () => cursor.classList.remove("is-clicking"));
  document.documentElement.addEventListener("pointerleave", hide);
  addEventListener("blur", hide);
  document.addEventListener("keydown", hide);
  fine.addEventListener("change", () => { if (!fine.matches) hide(); });
})();
