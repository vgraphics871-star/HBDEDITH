// Small progressive enhancements; the site works without a build step.
document.addEventListener("DOMContentLoaded", () => {
  // Balloon entrance appears only on the welcome page.
  const entry = document.getElementById("entryScreen");
  const enter = document.getElementById("enterButton");
  if (entry && enter) {
    enter.addEventListener("click", () => {
      entry.classList.add("popping");
      window.setTimeout(() => entry.classList.add("is-gone"), 320);
    });
  }

  // Missing gallery images become styled placeholders instead of broken-image icons.
  document.querySelectorAll(".photo-card img").forEach((img) => {
    const markMissing = () => img.closest(".photo-card")?.classList.add("is-missing");
    img.addEventListener("error", markMissing, { once: true });
    if (img.complete && img.naturalWidth === 0) markMissing();
  });
});