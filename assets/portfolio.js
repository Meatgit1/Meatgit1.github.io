"use strict";

document.documentElement.classList.replace("no-js", "js");

const cases = {
  calibration: {
    eyebrow: "Working-student engineering · Megger",
    title: "Programming a calibration procedure",
    summary: "A technician needs a repeatable way to compare an instrument with a reference. I translate the instrument specification into test points and checks in Fluke MET/CAL.",
    facts: [["Role", "Calibration laboratory working student"], ["Work", "Procedure programming and testing"], ["Platform", "Fluke MET/CAL"]],
    sections: [
      ["From specification to check", "Different test points can have different tolerance rules. I review which specification applies and check the procedure against it. That gives the person running or reviewing the test a way to trace a decision back to its source."],
      ["From result to certificate", "I also review how the MET/TEAM reporting workflow carries measurement results and the procedure revision into a calibration certificate. If the certificate drops that context, a later reviewer has a harder time reconstructing the check."]
    ],
    takeaway: "A useful automation saves the technician repeated work and still lets them explain a result.",
    tags: ["MET/CAL", "Measurement automation", "Specification review", "Calibration reporting"]
  },
  sail: {
    eyebrow: "Master’s research · Ongoing",
    title: "Solar-sail rendezvous",
    summary: "Crossing a planet’s orbit is only part of a rendezvous. The spacecraft must arrive alongside the planet with the right velocity.",
    facts: [["Focus", "Interplanetary rendezvous"], ["Context", "M.Sc. research · FH Aachen"], ["Status", "Research in progress"]],
    sections: [
      ["Finding a starting flight", "In my master’s research, InTrance uses an evolutionary search to find candidate steering histories. I connected its C++ simulation to a Python optimiser that adjusts the sail angles to explore shorter feasible flights."],
      ["Checking the arrival", "I replay the refined steering schedule from the original departure state. At arrival I compare the spacecraft’s position and velocity with the planet’s. I also propagate the same schedule independently to check whether the two calculations agree."]
    ],
    takeaway: "Two simulations can agree closely and still show a spacecraft missing its target.",
    tags: ["C++", "Python", "CasADi", "Ipopt", "Multiple shooting", "Numerical integration", "Orbital dynamics"]
  },
  command: {
    eyebrow: "Bachelor’s thesis · Completed",
    title: "A command the operator can check",
    summary: "For my bachelor’s thesis at FH Aachen with German Orbital Systems, I built an operator interface for checking commands to a CubeSat propulsion system.",
    facts: [["Focus", "Command and telemetry verification"], ["Context", "Bachelor’s thesis · FH Aachen / GOS"], ["Interface", "Python / PySide6"]],
    sections: [
      ["One choice narrows the next", "The interface uses each selection to offer the fields that apply to that command. When a command needs another argument, the operator can see that before generating the packet."],
      ["Making a command inspectable", "I put the command summary, calculated checksum and expected response length together so someone preparing a test could check what they intended to send and what to look for in the reply. I also worked on the command and telemetry definitions used by Yamcs."]
    ],
    takeaway: "An operator needs to recognise both the command they built and the response they expect.",
    tags: ["Python", "PySide6 / Qt", "Yamcs", "XTCE / XML", "TM/TC", "HIL test preparation"]
  },
  ledger: {
    eyebrow: "Independent software · Mac & Android",
    title: "Heera Hisab · Diamond Ledger",
    summary: "I built Heera Hisab, a Gujarati-first offline Mac and Android ledger, around the order in which someone records work on paper.",
    facts: [["Focus", "Accessible local software"], ["Platforms", "Mac and Android"], ["Data model", "Offline persistence"]],
    sections: [
      ["Keeping batches separate", "Two batches can belong to the same person on the same day. I gave each batch its own entry so a second save preserves the first. An interrupted entry can be reopened as a draft."],
      ["Designing for a thumb", "A number grid doubles as a surface people scroll. I separated taps from swipes so moving through the grid leaves the count alone. Both platforms have been packaged. The latest touch changes still need a check on the physical phone."]
    ],
    takeaway: "The unit that mattered in the ledger was a batch of work. The date alone couldn’t identify it.",
    tags: ["Python", "HTML / CSS / JavaScript", "Android / Java", "WebView", "SQLite", "Gujarati-first UX"]
  },
  gst: {
    eyebrow: "Independent software · Desktop prototype",
    title: "GST Local Pro",
    summary: "I developed GST Local Pro for an accountant who needed to trace a reported figure back to the spreadsheet entries behind it.",
    facts: [["Focus", "Traceable data processing"], ["Platform", "Electron desktop application"], ["Status", "Packaged prototype"]],
    sections: [
      ["From an issue to its source", "The offline desktop tool keeps the imported rows intact. When it flags an issue, the reviewer can follow it to the affected field and record a correction alongside the source."],
      ["When an edit changes the answer", "Changing an input invalidates the previous export check. Reopening an encrypted draft also prompts a fresh review. A packaged desktop prototype supports this workflow. Native Windows acceptance and live filing are outside the validation completed so far."]
    ],
    takeaway: "A checked export belongs to a particular set of inputs. Change those inputs and the check must run again.",
    tags: ["Electron", "Node.js", "JavaScript", "Spreadsheet processing", "Fixed-point arithmetic", "Data provenance"]
  },
  io: {
    eyebrow: "Engineering notebook / Team course project",
    title: "When can an Io lander send data?",
    summary: "A coauthored communications and data-handling study within a conceptual Io lander mission-design project.",
    facts: [["Role", "Coauthor of subsystem study"], ["Context", "Team academic mission concept"], ["Focus", "Communication and data handling"]],
    sections: [
      ["The design question", "A lander can generate useful science data only if the mission can store it and move it through the communication chain. Antenna coverage, relay geometry, radio-link margins, contact timing, and buffering all influence that chain."],
      ["My contribution", "I coauthored the communications and data-handling study within the larger team project. The work connected antenna placement and coverage, link-budget reasoning, relay visibility, and data-return analysis, supported by Python calculations and visualisation."],
      ["What the checks taught me", "The review separated line of sight, antenna field of view, radio-link screening, and usable communication time. A geometric opportunity alone does not establish a complete communication window; pointing, link conditions, and data flow need consistent treatment."],
      ["Scope", "This is a conceptual academic design study. End-to-end operational qualification and coupled communication-buffer behaviour remain open validation questions. This overview shares the engineering reasoning without the original configuration tables or numerical results."]
    ],
    takeaway: "Visibility, a viable radio link, and useful data delivery are separate questions that need to agree.",
    tags: ["Communication links", "Antenna coverage", "Link budgets", "Data handling", "Python", "Mission concepts"]
  },
  lifeSupport: {
    eyebrow: "Engineering notebook / Coauthored course review",
    title: "Closing a habitat’s life-support loop",
    summary: "A coauthored narrative engineering review of closed-loop life support for permanent lunar and Martian surface habitats.",
    facts: [["Role", "Coauthor"], ["Context", "Planets & Life coursework"], ["Method", "Literature-based systems review"]],
    sections: [
      ["The systems question", "Recovering air, water, and other resources changes the rest of a habitat. Higher loop closure also affects power demand, thermal control, maintenance, consumables, and the time the crew spends keeping the system running."],
      ["Our review", "We compared physico-chemical, biological, and hybrid life-support architectures using published work. The review considered how these approaches fit lunar and Martian surface habitats and how staged deployment changes the design choices."],
      ["My contribution", "I coauthored the course report and its engineering discussion. The project helped me connect subsystem choices to wider habitat constraints and explain trade-offs across disciplines."],
      ["Scope", "The outcome is a narrative engineering review of published concepts. The work supports comparison and systems reasoning; it does not provide a newly sized habitat, an experimental demonstration, or validated performance claims."]
    ],
    takeaway: "The useful design question is how resource recovery fits the whole habitat, including its crew and maintenance needs.",
    tags: ["Life support", "Habitat systems", "Loop closure", "Systems trade-offs", "Literature review"]
  },
  entry: {
    eyebrow: "Engineering notebook / Individual coursework",
    title: "What slows a capsule during entry?",
    summary: "Individual Python notebook studies connecting analytical entry dynamics with explicit physical assumptions.",
    facts: [["Role", "Individual notebook solutions"], ["Context", "Atmospheric-entry coursework"], ["Method", "Analytical models and plots"]],
    sections: [
      ["The physical question", "A capsule entering an atmosphere trades speed for aerodynamic forces and heating. Ballistic coefficient, entry angle, and atmospheric density influence where deceleration occurs and how the motion develops."],
      ["What I worked through", "I used Python notebooks for prescribed course problems involving return energy, drag, ballistic coefficient, peak deceleration, dynamic pressure, and velocity–altitude relationships. The notebooks connect calculations with plots so changes in assumptions can be interpreted physically."],
      ["Model judgement", "The study also examined limitations of simplified ideal-gas and drag-dominated treatments. Their predictions need to be interpreted within the speed ranges and physical effects represented by the model, particularly as omitted gravity or gas-physics effects become important."],
      ["Scope", "These are analytical coursework studies. The portfolio describes the methods and lessons without reproducing assignment questions, original result plots, or claiming a validated entry simulator."]
    ],
    takeaway: "An interpretable curve needs both an equation and a clear account of the physics that equation leaves out.",
    tags: ["Python", "Jupyter notebooks", "Atmospheric entry", "Ballistic coefficient", "Analytical modelling"]
  },
  structures: {
    eyebrow: "Engineering notebook / Individual coursework",
    title: "Where is the peak stress?",
    summary: "In individual finite-element coursework, I used CATIA to investigate how a structure carries load and how the choice of result view shapes the answer.",
    facts: [["Context", "Prescribed structural-analysis exercises"], ["Tool", "CATIA"], ["Method", "Finite-element analysis"]],
    sections: [
      ["Choosing where to look", "I compared stress sampled along a selected path with the peak across the whole modelled part. A path can miss a peak that lies a short distance to one side."],
      ["Following the load", "In a truss exercise, I used the sign of each member’s axial force to distinguish tension from compression. In another model, I examined the forces and moments at the supports to see how they resisted the applied load."]
    ],
    takeaway: "Before quoting a maximum, I ask which part of the model the plot actually covers.",
    tags: ["CATIA", "Finite-element analysis", "Stress fields", "Support reactions"]
  },
  gestures: {
    eyebrow: "Engineering notebook / Personal software adaptation",
    title: "MiddleClick for the Magic Mouse",
    summary: "A personal Swift/AppKit fork of MiddleClick, adapting Magic Mouse touch gestures and their input lifecycle.",
    facts: [["Basis", "MiddleClick · GPL-3.0"], ["Contribution", "Personal gesture and control changes"], ["Status", "Working fork; device checks ongoing"]],
    sections: [
      ["The interaction problem", "A touch gesture needs enough evidence of deliberate intent before it becomes an action. Ordinary pointer activity, incomplete gestures, and changes in the application lifecycle can make that decision less straightforward."],
      ["My adaptation", "Building on MiddleClick, I adapted tap and inward-pinch gestures for my Magic Mouse and added separate sensitivity controls, local diagnostics, and reconnect controls. The changes include cancelling pending actions when their context changes and rejecting stale input."],
      ["How I separate checks", "Recognizer and lifecycle checks support software verification. Core gestures have also been checked on my own mouse. The newest sensitivity range, other mouse models, and physical sleep/reconnect scenarios still need separate device acceptance."],
      ["Attribution and scope", "This is a personal adaptation of an existing GPL-3.0 project. Upstream authorship is retained, and the portfolio describes my changes. The private fork, application package, sensor traces, and device identifiers are not distributed here."]
    ],
    takeaway: "Input handling needs to know both what a gesture means and whether its context is still valid when the action fires.",
    tags: ["Swift", "AppKit", "Gesture recognition", "State machines", "Lifecycle handling"],
    links: [["Upstream MiddleClick · GPL-3.0", "https://github.com/artginzburg/MiddleClick"]]
  }
};

