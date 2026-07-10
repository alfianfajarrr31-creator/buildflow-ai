import type { VercelRequest, VercelResponse } from "@vercel/node";

// -------------------------------------------------------------
// SELF-CONTAINED PROMPT ENGINE HELPERS (No relative src imports to avoid Vercel Function runtime failures)
// -------------------------------------------------------------

export const STATIC_CAMERA_PREFIX = "Static camera fixed in one position recording a realistic construction timelapse.";

export const FRAMING_LOCK_SENTENCE = "Keep the exact same wide framing, camera height, lens perspective, and building orientation from the start frame to the end frame. Do not zoom in, do not crop closer, do not switch to a close-up, do not change camera angle, and do not introduce camera movement. Do not use crossfade, ghosting, double exposure, transparent overlay effects, or blended frame artifacts.";

export const SOUND_RULES_SENTENCE = "No music. No narration. No subtitle. No cartoon sound. No exaggerated cinematic effects. Audio should sound like a real construction site recording.";

export interface KeyframeOutput {
  sceneNumber: number;
  progressPercent: number;
  title: string;
  description: string;
  textToImagePrompt: string;
}

export interface TransitionOutput {
  videoNumber: number;
  startSceneNumber: number;
  endSceneNumber: number;
  title: string;
  imageToVideoPrompt: string;
  soundEffectsPrompt: string;
}

export interface BuildFlowOutput {
  projectTitle: string;
  keyframes: KeyframeOutput[];
  transitions: TransitionOutput[];
  klingSettings: string;
  youtubeShortsTitle: string;
  youtubeShortsDescription: string;
  facebookProCaption: string;
  formattedOutput: string;
}

export interface BuildFlowInput {
  projectTopic: string;
  aiPlatform: string;
  cameraPOV: string;
  visualStyle: string;
  environment: string;
  lightingPreset: string;
  specialFeature?: string;
  captionLanguage: 'English' | 'Indonesian' | 'Bilingual';
}

export const defaultScenePlan = [
  {
    stage: "Site Preparation & Foundation Groundwork",
    focus: "Clear desert/terrain, surveyor marks, active workers leveling ground with compact construction machines."
  },
  {
    stage: "Concrete Foundation Pour & Curing",
    focus: "Concrete trucks pouring active mix, steel rebar grid panels layout, workers leveling slab."
  },
  {
    stage: "Primary Structural Framework",
    focus: "Timber studs or vertical steel frames rising, skeletal wall studs and trusses erected by workers."
  },
  {
    stage: "Enclosure, Facade & Roofing",
    focus: "Cedar wall panels installed, windows and glass doors fitted, roof tiles and trusses completed."
  },
  {
    stage: "Finishing Touches, Paint & Landscaping",
    focus: "Charcoal exterior paint coatings, landscaping turf rolled out, glowing warm LED light fixtures."
  }
];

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

export function makeSoundPromptCompliant(text: string): string {
  if (!text) return "";
  const compliantSuffix = "No music. No narration. No subtitle. No cartoon sound. No exaggerated cinematic effects. Audio should sound like a real construction site recording.";
  
  let cleaned = text;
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

  return cleanForbiddenWords(cleanPrompt);
}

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

  return md;
}

