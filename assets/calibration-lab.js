// A fixed synthetic series makes the effects independently reproducible.
const reference = 50;
const deviations = [-1, 1, -2, 2, 0];
const lab = document.querySelector("#calibration-lab");

if (lab) {
  const settings = lab.querySelector(".cal-settings");
  const points = lab.querySelectorAll(".cal-points circle");
  const meanMarker = lab.querySelector(".cal-mean");
  const description = lab.querySelector(".cal-reading");
  const values = lab.querySelector(".cal-values");

  // The horizontal axis spans 40 to 60 in 280 SVG units.
  const xPosition = (value) => 40 + (value - 40) * 14;

  function render() {
    const offset = Number(settings.querySelector('[name="cal-offset"]:checked').value);
    const spread = Number(settings.querySelector('[name="cal-spread"]:checked').value);
    const readings = deviations.map((delta) => reference + offset + spread * delta);
    const mean = readings.reduce((sum, value) => sum + value, 0) / readings.length;
    const offsetText = offset === 0
      ? "equal to the reference"
      : `${Math.abs(offset)} ${offset > 0 ? "above" : "below"} the reference`;

    points.forEach((point, index) => point.setAttribute("cx", xPosition(readings[index])));
    meanMarker.setAttribute("transform", `translate(${xPosition(mean)} 0)`);
    values.textContent = readings.join(", ");
    description.textContent = `Mean ${mean}, which is ${offsetText}. The five readings span ${Math.min(...readings)} to ${Math.max(...readings)}.`;
  }

  settings.addEventListener("change", render);
  render();
  settings.hidden = false;
}
