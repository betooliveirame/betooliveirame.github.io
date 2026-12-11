(() => {
  const content = document.querySelector(".editorial-article > .post-content");
  const start = document.getElementById("inicio-do-artigo");
  if (!content || !start) return;

  function createItem(heading, title = heading.textContent.trim()) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = title;
    item.append(link);
    return item;
  }

  function buildToc(headings) {
    const nav = document.createElement("nav");
    nav.className = "article-toc";
    nav.setAttribute("aria-label", "Sumário do artigo");
    const label = document.createElement("p");
    label.className = "article-toc__label";
    label.textContent = "Neste artigo";
    const list = document.createElement("ul");
    for (const heading of headings) {
      list.append(createItem(heading));
    }
    nav.append(label, list);
    return nav;
  }

  const toc = content.querySelector(".article-toc") ?? buildToc(content.querySelectorAll("h2[id]"));
  const sections = Array.from(toc.querySelectorAll('a[href^="#"]'), (link) => ({
    link,
    heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))
  })).filter(({ heading }) => heading && content.contains(heading));
  const startItem = createItem(start, "Início");
  toc.querySelector("ul").prepend(startItem);
  const startLink = startItem.firstElementChild;
  sections.unshift({ link: startLink, heading: start });

  const root = document.documentElement;
  // Leave the centered 816px article intact, plus a 40px gap, 230px rail and 24px outer margin.
  const wide = window.matchMedia("(min-width: 1404px)");
  const rail = document.querySelector(".article-toc-rail");
  const sticky = rail.firstElementChild;
  const progress = rail.querySelector("progress");
  const percentage = rail.querySelector("span");
  const panel = document.querySelector(".article-toc-panel");
  const trigger = document.querySelector(".article-toc-trigger");
  const label = toc.querySelector(".article-toc__label");
  trigger.parentElement.append(document.getElementById("btn-back-to-top"));
  panel.querySelector(".article-toc-panel__count").textContent =
    `${sections.length} ${sections.length === 1 ? "seção" : "seções"}`;

  let currentLink;
  let frame;
  function updateReading() {
    const sectionLine = parseFloat(getComputedStyle(sections[0].heading).scrollMarginTop) + 1;
    let nextLink = startLink;
    for (const { heading, link } of sections) {
      if (heading.getBoundingClientRect().top <= sectionLine) nextLink = link;
    }

    if (nextLink !== currentLink) {
      currentLink?.removeAttribute("aria-current");
      nextLink?.setAttribute("aria-current", "location");
      currentLink = nextLink;
    }

    if (wide.matches) {
      const { top, bottom, height } = content.getBoundingClientRect();
      const viewportHeight = root.clientHeight;
      const distance = height - viewportHeight;
      const value = bottom <= viewportHeight ? 100 : Math.floor(
        100 * Math.max(0, -top) / Math.max(1, distance)
      );
      if (progress.value !== value) {
        progress.value = value;
        percentage.textContent = `${value}%`;
      }
    }
  }

  function scheduleUpdate() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      updateReading();
    });
  }

  function placeToc() {
    const focusedLink = toc.contains(document.activeElement) ? document.activeElement : null;
    if (panel.open) panel.close();
    root.classList.toggle("article-toc-compact", !wide.matches);
    rail.hidden = !wide.matches;
    trigger.hidden = wide.matches;
    label.hidden = !wide.matches;

    if (wide.matches) {
      sticky.prepend(toc);
      focusedLink?.focus({ preventScroll: true });
    } else {
      panel.append(toc);
      if (focusedLink) trigger.focus({ preventScroll: true });
    }
    scheduleUpdate();
  }

  trigger.addEventListener("click", () => {
    trigger.focus({ preventScroll: true });
    panel.showModal();
    trigger.setAttribute("aria-expanded", "true");
    currentLink?.scrollIntoView({ block: "nearest", behavior: "instant" });
  });
  panel.addEventListener("close", () => {
    trigger.setAttribute("aria-expanded", "false");
  });

  sections.forEach(({ heading, link }) => {
    heading.classList.add("article-toc-target");
    heading.tabIndex = -1;
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      // Close the modal before the browser follows the fragment and focuses its heading.
      if (panel.open) panel.close();
      scheduleUpdate();
    });
  });

  placeToc();
  wide.addEventListener("change", placeToc);
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(content);
})();
