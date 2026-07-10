import type { VercelRequest, VercelResponse } from "@vercel/node";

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

    // 3. Lazy dynamic import of promptEngine
    console.log("[BuildFlow] Lazy importing promptEngine...");
    phaseCode = "PROMPT_ENGINE_IMPORT_FAILED";
    let promptEngine;
    try {
      promptEngine = await import("../src/promptEngine");
    } catch (peError: any) {
      console.error("[BuildFlow] PROMPT_ENGINE_IMPORT_FAILED", peError);
      return res.status(500).json({
        error: "Failed to import prompt engine modules in Vercel function.",
        code: "PROMPT_ENGINE_IMPORT_FAILED",
        detail: peError?.message || String(peError)
      });
    }

    const { 
      SYSTEM_PROMPT, 
      generateUserPrompt, 
      cleanForbiddenWords, 
      defaultScenePlan, 
      formatBuildFlowOutput, 
      limitToMaxChars, 
      makeSoundPromptCompliant, 
      enforceTransitionPromptCompliance 
    } = promptEngine;

    // 4. Lazy dynamic import of Google Gen AI SDK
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
          temperature: 0.1, // low temperature to follow parameters exactly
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
    
    // 5. Strict Post-Processing Sanitation & Safety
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
