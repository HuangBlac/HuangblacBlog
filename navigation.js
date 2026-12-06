const siteMenu = document.querySelector(".site-menu");

if (siteMenu) {
  const trigger = siteMenu.querySelector("summary");

  document.addEventListener("click", (event) => {
    if (!siteMenu.contains(event.target)) siteMenu.open = false;
  });

  siteMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) siteMenu.open = false;
  });

  siteMenu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !siteMenu.open) return;
    siteMenu.open = false;
    trigger.focus();
  });
}

if (document.body.classList.contains("resume-page")) {
  const previousSections = new Set(["#featured", "#work", "#practice", "#buzz", "#creative", "#about"]);

  function forwardPreviousSection() {
    const { hash, search } = window.location;
    if (previousSections.has(hash)) {
      window.location.replace(`explore.html${search}${hash}`);
    }
  }

  forwardPreviousSection();
  window.addEventListener("hashchange", forwardPreviousSection);
}
