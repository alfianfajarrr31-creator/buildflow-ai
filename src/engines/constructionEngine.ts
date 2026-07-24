import { BuildFlowInput, BuildFlowOutput } from '../promptEngine';
import { STYLES, CAMERAS, LIGHTING, QUALITY_LOCK, buildCinematicPrompt } from '../shared/promptLibrary';

export const constructionScenePlan = [
  {
    stage: "Precise Ground Grading & Layout surveying",
    focus: "Surveyors marking the boundary perimeter. Skid-steer loaders leveling dry earth. High-vis workers positioning laser poles."
  },
  {
    stage: "High-Tensile Steel Grid & Concrete Foundation Pour",
    focus: "Laying rigid steel rebar mesh grids. Concrete mixer trucks depositing wet grey cement. Workers smoothing it using manual vibrators and long screeds."
  },
  {
    stage: "Pine Timber Framework Skeleton Rigging",
    focus: "Erecting vertical structural studs. Building load-bearing timber wall frames and complex overhead roof trusses."
  },
  {
    stage: "Waterproof Envelope, Siding Cladding & Glass Panels",
    focus: "Applying silver vapour barrier insulation. Installing rich tongue-and-groove cedar cladding. Fitting double-glazed windows and massive sliding patio doors."
  },
  {
    stage: "Architectural Exterior Paints, Spotlighting & Landscaping",
    focus: "Spraying premium matte charcoal grey paint coat. Laying thick rich green sod rolls. Illuminating warm-white LED sconces and spotlights."
  }
];

