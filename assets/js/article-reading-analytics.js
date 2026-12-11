(() => {
  const article = document.querySelector(".editorial-article > .post-content");
  if (!article || typeof window.gtag !== "function") return;

  // Measure the article body, not comments, footer or the whole page.
  const words = article.textContent.trim().split(/\s+/).filter(Boolean).length;
  const expectedSeconds = Math.max(10, words / 220 * 60);
  const milestones = new Set();
  let activeMs = 0;
  let lastTick = performance.now();
  let lastActivity = lastTick;
  let completed = false;
  let frame = 0;

  function send(name, params = {}) {
    window.gtag("event", name, { article_word_count: words, ...params });
  }

  function visible() {
    return document.visibilityState === "visible" && document.hasFocus();
  }

  function update() {
    const now = performance.now();
    const rect = article.getBoundingClientRect();
    const viewport = document.documentElement.clientHeight;
    const intersects = rect.bottom > 0 && rect.top < viewport;
    if (visible() && intersects && now - lastActivity <= 60000) {
      activeMs += Math.min(now - lastTick, 1500);
    }
    lastTick = now;
    if (!visible() || !intersects || rect.height <= 0) return;

    const depth = Math.min(100, Math.max(0, 100 * (viewport - rect.top) / rect.height));
    for (const percent of [25, 50, 75, 90]) {
      if (depth >= percent && !milestones.has(percent)) {
        milestones.add(percent);
        send("article_scroll_depth", { scroll_percent: percent });
      }
    }
    if (!completed && milestones.has(90) && activeMs >= expectedSeconds * 500) {
      completed = true;
      send("article_read_complete", { active_read_seconds: Math.floor(activeMs / 1000) });
    }
  }

  function activity() {
    lastActivity = performance.now();
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); });
  }

  let reportedSeconds = 0;
  function report() {
    const seconds = Math.floor(activeMs / 1000);
    if (seconds > reportedSeconds) {
      send("article_read_time", { active_read_seconds: seconds - reportedSeconds });
      reportedSeconds = seconds;
    }
  }

  for (const event of ["scroll", "pointerdown", "keydown", "touchstart"]) {
    window.addEventListener(event, activity, { passive: true });
  }
  window.addEventListener("focus", () => { lastTick = performance.now(); activity(); });
  window.addEventListener("blur", () => { report(); lastTick = performance.now(); });
  document.addEventListener("visibilitychange", () => {
    report();
    lastTick = performance.now();
    if (visible()) activity();
  });
  window.addEventListener("pagehide", report);
  window.setInterval(update, 1000);
  window.setInterval(report, 15000);

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.(".related-posts .editorial-card__title a");
    if (!link) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin === location.origin) {
      send("article_related_click", { destination_path: destination.pathname });
    }
  });
  update();
})();
