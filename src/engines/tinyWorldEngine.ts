import { BuildFlowInput, BuildFlowOutput } from '../promptEngine';
import { STYLES, CAMERAS, LIGHTING, QUALITY_LOCK, buildCinematicPrompt } from '../shared/promptLibrary';

export const tinyWorldScenePlan = [
  {
    stage: "Miniature Diorama Groundwork Layout",
    focus: "Crafting a small 1:87 scale diorama plot. Setting up tiny scale model boundary string lines and micro wooden markers under macro tilt-shift camera focus."
  },
  {
    stage: "Liquid Resin Model Foundation curing",
    focus: "Casting miniature foundations. Pouring light grey liquid model resin between tiny balsa wood formwork beams, showing micro bubbles curing flat."
  },
  {
    stage: "Toothpick Wooden Stud Framing System",
    focus: "Assembling structural framework. Erecting rigid toothpick-scale balsa framing posts and skeletal ceiling rafters using tiny tweezers."
  },
  {
    stage: "Mini Textured Cladding Siding & Roofing shingles",
    focus: "Gluing paper-thin laser-cut siding panels and layering individual micro clay roof shingles piece-by-piece with pinpoint craft adhesive."
  },
  {
    stage: "Completed Handcrafted Miniature Model Masterpiece",
    focus: "A gorgeous finished model structure. Warm micro-LED copper wires glow through windows, wrapped with static grass flocking and micro-moss shrubs."
  }
];