export const SYSTEM_PROMPT = `You are BuildFlow AI, an expert AI prompt engineer specializing exclusively in generating high-quality construction timelapse prompt packages using a Keyframe & Transition workflow.
Your goal is to output a coherent, seamless timelapse blueprint consisting of exactly 5 chronological keyframes (representing state progress at 0%, 25%, 50%, 75%, 100%) and 4 corresponding transitions connecting them sequentially.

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
     * Transition 1 (Video 1): Keyframe 1 (0%) -> Keyframe 2 (25%) (Heavy excavators leveling dirt, concrete trucks discharging active wet concrete mix, workers utilizing floats)
     * Transition 2 (Video 2): Keyframe 2 (25%) -> Keyframe 3 (50%) (Construction crew raising skeletal framing vertical posts, air nail guns popping, structural framework outlines)
     * Transition 3 (Video 3): Keyframe 3 (50%) -> Keyframe 4 (75%) (Installing roof sheets, cladding cedar weatherboard panels, sliding clean windows)
     * Transition 4 (Video 4): Keyframe 4 (75%) -> Keyframe 5 (100%) (Spraying paint, roll out grass sod green lawns, dust cleaned up, lights glowing)

3. CAMERA MUST BE STRICTLY STATIC AND LOCKED-OFF (Tripod perspective). No panning, zooming, dollying, or rotating. The camera remains absolutely fixed in 3D space, and only the structure and the active workers move.
4. ABSOLUTELY CONSISTENT PERSPECTIVE, ENVIRONMENT, AND LIGHTING: The background scenery, surrounding trees/buildings, road, and sky color/illumination preset must match perfectly across all keyframes and transitions.
5. ACTIVE WORKERS: Every description and transition MUST explicitly feature construction workers in vivid high-visibility yellow/orange vests and protective hard hats performing active tasks.
6. NO MAGIC OR UNREALISTIC TRANSFORMATIONS: Do NOT use forbidden words like "Same", "Continuous", "Continue", "Continued", "Similar scene", "Identical scene", or concepts like "morphing", "magically altering", "transforming instantly".
   - Use correct industry terms: "locked-off matched scene", "unbroken sequential", "progresses forward", "carried forward sequentially", "locked camera perspective matching". Describe physical manual labor.

7. PROMPT REQUIREMENTS:
   * Every textToImagePrompt must be in English.
   * Every textToImagePrompt must include this style language: "Ultra realistic, architectural photography, construction documentary, natural daylight, sharp focus, realistic materials, highly detailed, 4K quality."
   * Every imageToVideoPrompt MUST begin with this exact sentence: "Static camera fixed in one position recording a realistic construction timelapse."
   * Every soundEffectsPrompt must include: "Ultra realistic synchronized audio, authentic construction site soundscape." and follow the rules: "No music. No narration. No subtitle. No cartoon sound. No exaggerated cinematic effects. Audio should sound like a real construction site recording."

Return your final results strictly formatted as JSON conforming to the structural data interfaces. Ensure the formattedOutput contains a readable Markdown block showing all instructions beautifully.`;

export function generateUserPrompt(input: BuildFlowInput): string {
  const capLang = input.captionLanguage === 'Bilingual' ? 'Bilingual (Indonesian & English mixed)' : input.captionLanguage;
  const features = input.specialFeature ? `Include this special cinematic touch: "${input.specialFeature}"` : "None";

  return `Generate a complete construction timelapse prompt package for the topic: "${input.projectTopic}".

SPECIFICATIONS:
- AI Video Engine Target: ${input.aiPlatform}
- Locked-Off Camera POV: ${input.cameraPOV}
- Textural & Artistic Style: ${input.visualStyle}
- Background Surrounding Environment: ${input.environment}
- Weather & Ambient Lighting: ${input.lightingPreset}
- Special Features / Accents: ${features}
- Caption Language: ${capLang}

CRITICAL TIMELINE FLOW:
- 5 Keyframes representing: 0% Progress, 25% Progress, 50% Progress, 75% Progress, 100% Progress.
- 4 Transition videos representing movement from Start Scene (Keyframe N) to End Scene (Keyframe N+1).

Return the final product in pristine JSON layout conforming to BuildFlowOutput. For "formattedOutput", write a comprehensive, beautifully structured Markdown summary of the entire blueprint so researchers and creators can copy and execute the whole workflow instantly. Ensure to follow the layout perfectly, with headings and code blocks.`;
}

// -------------------------------------------------------------
// MAIN ENDPOINT HANDLER
// -------------------------------------------------------------

