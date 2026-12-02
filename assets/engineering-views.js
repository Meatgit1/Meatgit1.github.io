// Radio inputs and CSS select each illustration, including without scripts.
// This control adds a finite, visitor-triggered trace across the ground diagram.
const plate = document.querySelector(".engineering-views");
if (plate) {
  const button = plate.querySelector(".eng-trace");
  const packet = plate.querySelector(".eng-packet");
  const route = plate.querySelector(".eng-route");
  const status = plate.querySelector(".eng-status");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const distance = route.getTotalLength();
  let animationFrame = 0;

  function resetTrace() {
    cancelAnimationFrame(animationFrame);
    route.setAttribute("opacity", "0");
    packet.setAttribute("opacity", "0");
    status.textContent = "";
    button.textContent = "Trace signal";
  }

  function draw(progress) {
    const point = route.getPointAtLength(progress * distance);
    route.setAttribute("stroke-dashoffset", String(1 - progress));
    packet.setAttribute("cx", point.x);
    packet.setAttribute("cy", point.y);
  }

  function finishTrace() {
    draw(1);
    button.textContent = "Trace again";
    status.textContent = "The signal travels from the spacecraft to the antenna, then to the ground receiver.";
  }

  function traceSignal() {
    resetTrace();
    route.setAttribute("opacity", ".9");
    packet.setAttribute("opacity", "1");
    if (reducedMotion.matches) {
      finishTrace();
      return;
    }
    const start = performance.now();
    function step(time) {
      const fraction = Math.min(1, Math.max(0, (time - start) / 1800));
      if (fraction === 1 || reducedMotion.matches) {
        finishTrace();
        return;
      }
      draw(fraction);
      animationFrame = requestAnimationFrame(step);
    }
    draw(0);
    animationFrame = requestAnimationFrame(step);
  }

  plate.querySelector(".engineering-selector").addEventListener("change", resetTrace);
  button.addEventListener("click", traceSignal);
  button.hidden = false;
}
