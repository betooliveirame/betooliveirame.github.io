(() => {
  const article = document.querySelector(".editorial-article > .post-content");
  if (!article || typeof window.gtag !== "function") return;

  // Measure the article body, not comments, footer or the whole page.
  const words = article.textContent.trim().split(/\s+/).filter(Boolean).length;
  const expectedSeconds = Math.max(10, words / 220 * 60);
  const milestones = new Set();
  const headings = Array.from(article.querySelectorAll("h2[id]"));
  const sectionMs = new Map();
  const sectionReported = new Map();
  const coverage = [];
  let activeMs = 0;
  function recordCoverage(start, end) {
    coverage.push([start, end]);
    coverage.sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < coverage.length;) {
      if (coverage[i][0] <= coverage[i - 1][1]) {
        coverage[i - 1][1] = Math.max(coverage[i - 1][1], coverage[i][1]);
        coverage.splice(i, 1);
      } else i++;
    }
    return coverage.reduce((sum, range) => sum + range[1] - range[0], 0);
  }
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
      const elapsed = Math.min(now - lastTick, 1500);
      activeMs += elapsed;
      const line = Math.max(0, rect.top) + (Math.min(viewport, rect.bottom) - Math.max(0, rect.top)) / 2;
      let section = "intro";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) section = heading.id;
      }
      sectionMs.set(section, (sectionMs.get(section) || 0) + elapsed);
    }
    lastTick = now;
    if (!visible() || !intersects || rect.height <= 0) return;

    const start = Math.max(0, -rect.top / rect.height);
    const end = Math.min(1, (viewport - rect.top) / rect.height);
    const depth = 100 * recordCoverage(start, end);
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
    for (const [section, ms] of sectionMs) {
      const seconds = Math.floor(ms / 1000);
      const previous = sectionReported.get(section) || 0;
      if (seconds > previous) {
        send("article_section_time", { section_id: section, section_active_seconds: seconds - previous });
        sectionReported.set(section, seconds);
      }
    }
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
    const tocLink = event.target.closest?.('.article-toc a[href^="#"]');
    if (tocLink) {
      const id = decodeURIComponent(tocLink.hash.slice(1));
      const index = headings.findIndex(heading => heading.id === id);
      send("article_toc_click", { section_id: id, section_index: index + 1 });
      return;
    }
    const link = event.target.closest?.(".related-posts .editorial-card__title a");
    if (!link) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin === location.origin) {
      send("article_related_click", { destination_path: destination.pathname });
    }
  });
  update();
})();