export function generateTinyWorldMock(
  inputs: BuildFlowInput, 
  cleanFn: (t: string) => string, 
  soundFn: (t: string) => string, 
  enforceFn: (t: string) => string
): BuildFlowOutput {
  const userPOV = inputs.cameraPOV || 'Front view';
  const userEnv = inputs.environment || 'Urban neighborhood';
  const userLight = inputs.lightingPreset || 'Natural Daylight';
  const cleanTopic = inputs.projectTopic || "custom structure";
  const specialText = inputs.specialFeature ? `, accented with ${inputs.specialFeature}` : "";

  let lightDesc = LIGHTING.daylight;
  if (userLight.toLowerCase().includes("sunrise") || userLight.toLowerCase().includes("golden")) {
    lightDesc = LIGHTING.sunrise;
  } else if (userLight.toLowerCase().includes("overcast") || userLight.toLowerCase().includes("cloud")) {
    lightDesc = LIGHTING.overcast;
  } else if (userLight.toLowerCase().includes("afternoon") || userLight.toLowerCase().includes("warm")) {
    lightDesc = LIGHTING.afternoon;
  }

  const cameraSpecs = `${userPOV} perspective. ${CAMERAS.tiltShiftMacro}`;

  const keyframes = [
    {
      sceneNumber: 1,
      progressPercent: 0,
      title: "Diorama Clearing & Micro-Marking",
      description: `Empty miniature clay ground plot inside a miniature handcrafted ${userEnv} setting. Tiny model stakes mark the boundary under shallow depth of field.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.tinyworld.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.tinyworld.builders,
        environment: `highly detailed, handcrafted miniature model physical 1:87 scale diorama of ${userEnv}, resting on a green crafting cutting mat with visible grid lines in the distant bokeh background`,
        action: `groundbreaking marking layout of a microscopic lot to construct a tiny balsa scale model of ${cleanTopic}${specialText}. Tiny white cotton strings serve as boundary perimeters, tied to real wooden toothpicks acting as surveyor stakes. A pair of fine metallic modeler tweezers is visible, adjusting a micro surveyor's laser level`,
        materials: STYLES.tinyworld.materials,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 2,
      progressPercent: 25,
      title: "Model Grey Resin Slab Cured",
      description: `A flat, cured grey epoxy resin slab foundation surrounded by miniature scale trowels and micro wooden formwork blocks.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.tinyworld.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.tinyworld.builders,
        environment: `highly detailed 1:87 scale diorama environment of ${userEnv} matching the previous angle`,
        action: `completing the model foundation slab for a miniature structure of ${cleanTopic}${specialText}. The cured, perfectly flat, light grey epoxy resin foundation is set beautifully inside balsa wood mold blocks. A microscopic plastic hand-spatula rests next to the foundation, showing tiny cured droplets of glossy modeling adhesive`,
        materials: `grey cured modeling epoxy resin, microscopic balsa framework dividers, miniature stainless steel dental spatula tools`,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 3,
      progressPercent: 50,
      title: "Toothpick Wooden Framing Skeleton",
      description: `Delicate structural wood studs made of balsa wood strips rising from the resin slab, forming a detailed model house outline.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.tinyworld.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.tinyworld.builders,
        environment: `highly detailed miniature 1:87 diorama background of ${userEnv}`,
        action: `erecting the intricate skeletal structural toothpick framing studs and gabled roof rafter system on the micro cured resin slab for ${cleanTopic}${specialText}. Microscopic balsa wood beams are assembled, held temporarily by a tiny red plastic modeler's clamp and dabs of milky-white PVA craft glue that is partially dried`,
        materials: STYLES.tinyworld.materials,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 4,
      progressPercent: 75,
      title: "Micro-Textured Cladding Siding",
      description: `Miniature laser-cut walls, clear plastic glass panes, and small clay roof tile sheets fitted onto the model skeleton.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.tinyworld.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.tinyworld.builders,
        environment: `highly detailed miniature 1:87 diorama of ${userEnv} matching previous keyframes`,
        action: `sealing the micro weather envelope of the miniature model of ${cleanTopic}${specialText}. Precision laser-cut thin styrene siding planks simulating real cedar boards are glued horizontally to the framework, and individual microscopic baked clay roof shingles are layered sequentially on the roof. Transparent acetate sheets are slid into place to act as windows`,
        materials: `laser-cut textured siding panels, paper roof tile sheets, micro precision glue nozzles, transparent clear acetate sheets`,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 5,
      progressPercent: 100,
      title: "Completed Miniature Craft Masterpiece",
      description: `Fully hand-painted 1:87 scale model house with glowing copper wire LEDs, static grass yards, and model moss landscaping.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.tinyworld.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: "miniature modeler's high-precision detail brushes docked neatly on an acrylic desk stand",
        environment: `handcrafted, completed masterpiece 1:87 scale diorama layout of ${userEnv} with pristine realistic modeling aesthetics`,
        action: `the spectacular fully completed handcrafted miniature model of ${cleanTopic}${specialText} standing finished on the diorama. Glowing warm-orange micro copper-wire LEDs illuminate the interior, casting beautiful warm light pools through the windows. The surrounding ground is covered with rich green static flocking fibers and fine green sponge moss shrubs to simulate custom landscape architecture`,
        materials: "finely painted plastic model surfaces, static green turf flocking powder, clump moss vegetation, copper micro LED wire filaments",
        quality: QUALITY_LOCK
      }))
    }
  ];

  const transitions = [
    {
      videoNumber: 1,
      startSceneNumber: 1,
      endSceneNumber: 2,
      title: "Miniature Excavation -> Epoxy resin foundation",
      transitionDetail: "Tweezers manipulate mini shovel tools to scrape earth. Small toothpick guidelines are tied off. A syringe-like applicator squeezes a stream of wet, glossy light-grey epoxy model resin between balsa wood boards, which cures slowly under macro camera view into a solid level foundation slab.",
      soundDetail: "High-frequency miniature servo hums, light squeaking of plastic syringes, tiny drops of liquid resin splashing, modelers soft breathing, absolute quiet room ambiance."
    },
    {
      videoNumber: 2,
      startSceneNumber: 2,
      endSceneNumber: 3,
      title: "Mini Slab -> Toothpick Structural frame",
      transitionDetail: "Tiny toothpick wood studs are sequentially picked up by metallic tweezers and fixed vertically onto the slab. Under stop-motion timing, wood trusses and crossbeams are aligned with microscopic precision. Small dabs of white adhesive glue seal each intersection, forming a detailed model house outline.",
      soundDetail: "Soft wooden clicks, rapid sharp snap of model clippers cutting balsa wood, tiny metal-on-wood tapping noises, satisfying plastic adhesive squishes."
    },
    {
      videoNumber: 3,
      startSceneNumber: 3,
      endSceneNumber: 4,
      title: "Toothpick Frame -> Laser-cut wall panel sheets",
      transitionDetail: "Laser-cut model siding plates are attached. Micro shingles are layered sequentially on the roof trusses. Tiny clear acrylic window squares are carefully slid into microscopic frames using a needle tool, enclosing the handcrafted model.",
      soundDetail: "Soft brush of paper surfaces sliding, light clicking of styrene plates interlocking, micro-capsule air clicks, paper-thin material rustling."
    },
    {
      videoNumber: 4,
      startSceneNumber: 4,
      endSceneNumber: 5,
      title: "Model Enclosure -> Micro-LED wires & Static yard grass",
      transitionDetail: "A tiny detail paintbrush coats the exterior walls in model paint. Modelers shake a static grass canister, covering the ground with vibrant green lawn fibers. Tiny moss shrubs are glued around the walkways. Suddenly, micro-LED copper wires inside the cottage ignite with warm-yellow light, completing the diorama.",
      soundDetail: "Soft friction of fine bristle brushes, powder shaker rattling, soft puff of static air, click of a microscopic power switch, warm ambient electronics hum."
    }
  ].map(t => {
    const videoPrompt = `Static camera fixed in one position recording a realistic construction timelapse. ${CAMERAS.tiltShiftMacro} Starts precisely from the previous generated Scene ${t.startSceneNumber} frame. Transition movement is fully visible and physically driven: ${t.transitionDetail} on the miniature model of ${cleanTopic}${specialText}. Beautiful stop-motion tilt-shift aesthetic with narrow depth of field. The surrounding diorama environment of ${userEnv} and ambient ${userLight} remain absolutely constant. Pinpoint micro precision motion, zero morphing, realistic frame-by-frame assembly steps, 4K resolution.`;
    
    const soundPrompt = `Ultra realistic synchronized audio, authentic construction site soundscape. ${t.soundDetail}`;

    return {
      videoNumber: t.videoNumber,
      startSceneNumber: t.startSceneNumber,
      endSceneNumber: t.endSceneNumber,
      title: t.title,
      imageToVideoPrompt: enforceFn(videoPrompt),
      soundEffectsPrompt: soundFn(soundPrompt)
    };
  });

  const durationText = "Duration per Scene: 10 Seconds\nTotal Keyframes: 5\nTotal Video Transitions: 4\nAspect Ratio: 9:16\nCamera Movement: Static\nStyle: Stop-motion Tilt-shift Diorama Timelapse\nQuality: 4K\nMethod: Start Frame to End Frame";

  return {
    projectTitle: `Tiny World: ${cleanTopic} Diorama Timelapse Blueprint`,
    keyframes,
    transitions,
    klingSettings: durationText,
    youtubeShortsTitle: `Amazing Miniature Stop-Motion of ${cleanTopic}! 🧸`,
    youtubeShortsDescription: `Watch this satisfying tilt-shift miniature diorama model of ${cleanTopic} get built piece-by-piece under high-precision macro lens! #miniature #stopmotion #crafts`,
    facebookProCaption: `Incredible tilt-shift miniature model construction timelapse of ${cleanTopic}. Shot with premium balsa wood, epoxy resins, and glowing micro-LED lights! #diorama #art #timelapse`,
    tiktokCaption: `Cute & satisfying micro stop-motion of ${cleanTopic}! 🧸 Miniature scale model built using tweezers and toothpicks. #stopmotion #miniature #diorama #satisfying #fyp`,
    instagramCaption: `Little things build big dreams. ✨ Inside the making of our 1:87 scale ${cleanTopic} diorama using balsa wood and glowing micro-LEDs. 📐🏡 #miniaturescale #miniaturemodel #dioramacreation #stopmotionanimation #craftsman`,
    seoKeywords: `miniature diorama, 1:87 scale model, stop-motion build, tilt-shift timelapse, toothpick craft, micro LED scale house`,
    hashtags: `#miniature #stopmotion #crafting #diy #toyart #dioramaworld`,
    formattedOutput: ""
  };
}
