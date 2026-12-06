const previousSections = new Set(["#featured", "#work", "#practice", "#buzz", "#creative", "#about"]);

function forwardPreviousSection() {
  const { hash, search } = window.location;
  if (previousSections.has(hash)) {
    window.location.replace(`explore.html${search}${hash}`);
  }
}

forwardPreviousSection();
window.addEventListener("hashchange", forwardPreviousSection);
