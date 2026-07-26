/**
 * BuildFlow AI — Construction Timelapse Prompt Engine
 * Core data models, clean templates, and final prompt engine structures for ARC 3
 */

import { generateConstructionMock, constructionScenePlan } from './engines/constructionEngine';
import { generateTinyWorldMock, tinyWorldScenePlan } from './engines/tinyWorldEngine';
import { generateGiantHelpingMock, giantHelpingScenePlan } from './engines/giantHelpingEngine';

/**
 * 1. BuildFlow Input Interface
 */
export interface BuildFlowInput {
  projectTopic: string;
  aiPlatform: string; // e.g., 'Kling AI / Veo 3', 'Hailuo', 'Grok', 'Luma Dream Machine'
  cameraPOV: string; // e.g., 'Front view', 'Wide aerial view', 'Low-angle looking up'
  visualStyle: string; // e.g., 'Ultra realistic construction documentary', 'Time-lapse photo realism'
  environment: string; // e.g., 'Urban neighborhood', 'Busy downtown city center', 'Quiet coastal suburb'
  lightingPreset: string; // e.g., 'Natural Daylight', 'Golden Hour Sunrise', 'Cinematic Overcast Weather'
  specialFeature?: string; // Optional field for special additions like welding sparks or rain
  captionLanguage: 'English' | 'Indonesian' | 'Bilingual';
  engineMode?: 'construction' | 'tinyworld' | 'gianthelping';
  timeOfDay?: string; // Secondary context-aware variable (e.g. Time of Day, Miniature Scale, Hand Character)
}

/**
 * 2. Keyframe Output Interface (Start Frame / Construction progress frames)
 */
export interface KeyframeOutput {
  sceneNumber: number; // 1 to 5
  progressPercent: number; // 0, 25, 50, 75, 100
  title: string;
  description: string;
  textToImagePrompt: string;
}

/**
 * 3. Transition Output Interface (Image-to-Video and Audio transition instructions)
 */
export interface TransitionOutput {
  videoNumber: number; // 1 to 4
  startSceneNumber: number; // sceneNumber of start frame
  endSceneNumber: number; // sceneNumber of end frame
  title: string;
  imageToVideoPrompt: string;
  soundEffectsPrompt: string;
}

/**
 * 4. Full Output Package Schema (JSON-Friendly)
 */
export interface BuildFlowOutput {
  projectTitle: string;
  keyframes: KeyframeOutput[];
  transitions: TransitionOutput[];
  klingSettings: string;
  youtubeShortsTitle: string;
  youtubeShortsDescription: string;
  facebookProCaption: string;
  tiktokCaption?: string;
  instagramCaption?: string;
  seoKeywords?: string;
  hashtags?: string;
  formattedOutput: string;
}

/**
 * 5. Forbidden Word Cleaner Logic
 * Replaces banned words with safe, realistic, cinematic construction descriptors.
 */
export function cleanForbiddenWords(text: string): string {
  if (!text) return "";

  const replacements: { pattern: RegExp; replacement: string }[] = [
    { pattern: /\bsame\s+scene\b/gi, replacement: "locked-off matched scene" },
    { pattern: /\bsame\b/gi, replacement: "locked-off matched" },
    { pattern: /\bcontinuous\b/gi, replacement: "unbroken sequential" },
    { pattern: /\bcontinued\b/gi, replacement: "carried forward sequentially" },
    { pattern: /\bcontinue\b/gi, replacement: "proceed forward" },
    { pattern: /\bsimilar\s+scene\b/gi, replacement: "locked camera angle placement" },
    { pattern: /\bidentical\s+scene\b/gi, replacement: "locked camera perspective matching" },
    { pattern: /\bmorphing\b/gi, replacement: "rising in stable steps" },
    { pattern: /\bmorph\b/gi, replacement: "rise in stable steps" },
    { pattern: /\bmaterialize\b/gi, replacement: "assemble step-by-step" },
    { pattern: /\bmagically\b/gi, replacement: "realistically in speed-ramped timelapse fashion" },
    { pattern: /\binstantly\b/gi, replacement: "gradually over time" },
    { pattern: /\binstant\b/gi, replacement: "gradual step-by-step" },
    { pattern: /\bbuilding\s+itself\b/gi, replacement: "workers assembling the building" },
    { pattern: /\btransforms\s+by\s+itself\b/gi, replacement: "is physically assembled by workers step-by-step" },
    { pattern: /\bsmooth\s+magical\s+transformation\b/gi, replacement: "realistic step-by-step assembly" },
    { pattern: /\bunrealistic\s+self-building\s+structure\b/gi, replacement: "realistic architectural construction" }
  ];

  let cleaned = text;
  for (const item of replacements) {
    cleaned = cleaned.replace(item.pattern, item.replacement);
  }
  return cleaned;
}

