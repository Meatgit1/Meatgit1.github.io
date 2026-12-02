import { BASE_FREQUENCY, MAX_SECOND_FREQUENCY, SAMPLE_RATE, vibrationObservation } from "./signals-model.mjs";

function mountSignalsLab(container) {
  const svgNS = "http://www.w3.org/2000/svg";
  const bounds = { left: 35, right: 309, top: 17, bottom: 112 };
  const { left, right, top, bottom } = bounds;

  function chart(label, unit, xUnit, xTicks, yTicks, drawing) {
    const xMax = xTicks.at(-1);
    const yMin = yTicks[0];
    const yMax = yTicks.at(-1);
    const x = (value) => left + (right - left) * value / xMax;
    const y = (value) => bottom - (bottom - top) * (value - yMin) / (yMax - yMin);
    const grid = yTicks.map((tick) => `
      <line class="sig-grid" x1="${left}" x2="${right}" y1="${y(tick)}" y2="${y(tick)}"></line>
      <text x="${left - 8}" y="${y(tick) + 4}" text-anchor="end">${tick}</text>
    `).join("");
    const ticks = xTicks.map((tick) => `
      <line class="sig-grid" x1="${x(tick)}" x2="${x(tick)}" y1="${top}" y2="${bottom}"></line>
      <text x="${x(tick)}" y="${bottom + 18}" text-anchor="middle">${tick}</text>
    `).join("");
    return `<figure class="sig-plot">
      <figcaption><span>${label}</span><span>${unit}</span></figcaption>
      <svg viewBox="0 0 326 140" aria-hidden="true" focusable="false">${grid}${ticks}${drawing}</svg>
      <div class="sig-axis">${xUnit}</div>
    </figure>`;
  }

  // A textual equivalent below the charts reports every plotted component.
  container.innerHTML = `
    <div class="sig-lab">
      <div class="sig-controls">
        <div class="sig-control">
          <label for="sig-frequency">Second frequency</label><span data-sig="frequency-text" aria-hidden="true"></span>
          <input type="range" id="sig-frequency" min="4" max="${MAX_SECOND_FREQUENCY}" step="1" value="8">
        </div>
        <div class="sig-control">
          <label for="sig-amplitude">Second amplitude</label><span data-sig="amplitude-text" aria-hidden="true"></span>
          <input type="range" id="sig-amplitude" min="0" max="1" step="0.05" value="0.50">
        </div>
      </div>
      <div class="sig-plots">
        ${chart("Acceleration", "m/s²", "Time (s)", [0, 0.5, 1], [-2, 0, 2],
          '<path class="sig-wave" data-sig="wave"></path>')}
        ${chart("Amplitude spectrum", "m/s²", "Frequency (Hz)", [0, 3, 6, 9, 12], [0, 0.5, 1],
          '<g data-sig="spectrum"></g>')}
      </div>
      <p class="sig-reading" data-sig="reading"></p>
      <details class="sig-details">
        <summary>How the plots are calculated</summary>
        <p>The first sine wave stays at 3 Hz with an amplitude of 1 m/s². The time plot shows the sum of both waves over one second, sampled 128 times. The spectrum shows the single-sided Fourier amplitudes through 12 Hz. Each wave completes a whole number of cycles in the sample, so each appears at one frequency.</p>
      </details>
    </div>`;

  const byRole = (name) => container.querySelector('[data-sig="' + name + '"]');
  const frequencyInput = container.querySelector("#sig-frequency");
  const amplitudeInput = container.querySelector("#sig-amplitude");
  const spectrum = byRole("spectrum");
  const stems = Array.from({ length: MAX_SECOND_FREQUENCY + 1 }, (_, bin) => {
    const stem = document.createElementNS(svgNS, "line");
    const x = left + bin / MAX_SECOND_FREQUENCY * (right - left);
    stem.setAttribute("class", bin === BASE_FREQUENCY ? "sig-stem sig-fixed" : "sig-stem");
    stem.setAttribute("x1", x);
    stem.setAttribute("x2", x);
    stem.setAttribute("y1", bottom);
    spectrum.append(stem);
    return stem;
  });

  function update() {
    const frequency = frequencyInput.valueAsNumber;
    const amplitude = amplitudeInput.valueAsNumber;
    const { samples, spectrum } = vibrationObservation(frequency, amplitude);
    const frequencyLabel = frequency + " Hz";
    const amplitudeLabel = amplitude.toFixed(2) + " m/s²";
    frequencyInput.setAttribute("aria-valuetext", frequencyLabel);
    amplitudeInput.setAttribute("aria-valuetext", amplitudeLabel);
    byRole("frequency-text").textContent = frequencyLabel;
    byRole("amplitude-text").textContent = amplitudeLabel;
    const points = samples.map((sample, index) => {
      const x = left + index / SAMPLE_RATE * (right - left);
      const y = (top + bottom) / 2 - sample / 4 * (bottom - top);
      return (index === 0 ? "M" : "L") + x.toFixed(2) + "," + y.toFixed(2);
    });
    byRole("wave").setAttribute("d", points.join(" "));
    stems.forEach((stem, bin) => {
      // Ignore only floating-point roundoff. A zero component draws no mark.
      const value = spectrum[bin] < 1e-12 ? 0 : spectrum[bin];
      stem.setAttribute("y2", bottom - value * (bottom - top));
    });
    byRole("reading").textContent = amplitude === 0
      ? "Only the 3 Hz wave remains. Its spectral amplitude is 1.00 m/s²."
      : "The 3 Hz peak stays at 1.00 m/s². The second peak is at " + frequencyLabel + " with an amplitude of " + amplitudeLabel + ".";
  }
  container.addEventListener("input", update);
  update();
}

const lab = document.getElementById("signals-lab");
if (lab) mountSignalsLab(lab);
