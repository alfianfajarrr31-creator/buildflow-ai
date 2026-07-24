/**
 * Shared Prompt Library and Prompt Builder
 * High-quality cinematic constants and reusable sections to prevent prompt duplication.
 * Specially optimized for top-tier generators: Google Veo, Kling AI, Runway Gen-3, Hailuo, and PixVerse.
 */

// 1. STYLE ARCHETYPES (Designed for maximum rendering fidelity and visual grit)
export const STYLES = {
  construction: {
    photoStyle: "Cinematic, documentary-style architectural photo, captured on Arri Alexa 65 with Zeiss Supreme Prime lenses, natural volumetric lighting, 70mm film aesthetic, ultra-realistic photojournalism.",
    materials: "highly textured weathered Douglas fir timber wood grain, coarse raw grey cured concrete, rust-resistant structural steel rebar, high-vis neon-orange and safety-yellow heavy canvas canvas fabric, fine sawdust particles suspended in the air, deep heavy mud tire treads, authentic industrial materials.",
    builders: "diverse and focused professional construction crew, carpenters, steel fixers, bricklayers wearing protective orange neon high-visibility vests, scuffed yellow hard hats, dust-covered safety goggles, loaded heavy-duty leather tool belts, actively executing heavy manual architectural labor."
  },
  tinyworld: {
    photoStyle: "Stunning professional tilt-shift macro diorama photography, shot on Hasselblad H6D-100c with a 120mm macro lens, miniature scale model craftsmanship, razor-thin field of focus, high-contrast studio model spotlight lighting.",
    materials: "painstakingly cut balsa wood strips, tiny wooden toothpicks, micro-baked clay roof tiles, static green flocking powder mimicking grass, tiny wet drops of shiny model glue at structural joints, hand-painted acrylic textures on plastic elements.",
    builders: "miniature 1:87 scale model figurine workers, microscopic plastic characters with hand-painted neon orange shirts, tiny toy layout actors in dynamic pose setups."
  },
  gianthelping: {
    photoStyle: "Futuristic sci-fi architectural conceptual photography, high-tech industrial automation design documentary, clean industrial aesthetic with sharp cold ambient tones and stark hot orange neon laser accents, shot on RED V-Raptor 8K.",
    materials: "woven carbon-fiber composite plates, brushed dark titanium alloy structural framing, glowing blue-white plasma welding pools, heavy industrial high-tensile smart fiber cables, clean reflective polymeric panels, modular metallic components.",
    builders: "autonomous multi-jointed hydraulic spider-mechs, heavy hovering quadcopter delivery drones with rotating polymer rotor blades and sweeping neon-orange guidance laser arrays, robotic gantry assembly machines."
  }
};

// 2. CAMERA CONSTANTS (Strictly static and locked-off tripod style to lock perspective across frames)
export const CAMERAS = {
  lockedTripod: "Strictly static locked camera tripod perspective, 24mm wide-angle cinema lens, absolute 3D position lock, stable horizon line, zero panning, zero tilting, zero camera drift, zero zooming.",
  tiltShiftMacro: "Extreme close-up macro tilt-shift photography, locked 90mm macro probe lens, high-angle miniature model studio plate, deep background bokeh, zero camera shake, static field frame lock."
};

// 3. LIGHTING CONSTANTS (Atmospheric light physics to prevent floating elements)
export const LIGHTING = {
  sunrise: "Golden hour sunrise, warm sun rays casting long volumetric shadows at a 15-degree angle, crisp morning dew mist, orange and soft purple sky gradients reflecting on surfaces.",
  daylight: "Natural crisp midday daylight, slightly diffused overhead sun, realistic soft shadows, accurate sky color temperature, highly realistic architectural lighting.",
  overcast: "Moody cinematic overcast weather, highly diffused volumetric silver sky, damp heavy air, soft realistic contact shadows, wet mud and metal specular reflections.",
  afternoon: "Late afternoon warm amber sun, rich warm volumetric dust particles, soft natural lens flare, sharp high-contrast architectural silhouettes, long deep shadows."
};

// 4. QUALITY DEFINITIONS (Maximizing texture resolution and material response in physics engines)
export const QUALITY_LOCK = "masterfully composed, realistic physics simulation, perfect weight distribution, 8k resolution, razor-sharp textures, micro-level structural details, photorealistic specular maps, cinematic spatial depth.";

// 5. NEGATIVE COMPLIANCE & EXCLUSIONS
export const NEGATIVE_PROMPTS = {
  image: "unrealistic, cartoon, 3d render, illustration, painting, low quality, duplicate, floating elements, floating boards, unnatural assembly, flying planks, floating concrete, magic, fantasy.",
  video: "camera zoom, camera pan, camera rotation, camera tilt, camera slide, dolly zoom, camera shake, blurry movement, crossfade transition, ghosting effect, double exposure, transparent overlay, blended frame artifacts, magic morphing, self-assembling objects, sudden spawning."
};

// 6. PROMPT BUILDER INTERFACE
export interface PromptComponents {
  style: string;
  camera: string;
  lighting: string;
  builders: string;
  environment: string;
  action: string;
  materials: string;
  quality: string;
}

/**
 * Core Builder: Compiles a highly cinematic and consistent prompt from modular components
 */
export function buildCinematicPrompt(c: PromptComponents): string {
  return `${c.style} ${c.camera} Set in ${c.environment} under ${c.lighting}. Active participants: ${c.builders}. Current event: ${c.action} Utilizing ${c.materials}. Captured with ${c.quality}`.replace(/\s+/g, ' ').trim();
}