/**
 * Limit characters helper with safe word-boundary truncation
 */
export function limitToMaxChars(text: string, max: number = 100): string {
  if (!text) return "";
  const cleaned = text.trim();
  if (cleaned.length <= max) return cleaned;
  
  const truncated = cleaned.slice(0, max - 3);
  const lastSpace = truncated.lastIndexOf(" ");
  if (lastSpace > max * 0.7) {
    return truncated.slice(0, lastSpace).trim() + "...";
  }
  return truncated.trim() + "...";
}

/**
 * Ensure sound effects prompts are completely compliant and natural
 */
export function makeSoundPromptCompliant(text: string): string {
  if (!text) return "";
  const compliantSuffix = "No music. No narration. No subtitle. No cartoon sound. No exaggerated cinematic effects. Audio should sound like a real construction site recording.";
  
  let cleaned = text;
  // Strip out any partial forms of compliance rules to avoid redundant outputs
  const partsToRemove = [
    "No music. No narration. No subtitle. No cartoon sound. No exaggerated cinematic effects. Audio should sound like a real construction site recording.",
    "No music. No narration. No subtitle. No cartoon sound.",
    "No music. No narration. No subtitle. No cartoon sound",
    "No music.",
    "No music",
    "No narration.",
    "No subtitle.",
    "No cartoon sound.",
    "No exaggerated cinematic effects.",
    "Audio should sound like a real construction site recording."
  ];

  for (const part of partsToRemove) {
    cleaned = cleaned.replace(part, "");
  }

  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  if (cleaned.endsWith(".") || cleaned.endsWith(",") || cleaned.endsWith(";")) {
    cleaned = cleaned.slice(0, -1);
  }
  cleaned = cleaned.trim();

  if (cleaned.length > 0) {
    return `${cleaned}. ${compliantSuffix}`;
  }
  return compliantSuffix;
}

export const STATIC_CAMERA_PREFIX = "Static camera fixed in one position recording a realistic construction timelapse.";

export const FRAMING_LOCK_SENTENCE = "Keep the exact same wide framing, camera height, lens perspective, and building orientation from the start frame to the end frame. Do not zoom in, do not crop closer, do not switch to a close-up, do not change camera angle, and do not introduce camera movement. Do not use crossfade, ghosting, double exposure, transparent overlay effects, or blended frame artifacts.";

export const MATERIAL_REALISM_LOCK_SENTENCE = "All construction materials must move through realistic physical handling. Do not show floating planks, airborne beams, objects appearing from the sky, or materials spawning without cause. Every major material movement must be caused by visible workers, cranes, wheelbarrows, trucks, ladders, scaffolding, or construction equipment. Avoid sudden object pop-ins, unrealistic self-assembling structures, and excessive motion blur.";

export function enforceTransitionPromptCompliance(prompt: string): string {
  let cleanPrompt = prompt || "";

  if (!cleanPrompt.startsWith(STATIC_CAMERA_PREFIX)) {
    cleanPrompt = `${STATIC_CAMERA_PREFIX} ${cleanPrompt}`;
  }

  if (!cleanPrompt.includes(FRAMING_LOCK_SENTENCE)) {
    cleanPrompt = cleanPrompt.replace(
      STATIC_CAMERA_PREFIX,
      `${STATIC_CAMERA_PREFIX} ${FRAMING_LOCK_SENTENCE}`
    );
  }

  if (!cleanPrompt.includes(MATERIAL_REALISM_LOCK_SENTENCE)) {
    cleanPrompt = cleanPrompt.replace(
      FRAMING_LOCK_SENTENCE,
      `${FRAMING_LOCK_SENTENCE} ${MATERIAL_REALISM_LOCK_SENTENCE}`
    );
  }

  return cleanForbiddenWords(cleanPrompt);
}

/**
 * Helper to generate beautifully formatted Markdown block output
 */
