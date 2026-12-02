// back to top button
const backToTopButton = document.getElementById("btn-back-to-top");

function toggleButtonVisibility() {
  backToTopButton.style.display = (window.scrollY > 20) ? "block" : "none";
}

if (backToTopButton) {
  window.addEventListener("scroll", toggleButtonVisibility);

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  toggleButtonVisibility();
}

// open tagged links in a background tab, keeping focus on the current tab
document.querySelectorAll('.post-content a.bg-tab[target="_blank"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.open(link.href, "_blank");
    window.focus();
  });
});

document.querySelectorAll("[data-video-embed]").forEach((video) => {
  const playButton = video.querySelector("button");
  const playerTemplate = video.querySelector("template");

  playButton.hidden = false;
  playButton.addEventListener("click", () => {
    const player = playerTemplate.content.firstElementChild.cloneNode(true);
    playButton.replaceWith(player);
    player.focus();
  }, { once: true });
});
