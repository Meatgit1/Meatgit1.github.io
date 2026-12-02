// One second of synthetic acceleration sampled uniformly at 128 Hz.
export const SAMPLE_RATE = 128;
export const BASE_FREQUENCY = 3;
export const MAX_SECOND_FREQUENCY = 12;

export function vibrationObservation(frequency, amplitude) {
  if (!Number.isInteger(frequency) || frequency <= BASE_FREQUENCY || frequency > MAX_SECOND_FREQUENCY) {
    throw new RangeError("The second frequency must be a whole number from 4 to 12 Hz.");
  }
  if (!Number.isFinite(amplitude) || amplitude < 0 || amplitude > 1) {
    throw new RangeError("The second amplitude must be between 0 and 1 m/s².");
  }

  const samples = Array.from({ length: SAMPLE_RATE }, (_, index) => {
    const phase = 2 * Math.PI * index / SAMPLE_RATE;
    return Math.sin(BASE_FREQUENCY * phase) + amplitude * Math.sin(frequency * phase);
  });

  // Single-sided DFT amplitudes across the displayed frequency band. An
  // integer number of cycles fits in the one-second rectangular window.
  const spectrum = Array.from({ length: MAX_SECOND_FREQUENCY + 1 }, (_, bin) => {
    let real = 0;
    let imaginary = 0;
    for (let index = 0; index < samples.length; index++) {
      const phase = 2 * Math.PI * bin * index / samples.length;
      real += samples[index] * Math.cos(phase);
      imaginary -= samples[index] * Math.sin(phase);
    }
    const scale = (bin === 0 ? 1 : 2) / samples.length;
    return Math.hypot(real, imaginary) * scale;
  });

  return { samples, spectrum };
}