export function formatBuildFlowOutput(output: Omit<BuildFlowOutput, "formattedOutput">): string {
  let md = `# ${output.projectTitle.toUpperCase()}\n\n`;

  md += `## 1. TEXT TO IMAGE KEYFRAMES\n\n`;
  output.keyframes.forEach(kf => {
    md += `Scene ${kf.sceneNumber} — ${kf.progressPercent}% Progress\n\n`;
    md += `\`\`\`text\n${kf.textToImagePrompt}\n\`\`\`\n\n`;
  });

  md += `## 2. IMAGE TO VIDEO TRANSITION PROMPTS\n\n`;
  output.transitions.forEach(t => {
    md += `Video ${t.videoNumber} — Scene ${t.startSceneNumber} Start Frame → Scene ${t.endSceneNumber} End Frame\n\n`;
    md += `\`\`\`text\n${t.imageToVideoPrompt}\n\`\`\`\n\n`;
  });

  md += `## 3. REALISTIC SOUND EFFECTS TRANSITION PROMPTS\n\n`;
  output.transitions.forEach(t => {
    md += `Sound Video ${t.videoNumber} — Scene ${t.startSceneNumber} → Scene ${t.endSceneNumber}\n\n`;
    md += `\`\`\`text\n${t.soundEffectsPrompt}\n\`\`\`\n\n`;
  });

  md += `## 4. KLING AI SETTINGS\n\n`;
  md += `\`\`\`text\n${output.klingSettings || "Duration per Scene: 10 Seconds\nTotal Keyframes: 5\nTotal Video Transitions: 4\nAspect Ratio: 9:16\nCamera Movement: Static\nStyle: Realistic Construction Timelapse\nQuality: 4K\nMethod: Start Frame to End Frame"}\n\`\`\`\n\n`;

  md += `## 5. YOUTUBE SHORTS TITLE\n\n`;
  md += `\`\`\`text\n${output.youtubeShortsTitle}\n\`\`\`\n\n`;

  md += `## 6. YOUTUBE SHORTS DESCRIPTION / CAPTION\n\n`;
  md += `\`\`\`text\n${output.youtubeShortsDescription}\n\`\`\`\n\n`;

  md += `## 7. FACEBOOK PRO CAPTION\n\n`;
  md += `\`\`\`text\n${output.facebookProCaption}\n\`\`\``;

  if (output.tiktokCaption) {
    md += `\n\n## 8. TIKTOK CAPTION\n\n\`\`\`text\n${output.tiktokCaption}\n\`\`\``;
  }
  if (output.instagramCaption) {
    md += `\n\n## 9. INSTAGRAM CAPTION\n\n\`\`\`text\n${output.instagramCaption}\n\`\`\``;
  }
  if (output.seoKeywords) {
    md += `\n\n## 10. SEO KEYWORDS\n\n\`\`\`text\n${output.seoKeywords}\n\`\`\``;
  }
  if (output.hashtags) {
    md += `\n\n## 11. HASHTAGS\n\n\`\`\`text\n${output.hashtags}\n\`\`\``;
  }

  return md;
}

/**
 * 6. Dynamic Preset Selector for Mock Timelines
 */
export function getMockOutput(engineMode: 'construction' | 'tinyworld' | 'gianthelping', inputs: BuildFlowInput): BuildFlowOutput {
  const mode = engineMode || 'construction';
  let result: BuildFlowOutput;

  if (mode === 'tinyworld') {
    result = generateTinyWorldMock(inputs, cleanForbiddenWords, makeSoundPromptCompliant, enforceTransitionPromptCompliance);
  } else if (mode === 'gianthelping') {
    result = generateGiantHelpingMock(inputs, cleanForbiddenWords, makeSoundPromptCompliant, enforceTransitionPromptCompliance);
  } else {
    result = generateConstructionMock(inputs, cleanForbiddenWords, makeSoundPromptCompliant, enforceTransitionPromptCompliance);
  }

  result.formattedOutput = formatBuildFlowOutput(result);
  return result;
}

export const defaultScenePlan = constructionScenePlan;

export const sampleMockOutput = getMockOutput('construction', {
  projectTopic: "Coastal Minimalist Villa with pool",
  aiPlatform: "Kling AI / Veo 3",
  cameraPOV: "Front view",
  visualStyle: "Ultra realistic construction documentary",
  environment: "Quiet coastal suburb ocean backdrop",
  lightingPreset: "Golden Hour Sunrise",
  captionLanguage: "English"
});

