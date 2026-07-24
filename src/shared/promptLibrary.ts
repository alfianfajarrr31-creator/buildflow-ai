/**
 * Shared Prompt Library and Prompt Builder (2026 Edition)
 * Consolidates advanced semantic blocks to assemble high-fidelity prompts.
 * Enforces a strict 14-block sequential architecture for commercial-grade outputs.
 */

import { STYLES } from './style';
import { CAMERAS } from './camera';
import { LIGHTING } from './lighting';
import { QUALITY_LOCK } from './quality';
import { NEGATIVE_PROMPTS } from './negativePrompt';
import { ENVIRONMENTS } from './environment';
import { MOTIONS } from './motion';

export { STYLES, CAMERAS, LIGHTING, QUALITY_LOCK, NEGATIVE_PROMPTS, ENVIRONMENTS, MOTIONS };

// Prompt Builder Input Interface mapping the strict 14-block semantic system
export interface PromptComponents {
  identityLock: string;     // 1. Stylistic/aesthetic authority
  subjectLock: string;      // 2. Primary focal subject
  environmentLock: string;  // 3. Static surrounding context
  scaleLock: string;        // 4. Mathematical & physical scale
  materialLock: string;     // 5. Raw textures & material physical properties
  action: string;           // 6. Primary active event/human labor
  interaction: string;      // 7. Dynamic collaboration & tool contact
  camera: string;           // 8. Lens, f-stop, and lock-off constraints
  motion: string;           // 9. Fluid motion vectors & secondary dynamics
  lighting: string;         // 10. Kelvin temperature, directional ray-tracing
  atmosphere: string;       // 11. Air properties, mist, suspended particles
  physics: string;          // 12. Gravity, friction, mass weight distribution
  qualityLock: string;      // 13. High-fidelity rendering & resolution metrics
  negativePrompt: string;   // 14. Exclusions & AI slop rejection
}

/**
 * Prompt Builder
 * Assembles a highly structured, non-redundant, and production-ready prompt.
 */
export function buildCinematicPrompt(c: PromptComponents): string {
  const blocks = [
    `[IDENTITY LOCK: ${c.identityLock}]`,
    `[SUBJECT LOCK: ${c.subjectLock}]`,
    `[ENVIRONMENT LOCK: ${c.environmentLock}]`,
    `[SCALE LOCK: ${c.scaleLock}]`,
    `[MATERIAL LOCK: ${c.materialLock}]`,
    `[ACTION: ${c.action}]`,
    `[INTERACTION: ${c.interaction}]`,
    `[CAMERA: ${c.camera}]`,
    `[MOTION: ${c.motion}]`,
    `[LIGHTING: ${c.lighting}]`,
    `[ATMOSPHERE: ${c.atmosphere}]`,
    `[PHYSICS: ${c.physics}]`,
    `[QUALITY LOCK: ${c.qualityLock}]`,
    `[NEGATIVE EXCLUDE: ${c.negativePrompt}]`
  ];
  return blocks.join(' ').replace(/\s+/g, ' ').trim();
}
