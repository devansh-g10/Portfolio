import { createSeededRandom } from "@/lib/math/seededRandom";

export interface MonogramParticleBuffers {
  scatterPositions: Float32Array;
  targetPositions: Float32Array;
  scales: Float32Array;
  delays: Float32Array;
  seeds: Float32Array;
}

interface LineSegment2D {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  weight: number;
}

/**
 * Generates mathematically crisp parametric coordinates for the architectural "DM"
 * monogram and enclosing meridian ring, paired with swirled 3D cosmic scatter
 * start positions for GPU-driven particle convergence.
 */
export function buildMonogramParticleBuffers(
  count: number
): MonogramParticleBuffers {
  const rand = createSeededRandom(202602);
  const scatterPositions = new Float32Array(count * 3);
  const targetPositions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const delays = new Float32Array(count);
  const seeds = new Float32Array(count);

  const halfH = 0.62;
  const centerShiftX = -0.045;

  // Architectural double-stroke segments for "D" and "M"
  const segments: LineSegment2D[] = [
    // "D" vertical spine (outer & inner rail)
    { x1: -1.36, y1: -halfH, x2: -1.36, y2: halfH, weight: 1.5 },
    { x1: -1.24, y1: -halfH + 0.08, x2: -1.24, y2: halfH - 0.08, weight: 1.0 },
    // "D" top & bottom bridges
    { x1: -1.36, y1: halfH, x2: -0.82, y2: halfH, weight: 0.7 },
    { x1: -1.36, y1: -halfH, x2: -0.82, y2: -halfH, weight: 0.7 },
    { x1: -1.24, y1: halfH - 0.08, x2: -0.82, y2: halfH - 0.08, weight: 0.5 },
    { x1: -1.24, y1: -halfH + 0.08, x2: -0.82, y2: -halfH + 0.08, weight: 0.5 },

    // "M" left vertical pillar
    { x1: 0.14, y1: -halfH, x2: 0.14, y2: halfH, weight: 1.4 },
    { x1: 0.24, y1: -halfH, x2: 0.24, y2: halfH - 0.12, weight: 0.9 },
    // "M" left diagonal
    { x1: 0.14, y1: halfH, x2: 0.79, y2: -0.22, weight: 1.2 },
    { x1: 0.24, y1: halfH - 0.12, x2: 0.79, y2: -0.34, weight: 0.8 },
    // "M" right diagonal
    { x1: 0.79, y1: -0.22, x2: 1.44, y2: halfH, weight: 1.2 },
    { x1: 0.79, y1: -0.34, x2: 1.34, y2: halfH - 0.12, weight: 0.8 },
    // "M" right vertical pillar
    { x1: 1.44, y1: -halfH, x2: 1.44, y2: halfH, weight: 1.4 },
    { x1: 1.34, y1: -halfH, x2: 1.34, y2: halfH - 0.12, weight: 0.9 },
  ];

  const totalSegmentWeight = segments.reduce((sum, seg) => sum + seg.weight, 0);

  // Reserve fractions: ~64% straight segments, ~20% D semicircular arc, ~16% outer orbital ring
  const arcCutoff = 0.2;
  const ringCutoff = 0.36;

  for (let i = 0; i < count; i += 1) {
    const i3 = i * 3;
    const bucket = rand();

    let tx = 0;
    let ty = 0;
    let tz = 0;

    if (bucket < arcCutoff) {
      // Semicircular "D" arc (outer & inner thickness band)
      const angle = (rand() - 0.5) * Math.PI;
      const radius = rand() < 0.62 ? halfH : halfH - 0.08;
      tx = -0.82 + Math.cos(angle) * radius;
      ty = Math.sin(angle) * radius;
      tz = (rand() - 0.5) * 0.04;
    } else if (bucket < ringCutoff) {
      // Subtle circular framing meridian enclosing DM
      const theta = rand() * Math.PI * 2;
      const ringRadius = 2.02 + (rand() - 0.5) * 0.03;
      tx = Math.cos(theta) * ringRadius;
      ty = Math.sin(theta) * ringRadius;
      tz = (rand() - 0.5) * 0.06 - 0.08;
      // Undo centerShiftX for the ring so it stays centered at origin
      tx -= centerShiftX;
    } else {
      // Weighted pick among parametric "D" & "M" segments
      let pick = rand() * totalSegmentWeight;
      let chosen = segments[0];
      for (let s = 0; s < segments.length; s += 1) {
        pick -= segments[s].weight;
        if (pick <= 0) {
          chosen = segments[s];
          break;
        }
      }
      const u = rand();
      tx = chosen.x1 + (chosen.x2 - chosen.x1) * u + (rand() - 0.5) * 0.022;
      ty = chosen.y1 + (chosen.y2 - chosen.y1) * u + (rand() - 0.5) * 0.022;
      tz = (rand() - 0.5) * 0.04;
    }

    targetPositions[i3] = tx + centerShiftX;
    targetPositions[i3 + 1] = ty;
    targetPositions[i3 + 2] = tz;

    // Swirled 3D cosmic scatter positions around the monogram plane
    const swirlAngle = rand() * Math.PI * 2;
    const radial = 2.8 + Math.pow(rand(), 0.72) * 8.5;
    scatterPositions[i3] = Math.cos(swirlAngle) * radial;
    scatterPositions[i3 + 1] = Math.sin(swirlAngle) * radial * 0.72;
    scatterPositions[i3 + 2] = (rand() - 0.4) * 11.0;

    scales[i] = 0.65 + Math.pow(rand(), 2.4) * 1.55;
    delays[i] = rand() * 0.32;
    seeds[i] = rand();
  }

  return {
    scatterPositions,
    targetPositions,
    scales,
    delays,
    seeds,
  };
}