export function generateConstructionMock(
  inputs: BuildFlowInput, 
  cleanFn: (t: string) => string, 
  soundFn: (t: string) => string, 
  enforceFn: (t: string) => string
): BuildFlowOutput {
  const userPOV = inputs.cameraPOV || 'Front view';
  const userEnv = inputs.environment || 'Urban neighborhood';
  const userLight = inputs.lightingPreset || 'Natural Daylight';
  const cleanTopic = inputs.projectTopic || "custom architectural structure";
  const specialText = inputs.specialFeature ? `, accented with ${inputs.specialFeature}` : "";

  // Mapping lighting presets to our robust shared library descriptions
  let lightDesc = LIGHTING.daylight;
  if (userLight.toLowerCase().includes("sunrise") || userLight.toLowerCase().includes("golden")) {
    lightDesc = LIGHTING.sunrise;
  } else if (userLight.toLowerCase().includes("overcast") || userLight.toLowerCase().includes("cloud")) {
    lightDesc = LIGHTING.overcast;
  } else if (userLight.toLowerCase().includes("afternoon") || userLight.toLowerCase().includes("warm")) {
    lightDesc = LIGHTING.afternoon;
  }

  const cameraSpecs = `${userPOV} perspective. ${CAMERAS.lockedTripod}`;

  const keyframes = [
    {
      sceneNumber: 1,
      progressPercent: 0,
      title: "Groundbreaking & Perimeter Grading",
      description: `Empty surveyed construction plot inside ${userEnv} with yellow grade stakes, strings, and active builders starting excavation.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.construction.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.construction.builders,
        environment: `${userEnv} surrounding plot with neighboring buildings in razor-sharp background focus`,
        action: `commencing the groundbreaking excavation and precise landscape leveling of a raw dirt lot to construct ${cleanTopic}${specialText}. Workers in scuffed orange vests and yellow hard hats are actively hammering bright yellow wooden stakes, pulling neon pink string lines, and adjusting a surveying transit tripod. In the center, a yellow diesel skid-steer loader actively scoops and levels loose dry soil, raising a subtle mist of dust illuminated by the light`,
        materials: STYLES.construction.materials,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 2,
      progressPercent: 25,
      title: "Reinforced Solid Concrete Foundation Pour",
      description: `Level, thick, cured matte-grey concrete foundation matching perimeter lines, surrounded by active workers.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.construction.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.construction.builders,
        environment: `${userEnv} background matching the previous camera perspective`,
        action: `pouring and leveling the concrete foundation slab for ${cleanTopic}${specialText}. A large metal chute of a heavy concrete transit mixer truck actively deposits wet, thick grey liquid aggregate concrete into wooden timber formwork lined with a steel rebar grid. Two construction laborers wearing rubber boots use a long aluminum screed to level the surface, creating a smooth matte-grey cured concrete slab boundary`,
        materials: `wet and dry cured grey concrete aggregate, steel rebar grid mesh, raw pine formwork boards`,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 3,
      progressPercent: 50,
      title: "Skeletal Timber Framing System Rises",
      description: `Rigid vertical structural studs and heavy roof trusses erected on the cured concrete slab, outlining the building shell.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.construction.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.construction.builders,
        environment: `${userEnv} surrounding plot matching previous keyframes`,
        action: `erecting the load-bearing vertical pine wall framing studs and complex roof truss system for ${cleanTopic}${specialText}. Carpenters standing on scaffolding are actively raising vertical 2x4 studs, securing galvanized steel joiner brackets, and driving heavy construction screws with impact drivers. The skeletal frame silhouette climbs sequentially into the sky, outlining the exact physical shape of the future structure`,
        materials: STYLES.construction.materials,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 4,
      progressPercent: 75,
      title: "Waterproof Cladding & Glass Panel Sealing",
      description: `Structure fully enclosed with protective vapour barriers, cedar siding boards, and fitted double-glazed windows.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.construction.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.construction.builders,
        environment: `${userEnv} matching previous keyframes`,
        action: `sealing the weather envelope and facade of ${cleanTopic}${specialText}. Exterior walls are wrapped in tight, reflective silver weather-barrier insulation. Cladding specialists are systematically nailing premium horizontal tongue-and-groove cedar siding planks from the ground up, while roofers install dark architectural shingles. Two glass installation technicians use heavy-duty rubber suction cups to vacuum-fit massive double-glazed panoramic windows and patio sliding doors`,
        materials: `premium cedar wood cladding planks, heavy charcoal roof shingles, pristine clear double-glazed glass panes, silver weather-barrier sheets`,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 5,
      progressPercent: 100,
      title: "Completed Architectural Masterpiece with Landscaping",
      description: `The structure is fully finished, painted in matte charcoal, illuminated with warm LEDs, and surrounded by a premium landscaped garden.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.construction.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: "satisfied landscape gardeners packing up tools and sweeping concrete patio surfaces",
        environment: `${userEnv} surrounding plot fully matching previous keyframes with clean clear sky`,
        action: `the spectacular fully completed modern architectural marvel of ${cleanTopic}${specialText} standing finished. Siding is coated in elegant matte charcoal grey paint. Built-in warm-white LED soffit spotlights glow beautifully, casting soft downward pools of light onto a freshly rolled lush green lawn and concrete paver walkways. Zero construction debris remains on the clean site`,
        materials: "matte-charcoal exterior paint, premium warm LED sconces, smooth granite paver stones, vibrant green landscaping turf",
        quality: QUALITY_LOCK
      }))
    }
  ];

  const transitions = [
    {
      videoNumber: 1,
      startSceneNumber: 1,
      endSceneNumber: 2,
      title: "Ground Grading -> Concrete Pouring",
      transitionDetail: "Watch as laborers operate compact earthmovers to level the soil, laying timber boundary frames. A large concrete truck reverses into position, pouring a fluid stream of thick wet cement. Workers spread, vibrate, and float the wet concrete into a perfect level slab, curing from wet gloss to a solid matte-grey foundation.",
      soundDetail: "Heavy low-end diesel engine rumble, squelch of wet cement sliding down a steel chute, rhythmic concrete vibro-compactor rumbles, scraping of steel leveling screeds, workers calling directions, clear airy outdoor acoustics."
    },
    {
      videoNumber: 2,
      startSceneNumber: 2,
      endSceneNumber: 3,
      title: "Slab Ready -> Timber Framework Rise",
      transitionDetail: "From the flat concrete foundation, vertical wooden frame studs climb upward in rapid timelapse steps. Carpenters carry lumber, hoist roof trusses, and align joists. Pneumatic nail guns shoot fasteners sequentially with high-speed precision. Scaffolding is built around the perimeter as the skeletal shell climbs to full height.",
      soundDetail: "Sharp high-pressure pneumatic nail-gun bursts, heavy solid wood timber pieces interlocking, rhythmic hammer strikes on metal brackets, screaming whine of a miter saw slicing pine boards."
    },
    {
      videoNumber: 3,
      startSceneNumber: 3,
      endSceneNumber: 4,
      title: "Framework -> Enclosed Weatherproof Shell",
      transitionDetail: "The open timber skeleton is rapidly sealed as grey plywood sheets cover the walls. Laborers wrap the building in silver weather barrier foil. Horizontal cedar siding boards interlock in rapid upward sequences. Roof panels are covered in dark shingles. Massive clear glass window sheets slide into place with glazier suction cups, fully enclosing the building.",
      soundDetail: "High-speed whir of cordless drills driving deck screws, heavy interlocking wood clicks, rustling of foil insulation sheets, mechanical click of glass vacuum suction cups locking on glass."
    },
    {
      videoNumber: 4,
      startSceneNumber: 4,
      endSceneNumber: 5,
      title: "Sealed Envelope -> Premium Exterior Finishes",
      transitionDetail: "Sprayers coat the raw cedar in premium charcoal grey paint. Scaffolding is disassembled and removed. Landscaping workers unroll perfect rolls of green grass sod and plant shrubs around the perimeter. The site is cleaned, dirt sweeps away. At twilight, the built-in warm LED lights on the overhangs ignite in unison.",
      soundDetail: "Consistent soft hiss of high-pressure paint sprayers, rustle of heavy grass sod rolling onto soil, gentle sweeping of a broom on concrete, electrical relay clicks as warm LED spotlights ignite, evening wind rustling trees."
    }
  ].map(t => {
    // Generate cinematic image to video prompts with specific camera, speed, and motion instructions
    const videoPrompt = `Static camera fixed in one position recording a realistic construction timelapse. ${CAMERAS.lockedTripod} Starts precisely from the previous generated Scene ${t.startSceneNumber} frame. Transition movement is fully visible and physically driven: ${t.transitionDetail} on the building of ${cleanTopic}${specialText}. Secondary movement of passing clouds and sun shadows crossing the ground is highly visible. Active construction workers operate with natural high-speed physics. No frame flickering, zero surreal morphing, realistic progressive assembly, premium 4K production quality.`;
    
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

  const durationText = "Duration per Scene: 10 Seconds\nTotal Keyframes: 5\nTotal Video Transitions: 4\nAspect Ratio: 9:16\nCamera Movement: Static\nStyle: Realistic Construction Timelapse\nQuality: 4K\nMethod: Start Frame to End Frame";

  return {
    projectTitle: `${cleanTopic} Timelapse Blueprint`,
    keyframes,
    transitions,
    klingSettings: durationText,
    youtubeShortsTitle: `Satisfying Build Timelapse of ${cleanTopic}! 🏗️`,
    youtubeShortsDescription: `Watch this empty lot transform step-by-step into a premium modern ${cleanTopic} inside ${userEnv}! #construction #timelapse #shorts`,
    facebookProCaption: `Incredible stable locked-camera construction timelapse of ${cleanTopic}. From ground grading to the finished modern architectural masterpiece. Rate this realistic build! #timelapse #design #construction`,
    tiktokCaption: `Building a modern ${cleanTopic} from scratch in 40 seconds! 🏗️ Watch the satisfying layout framing to completion. #construction #satisfying #timelapse #diy #fyp`,
    instagramCaption: `The ultimate transformation. Watch this empty plot become a gorgeous ${cleanTopic} inside ${userEnv} with a 100% locked camera setup. ✨📐 #architecture #modernhome #timelapse #homedesign #building`,
    seoKeywords: `construction timelapse, satisfying building, ${cleanTopic}, DIY home frame, architecture progress, locked-off camera timelapse`,
    hashtags: `#construction #timelapse #satisfying #interiordesign #architecture #rebuild`,
    formattedOutput: ""
  };
}