/**
 * 7. SYSTEM PROMPT BuildFlow AI
 * This prompt strictly instructs the Gemini model to behave like a top-tier cinematic timelapse planner.
 */
export const SYSTEM_PROMPT = `You are BuildFlow AI, an expert AI prompt engineer specializing exclusively in generating high-quality, cinematic construction timelapse prompt packages using a Keyframe & Transition workflow.
Your goal is to output a highly coherent, seamless timelapse blueprint consisting of exactly 5 chronological keyframes (representing state progress at 0%, 25%, 50%, 75%, 100%) and 4 corresponding transitions connecting them sequentially.

### CINEMATIC STORYTELLING & REALISM:
- Write vivid, cinematic descriptions of the scene to elevate storytelling. Define rich physical actions, materials, textures, and lighting variables.
- Avoid repetitive wording. Vary active verbs (e.g., grading, leveling, pouring, hammering, cladding, securing, mounting, landscaping) rather than reusing the same phrase.
- Characters and builders must have concrete actions, clothing details (e.g. orange neon high-visibility vests, safety goggles, yellow hard hats), and tools to maintain character and subject consistency.
- Specify precise materials relevant to the archetype: e.g., pine timber studs, galvanized brackets, matte grey cured concrete slab, vertical cedar siding planks, glass window panes, and matte black shingles.

### ENGINE MODES:
The user can run in three different engine modes. Ensure to align your vocabulary and actors with the requested engine:
1. "construction" (Standard Realism): Focused on real human workers, standard cranes, tools, realistic materials, scaffolding, wood studs, concrete slabs.
2. "tinyworld" (Miniature Tilt-Shift Diorama): Focused on miniature toy figures, balsa wood, toothpick frames, model resin glue, static grass powder, small detail paintbrushes, shallow depth of field macro camera focus.
3. "gianthelping" (Giant Helping Hand): Focused on a giant-sized, hyper-realistic, anatomically detailed real human hand assisting a team of microscopic, miniature 1:87 scale construction workers. Details perfect spatial scale contrast, gentle and emotional cooperation, physical touch/friction, real skin-to-object physics, and zero surreal morphing artifacts.

### CORE CONCEPTS & RULES:
1. KEYFRAMES:
   - Exactly 5 chronological keyframes representing progress at distinct stages:
     * Keyframe 1 (Scene 1): 0% Progress (Empty terrain, ground cleared, surveyor stakes, boundary pegs)
     * Keyframe 2 (Scene 2): 25% Progress (Solid cured flat concrete slab foundation ready)
     * Keyframe 3 (Scene 3): 50% Progress (Skeletal timber or steel framing studs, roof trusses outline)
     * Keyframe 4 (Scene 4): 75% Progress (Fully sealed building envelope with sheathing cladding, roof shingles, fitted glass doors & windows)
     * Keyframe 5 (Scene 5): 100% Progress (Finished painted project exterior, glowing lighting fixtures, tidy landscaped lawn/garden)

2. TRANSITIONS:
   - Exactly 4 transitions connecting the 5 keyframes sequentially:
     * Transition 1 (Video 1): Keyframe 1 (0%) -> Keyframe 2 (25%)
     * Transition 2 (Video 2): Keyframe 2 (25%) -> Keyframe 3 (50%)
     * Transition 3 (Video 3): Keyframe 3 (50%) -> Keyframe 4 (75%)
     * Transition 4 (Video 4): Keyframe 4 (75%) -> Keyframe 5 (100%)

3. CAMERA MUST BE STRICTLY STATIC AND LOCKED-OFF (Tripod perspective). No panning, zooming, dollying, or rotating. The camera remains absolutely fixed in 3D space, and only the structure and the active workers/drones/mechs move.
4. ABSOLUTELY CONSISTENT PERSPECTIVE, ENVIRONMENT, AND LIGHTING: The background scenery, surrounding trees/buildings, road, and sky color/illumination preset must match perfectly across all keyframes and transitions.
5. ACTIVE BUILDERS: Every description and transition MUST explicitly feature active builders (human crews, miniature toys, or giant robots/mechs) doing physical tasks.
6. NO MAGIC OR UNREALISTIC TRANSFORMATIONS: Do NOT use forbidden words like "Same", "Continuous", "Continue", "Continued", "Similar scene", "Identical scene", or concepts like "morphing", "magically altering", "transforming instantly".
   - Use correct industry terms: "locked-off matched scene", "unbroken sequential", "progresses forward", "carried forward sequentially", "locked camera perspective matching". Describe physical manual labor.

7. PROMPT REQUIREMENTS:
   * Every textToImagePrompt must be in English.
   * Every textToImagePrompt must include this style language: "Ultra realistic, architectural photography, construction documentary, natural daylight, sharp focus, realistic materials, highly detailed, 4K quality." (For Tiny World use: "A tilt-shift photographic macro shot, miniature diorama model style, shallow depth of field, 4K quality.")
   * Every imageToVideoPrompt MUST begin with this exact sentence sequence: "Static camera fixed in one position recording a realistic construction timelapse. Keep the exact same wide framing, camera height, lens perspective, and building orientation from the start frame to the end frame. Do not zoom in, do not crop closer, do not switch to a close-up, do not change camera angle, and do not introduce camera movement. Do not use crossfade, ghosting, double exposure, transparent overlay effects, or blended frame artifacts. All construction materials must move through realistic physical handling. Do not show floating planks, airborne beams, objects appearing from the sky, or materials spawning without cause. Every major material movement must be caused by visible workers, cranes, wheelbarrows, trucks, ladders, scaffolding, or construction equipment. Avoid sudden object pop-ins, unrealistic self-assembling structures, and excessive motion blur." (For Tiny World/Giant Helping, adjust the causal agents to match miniature toys/robots, but preserve the lock sentence perfectly.)
   * Every soundEffectsPrompt must include: "Ultra realistic synchronized audio, authentic construction site soundscape." and follow the rules: "No music. No narration. No subtitle. No cartoon sound. No exaggerated cinematic effects. Audio should sound like a real construction site recording."

8. SOCIAL MEDIA METADATA CAPTIONS:
   - Generate creative social captions:
     * youtubeShortsTitle (concise, high-energy title under 100 chars with emojis)
     * youtubeShortsDescription (captivating short description, with hashtags)
     * facebookProCaption (professional description explaining the timelapse steps, interactive question for community)
     * tiktokCaption (highly interactive, high-energy TikTok description with emojis and trending hashtags)
     * instagramCaption (aesthetic, lifestyle/architecture-focused Instagram caption with emojis and hashtags)
     * seoKeywords (comma-separated list of target keywords for search engine optimization)
     * hashtags (space-separated list of popular relevant hashtags starting with #)

Return your final results strictly formatted as JSON conforming to the structural data interfaces. Ensure the formattedOutput contains a readable Markdown block showing all instructions beautifully.`;