const projectCards = Array.from(document.querySelectorAll(".project-card"));
const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const filterStatus = document.querySelector("#filter-status");

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    let visibleCount = 0;
    for (const card of projectCards) {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
      if (!card.hidden) visibleCount += 1;
    }
    for (const candidate of filterButtons) {
      const active = candidate === button;
      candidate.classList.toggle("is-active", active);
      candidate.setAttribute("aria-pressed", String(active));
    }
    filterStatus.textContent = selected === "all"
      ? "Showing all 4 projects"
      : `Showing ${visibleCount} ${selected} projects`;
  });
}

// Content is authored locally. Build the dialog with text nodes so later edits
// cannot accidentally introduce HTML through project copy.
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const dialog = document.querySelector("#case-dialog");
const content = document.querySelector("#case-content");
let opener = null;

function openCase(key, trigger) {
  const project = cases[key];
  if (!project || dialog.open) return;
  opener = trigger;
  content.replaceChildren();
  content.append(element("p", project.eyebrow, "case-eyebrow"));
  const title = element("h2", project.title);
  title.id = "case-title";
  content.append(title, element("p", project.summary, "case-summary"));
  const facts = element("dl", "", "case-facts");
  for (const [label, value] of project.facts) {
    const group = element("div");
    group.append(element("dt", label), element("dd", value));
    facts.append(group);
  }
  content.append(facts);
  for (const [heading, text] of project.sections) {
    const section = element("section", "", "case-section");
    section.append(element("h3", heading), element("p", text));
    content.append(section);
  }
  const takeaway = element("div", "", "case-takeaway");
  takeaway.append(element("span", "The engineering thread"), element("p", project.takeaway));
  content.append(takeaway);
  if (project.links) {
    const links = element("ul", "", "case-links");
    for (const [label, href] of project.links) {
      const item = element("li");
      const link = element("a", label);
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.append(link);
      links.append(item);
    }
    content.append(links);
  }
  const tags = element("ul", "", "case-tags tags");
  tags.setAttribute("aria-label", "Technologies and methods");
  for (const tag of project.tags) tags.append(element("li", tag));
  content.append(tags);
  dialog.showModal();
  document.body.classList.add("modal-open");
  dialog.scrollTop = 0;
  document.querySelector(".dialog-close").focus();
}

for (const trigger of document.querySelectorAll("[data-case]")) {
  trigger.addEventListener("click", () => openCase(trigger.dataset.case, trigger));
}

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (opener && opener.isConnected) opener.focus();
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
function closeMenu() {
  nav.dataset.open = "false";
  menuButton.setAttribute("aria-expanded", "false");
}
menuButton.addEventListener("click", () => {
  const opening = nav.dataset.open !== "true";
  nav.dataset.open = String(opening);
  menuButton.setAttribute("aria-expanded", String(opening));
});
for (const link of nav.querySelectorAll("a")) link.addEventListener("click", closeMenu);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.dataset.open === "true") {
    closeMenu();
    menuButton.focus();
  }
});
document.querySelector("#year").textContent = String(new Date().getFullYear());
