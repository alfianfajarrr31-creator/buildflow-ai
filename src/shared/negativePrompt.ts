/**
 * Negative Prompts & Exclusions
 * Rejects AI slop, visual artifacts, and keeps visual structures locked to consistent physical parameters.
 */
export const NEGATIVE_PROMPTS = {
  image: "unrealistic, low-quality CGI, cartoon, drawing, 3d render, illustration, digital painting, duplicate, floating elements, floating boards, unnatural assembly, flying planks, floating concrete, magic, fantasy, warped anatomy, plastic textures.",
  video: "camera zoom, camera pan, camera rotation, camera tilt, camera slide, dolly zoom, camera shake, blurry movement, crossfade transition, ghosting effect, double exposure, transparent overlay, blended frame artifacts, magic morphing, self-assembling objects, sudden spawning, texture sliding, canvas breathing, background architectural fluctuation, shimmering, high-frequency lighting flicker, scale warping, structural morphing."
};

