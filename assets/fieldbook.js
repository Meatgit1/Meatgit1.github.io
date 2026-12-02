// Both experiments are readable sections when scripting is unavailable.
const chooser = document.querySelector(".bench-switch");
const tabs = Array.from(chooser.querySelectorAll("a"));
const panels = tabs.map((tab) => document.querySelector(tab.hash).closest(".experiment"));
chooser.setAttribute("role", "tablist");
for (const [index, tab] of tabs.entries()) {
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panels[index].id);
  panels[index].setAttribute("role", "tabpanel");
  panels[index].setAttribute("aria-labelledby", tab.id);
}

function showExperiment(index) {
  for (const [i, tab] of tabs.entries()) {
    const selected = i === index;
    tab.tabIndex = selected ? 0 : -1;
    tab.setAttribute("aria-selected", String(selected));
    panels[i].hidden = !selected;
  }
}

function chooseExperiment(index) {
  showExperiment(index);
  if (location.hash !== tabs[index].hash) history.pushState(null, "", tabs[index].hash);
  tabs[index].focus({ preventScroll: true });
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    chooseExperiment(index);
  });
  tab.addEventListener("keydown", (event) => {
    let next;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      case " ": next = index; break;
      default: return;
    }
    event.preventDefault();
    chooseExperiment(next);
  });
}

function revealDestination(target) {
  if (!target) return false;
  const panel = target.closest(".experiment");
  if (panel?.hidden) {
    showExperiment(panels.indexOf(panel));
    return true;
  }
  if (target.closest(".project-card")?.hidden) {
    document.querySelector('[data-filter="all"]').click();
    return true;
  }
  return false;
}

function restoreDestination() {
  if (!location.hash || location.hash === "#workbench") showExperiment(0);
  const target = document.getElementById(location.hash.slice(1));
  if (revealDestination(target)) target.scrollIntoView();
}

showExperiment(0);
restoreDestination();
window.addEventListener("hashchange", restoreDestination);
// A second click on the current fragment does not emit hashchange.
document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor) revealDestination(document.getElementById(anchor.hash.slice(1)));
});

// A finite line-drawing motion guides the eye to each new section.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
  for (const heading of document.querySelectorAll("section > .section-heading, .bench-section .section-heading, .practice article")) observer.observe(heading);
}
