import assert from "node:assert/strict";
import test from "node:test";
import { BASE_FREQUENCY, MAX_SECOND_FREQUENCY, SAMPLE_RATE, vibrationObservation } from "../assets/signals-model.mjs";

test("every selectable mixture recovers the input amplitudes and rejects unrelated bins", () => {
  for (let frequency = 4; frequency <= MAX_SECOND_FREQUENCY; frequency++) {
    for (let step = 0; step <= 20; step++) {
      const amplitude = step / 20;
      const { samples, spectrum } = vibrationObservation(frequency, amplitude);
      assert.equal(samples.length, SAMPLE_RATE);
      assert.equal(spectrum.length, MAX_SECOND_FREQUENCY + 1);
      assert.ok(samples.every((sample) => Math.abs(sample) <= 2));
      spectrum.forEach((value, bin) => {
        let expected = 0;
        if (bin === BASE_FREQUENCY) expected = 1;
        if (bin === frequency) expected = amplitude;
        assert.ok(Math.abs(value - expected) < 1e-12);
      });
    }
  }
});

test("zeroing the second component leaves the same sampled trace at every frequency", () => {
  const baseline = vibrationObservation(4, 0).samples;
  assert.deepEqual(vibrationObservation(MAX_SECOND_FREQUENCY, 0).samples, baseline);
});