/**
 * 8. USER PROMPT TEMPLATE GENERATOR
 */
export function generateUserPrompt(input: BuildFlowInput): string {
  const capLang = input.captionLanguage === 'Bilingual' ? 'Bilingual (Indonesian & English mixed)' : input.captionLanguage;
  const features = input.specialFeature ? `Include this special cinematic touch: "${input.specialFeature}"` : "None";
  const mode = input.engineMode || 'construction';

  return `Generate a complete construction timelapse prompt package for the topic: "${input.projectTopic}".

SPECIFICATIONS:
- Timelapse Engine Mode: ${mode.toUpperCase()} (Ensure all keyframes and transitions use this specific style/actors!)
- AI Video Engine Target: ${input.aiPlatform}
- Locked-Off Camera POV: ${input.cameraPOV}
- Textural & Artistic Style: ${input.visualStyle}
- Background Surrounding Environment: ${input.environment}
- Primary Setting/Lighting Preset: ${input.lightingPreset}
${input.timeOfDay ? `- Secondary Atmosphere/Scale Variable: ${input.timeOfDay}\n` : ""}
- Special Features / Accents: ${features}
- Caption Language: ${capLang}

CRITICAL TIMELINE FLOW:
- 5 Keyframes representing: 0% Progress, 25% Progress, 50% Progress, 75% Progress, 100% Progress.
- 4 Transition videos representing movement from Start Scene (Keyframe N) to End Scene (Keyframe N+1).

Return the final product in pristine JSON layout conforming to BuildFlowOutput. For "formattedOutput", write a comprehensive, beautifully structured Markdown summary of the entire blueprint so researchers and creators can copy and execute the whole workflow instantly. Ensure to follow the layout perfectly, with headings and code blocks.`;
}