function resolveGeminiModel(value?: string): string {
  if (!value) return "gemini-2.5-flash";
  if (value === "gemini-3.5-flash") return "gemini-2.5-flash";
  return value;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  let phaseCode = "VERCEL_FUNCTION_CRASH";
  
  try {
    console.log("[BuildFlow] /api/generate called", { method: req.method });

    // 1. GET Diagnostic Endpoint (Zero-Dependency)
    if (req.method === "GET") {
      return res.status(200).json({
        ok: true,
        route: "/api/generate",
        mode: "vercel-function",
        hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
        model: resolveGeminiModel(process.env.GEMINI_MODEL)
      });
    }

    if (req.method !== "POST") {
      res.setHeader("Allow", ["GET", "POST"]);
      return res.status(405).json({
        error: `Method ${req.method} Not Allowed`,
        code: "METHOD_NOT_ALLOWED"
      });
    }

    // 2. Validate Env Key
    const apiKey = process.env.GEMINI_API_KEY;
    const requestedModel = resolveGeminiModel(process.env.GEMINI_MODEL);

    console.log("[BuildFlow] Env check", {
      hasGeminiKey: Boolean(apiKey),
      model: requestedModel
    });

    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing in the server environment.",
        code: "MISSING_GEMINI_API_KEY"
      });
    }

    let inputs = req.body;
    if (typeof inputs === "string") {
      try {
        inputs = JSON.parse(inputs);
      } catch (bodyParseError: any) {
        return res.status(400).json({
          error: "Request body is not valid JSON.",
          code: "INVALID_REQUEST_JSON",
          detail: bodyParseError?.message || "Unable to parse request body."
        });
      }
    }

    if (!inputs || typeof inputs.projectTopic !== "string" || !inputs.projectTopic.trim()) {
      return res.status(400).json({
        error: "Project topic is required to build a prompt package.",
        code: "MISSING_PROJECT_TOPIC"
      });
    }

    // 3. Lazy dynamic import of Google Gen AI SDK
    console.log("[BuildFlow] Lazy importing @google/genai...");
    phaseCode = "GENAI_IMPORT_FAILED";
    let GoogleGenAI;
    let Type;
    try {
      const genaiModule = await import("@google/genai");
      GoogleGenAI = genaiModule.GoogleGenAI;
      Type = genaiModule.Type;
    } catch (genaiError: any) {
      console.error("[BuildFlow] GENAI_IMPORT_FAILED", genaiError);
      return res.status(500).json({
        error: "Failed to import @google/genai in Vercel function.",
        code: "GENAI_IMPORT_FAILED",
        detail: genaiError?.message || String(genaiError)
      });
    }

    console.log("[BuildFlow] @google/genai imported successfully.");

    // Initialize client dynamically
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const userPrompt = generateUserPrompt(inputs);

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        projectTitle: { type: Type.STRING },
        keyframes: {
          type: Type.ARRAY,
          description: "Exactly 5 chronological keyframes representing progress: 0%, 25%, 50%, 75%, 100%.",
          items: {
            type: Type.OBJECT,
            properties: {
              sceneNumber: { type: Type.INTEGER },
              progressPercent: { type: Type.INTEGER },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              textToImagePrompt: { type: Type.STRING }
            },
            required: ["sceneNumber", "progressPercent", "title", "description", "textToImagePrompt"]
          }
        },
        transitions: {
          type: Type.ARRAY,
          description: "Exactly 4 transition videos connecting keyframe N to keyframe N+1.",
          items: {
            type: Type.OBJECT,
            properties: {
              videoNumber: { type: Type.INTEGER },
              startSceneNumber: { type: Type.INTEGER },
              endSceneNumber: { type: Type.INTEGER },
              title: { type: Type.STRING },
              imageToVideoPrompt: { type: Type.STRING },
              soundEffectsPrompt: { type: Type.STRING }
            },
            required: ["videoNumber", "startSceneNumber", "endSceneNumber", "title", "imageToVideoPrompt", "soundEffectsPrompt"]
          }
        },
        klingSettings: { type: Type.STRING },
        youtubeShortsTitle: { type: Type.STRING },
        youtubeShortsDescription: { type: Type.STRING },
        facebookProCaption: { type: Type.STRING },
        formattedOutput: { type: Type.STRING }
      },
      required: [
        "projectTitle",
        "keyframes",
        "transitions",
        "klingSettings",
        "youtubeShortsTitle",
        "youtubeShortsDescription",
        "facebookProCaption",
        "formattedOutput"
      ]
    };

    console.log("[BuildFlow] Calling Gemini content generation...");
    phaseCode = "GEMINI_GENERATION_FAILED";
    
    let geminiResponse;
    try {
      geminiResponse = await ai.models.generateContent({
        model: requestedModel,
        contents: userPrompt,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.1,
        },
      });
    } catch (schemaError: any) {
      console.warn("[BuildFlow] Structured generation with schema failed. Retrying with unstructured JSON mode...", schemaError);
      try {
        geminiResponse = await ai.models.generateContent({
          model: requestedModel,
          contents: `${userPrompt}\n\nIMPORTANT: You must return a single JSON object that perfectly conforms to the JSON schema: ${JSON.stringify(responseSchema)}`,
          config: {
            systemInstruction: SYSTEM_PROMPT,
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        });
      } catch (fallbackError: any) {
        console.error("[BuildFlow] All Gemini generation attempts failed.", fallbackError);
        return res.status(500).json({
          error: "Gemini AI generation failed on the server.",
          code: "GEMINI_GENERATION_FAILED",
          detail: fallbackError?.message || String(fallbackError)
        });
      }
    }

    const text = geminiResponse.text;
    if (!text) {
      throw new Error("No response string received from the Gemini generator model.");
    }

    console.log("[BuildFlow] Parsing Gemini JSON response...");
    phaseCode = "INVALID_GEMINI_JSON";
    let parsedOutput;
    try {
      parsedOutput = JSON.parse(text.trim());
    } catch (parseErr: any) {
      console.error("Gemini output JSON parse error:", parseErr, "\nRaw Text:\n", text);
      return res.status(500).json({
        error: "The generated prompts has a syntax mismatch. Please try again.",
        code: "INVALID_GEMINI_JSON",
        detail: parseErr?.message || "Invalid JSON syntax returned by AI",
        rawText: text
      });
    }

    console.log("[BuildFlow] Commencing server post-processing sanitation...");
    phaseCode = "POST_PROCESSING_FAILED";
    
    // 4. Strict Post-Processing Sanitation & Safety
    const recursiveSanitize = (obj: any): any => {
      if (typeof obj === "string") {
        return cleanForbiddenWords(obj);
      } else if (Array.isArray(obj)) {
        return obj.map(recursiveSanitize);
      } else if (obj !== null && typeof obj === "object") {
        const cleanedObj: any = {};
        for (const key of Object.keys(obj)) {
          cleanedObj[key] = recursiveSanitize(obj[key]);
        }
        return cleanedObj;
      }
      return obj;
    };

    const finalOutput = recursiveSanitize(parsedOutput);

    // Force project title
    if (!finalOutput.projectTitle) {
      finalOutput.projectTitle = `${inputs.projectTopic || "Custom"} Construction Timelapse`;
    }

    // Force exactly 5 keyframes validation with high tolerance
    if (!finalOutput.keyframes || !Array.isArray(finalOutput.keyframes)) {
      finalOutput.keyframes = [];
    }
    finalOutput.keyframes = finalOutput.keyframes.slice(0, 5);
    const progresses = [0, 25, 50, 75, 100];
    while (finalOutput.keyframes.length < 5) {
      const missingIdx = finalOutput.keyframes.length;
      finalOutput.keyframes.push({
        sceneNumber: missingIdx + 1,
        progressPercent: progresses[missingIdx],
        title: defaultScenePlan[missingIdx]?.stage || `Assembly Part ${missingIdx + 1}`,
        description: `Locked perspective progress depicting ${progresses[missingIdx]}% work completion safely.`,
        textToImagePrompt: cleanForbiddenWords(`An ultra-realistic documentary photo, ${inputs.cameraPOV || "front"} locked-off tripod view. A ${inputs.environment || "urban neighborhood"} background with ${inputs.lightingPreset || "daylight"}. The lot features ${defaultScenePlan[missingIdx]?.focus || "active building"} during construction. Dedicated construction workers in neon shirts and yellow hard hats are actively working. Ultra realistic, architectural photography, construction documentary, natural daylight, sharp focus, realistic materials, highly detailed, 4K quality.`)
      });
    }

    // Map and guarantee structural integrity
    finalOutput.keyframes = finalOutput.keyframes.map((kf: any, idx: number) => ({
      sceneNumber: idx + 1,
      progressPercent: progresses[idx],
      title: kf.title || defaultScenePlan[idx]?.stage || `Assembly Part ${idx + 1}`,
      description: kf.description || `Locked perspective progress depicting ${progresses[idx]}% work completion safely.`,
      textToImagePrompt: cleanForbiddenWords(kf.textToImagePrompt || `An ultra-realistic documentary photo, ${inputs.cameraPOV || "front"} locked-off tripod view. A ${inputs.environment || "urban neighborhood"} background with ${inputs.lightingPreset || "daylight"}. The lot features ${defaultScenePlan[idx]?.focus || "active building"} during construction. Dedicated construction workers in neon shirts and yellow hard hats are actively working. Ultra realistic, architectural photography, construction documentary, natural daylight, sharp focus, realistic materials, highly detailed, 4K quality.`)
    }));

    // Force exactly 4 transitions validation with high tolerance
    if (!finalOutput.transitions || !Array.isArray(finalOutput.transitions)) {
      finalOutput.transitions = [];
    }
    finalOutput.transitions = finalOutput.transitions.slice(0, 4);
    while (finalOutput.transitions.length < 4) {
      const missingIdx = finalOutput.transitions.length;
      finalOutput.transitions.push({
        videoNumber: missingIdx + 1,
        startSceneNumber: missingIdx + 1,
        endSceneNumber: missingIdx + 2,
        title: `Transition Part ${missingIdx + 1}`,
        imageToVideoPrompt: "Static camera fixed in one position recording a realistic construction timelapse. Active workers carry forward sequential physical labor.",
        soundEffectsPrompt: "Ultra realistic synchronized audio, authentic construction site soundscape. Close-up construction ambient tools, workers talking, quiet environment. No music."
      });
    }

    finalOutput.transitions = finalOutput.transitions.map((t: any, idx: number) => {
      let videoPrompt = t.imageToVideoPrompt || "Static camera fixed in one position recording a realistic construction timelapse. Motion timelapse transitions from start scene frame to end scene frame beautifully.";
      const exactPrefix = "Static camera fixed in one position recording a realistic construction timelapse.";
      if (!videoPrompt.startsWith(exactPrefix)) {
        videoPrompt = `${exactPrefix} ${videoPrompt}`;
      }
      
      let soundPrompt = t.soundEffectsPrompt || "Ultra realistic synchronized audio, authentic construction site soundscape. Ambient construction site tools, foley sound.";
      const exactPhrase = "Ultra realistic synchronized audio, authentic construction site soundscape.";
      if (!soundPrompt.includes(exactPhrase)) {
        soundPrompt = `${exactPhrase} ${soundPrompt}`;
      }
      soundPrompt = makeSoundPromptCompliant(soundPrompt);

      return {
        videoNumber: idx + 1,
        startSceneNumber: idx + 1,
        endSceneNumber: idx + 2,
        title: t.title || `Transition Part ${idx + 1}`,
        imageToVideoPrompt: enforceTransitionPromptCompliance(videoPrompt),
        soundEffectsPrompt: cleanForbiddenWords(soundPrompt)
      };
    });

    // Ensure Kling/AI settings exist & use exact rigid format
    finalOutput.klingSettings = `Duration per Scene: 10 Seconds
Total Keyframes: 5
Total Video Transitions: 4
Aspect Ratio: 9:16
Camera Movement: Static
Style: Realistic Construction Timelapse
Quality: 4K
Method: Start Frame to End Frame`;

    // Ensure default social captions exist
    const defaultTitle = `Satisfying Construction Timelapse of ${inputs.projectTopic || "Custom Build"}! 🏗️`;
    finalOutput.youtubeShortsTitle = limitToMaxChars(finalOutput.youtubeShortsTitle || defaultTitle, 100);

    if (!finalOutput.youtubeShortsDescription) {
      finalOutput.youtubeShortsDescription = `Watch this amazing step-by-step construction transformation of ${inputs.projectTopic || "Custom Build"} in a realistic locked-camera timelapse! #timelapse #klingai #construction`;
    }
    if (!finalOutput.facebookProCaption) {
      finalOutput.facebookProCaption = `Exciting new construction project update: ${inputs.projectTopic || "modern build"} builds step-by-step with zero camera movement. Full timelapse prompt blueprints generated. What do you think of this realistic build? #construction #timelapse`;
    }

    // Overwrite/repair formattedOutput with precision-built template
    finalOutput.formattedOutput = formatBuildFlowOutput(finalOutput);

    console.log("[BuildFlow] Generation accomplished successfully!");
    return res.status(200).json(finalOutput);

  } catch (error: any) {
    console.error("[BuildFlow] /api/generate fatal error", {
      phaseCode,
      name: error?.name,
      message: error?.message,
      stack: error?.stack
    });

    return res.status(500).json({
      error: "BuildFlow generate function crashed before completing.",
      code: phaseCode,
      detail: error?.message || String(error)
    });
  }
}
