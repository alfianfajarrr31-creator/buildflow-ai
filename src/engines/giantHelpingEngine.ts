import { BuildFlowInput, BuildFlowOutput } from '../promptEngine';
import { STYLES, CAMERAS, LIGHTING, QUALITY_LOCK, buildCinematicPrompt } from '../shared/promptLibrary';

export const giantHelpingScenePlan = [
  {
    stage: "Cybernetic Terrain Scanning & Excavation",
    focus: "Heavy autonomous industrial mechs level the terrain. Quadcopter drones hover overhead, projecting glowing blue holographic scanner grids onto the flat soil."
  },
  {
    stage: "3D-Printed Graphene Composite Foundation Matrix",
    focus: "A massive automated 3D printing gantry nozzle extrudes thick grey polymer-graphene concrete layers, curing instantly under UV laser arrays."
  },
  {
    stage: "Titanium Alloy Skeleton Assembly",
    focus: "Heavy carbon-fiber frames and titanium column trusses slotted into place by heavy multi-jointed hydraulic robotic builder arms emitting bright sparks."
  },
  {
    stage: "Carbon-Fiber Panels & Smart Glass Enclosure",
    focus: "Positioning sleek smart glass sheets and carbon-fiber cladding panel sections using high-tensile smart cables suspended from robotic cranes."
  },
  {
    stage: "Completed Autonomous Cyber-Structure Masterpiece",
    focus: "A sleek modern structure with glowing neon light paths, self-cleaning metallic surfaces, and futuristic automated drones docking on landing pads."
  }
];

export function generateGiantHelpingMock(
  inputs: BuildFlowInput, 
  cleanFn: (t: string) => string, 
  soundFn: (t: string) => string, 
  enforceFn: (t: string) => string
): BuildFlowOutput {
  const userPOV = inputs.cameraPOV || 'Front view';
  const userEnv = inputs.environment || 'Urban neighborhood';
  const userLight = inputs.lightingPreset || 'Natural Daylight';
  const cleanTopic = inputs.projectTopic || "futuristic architectural build";
  const specialText = inputs.specialFeature ? `, accented with ${inputs.specialFeature}` : "";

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
      title: "Holographic Terrain Scan & Site Preparation",
      description: `Empty future building site in ${userEnv}. Heavy autonomous digging machines and hovering scanner drones project glowing neon-blue grids onto the ground.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.gianthelping.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.gianthelping.builders,
        environment: `futuristic high-tech variant of ${userEnv} with sleek clean-energy transport capsules in the background bokeh`,
        action: `commencing cybernetic topological scanning and terrain excavation to construct a futuristic ${cleanTopic}${specialText}. Heavy, zero-emission autonomous bulldozer mechs actively grade the dark-grey soil. Overhead, a synchronized swarm of hovering quadcopter drones sweeps down glowing neon-blue laser scanner telemetry grids onto the ground`,
        materials: STYLES.gianthelping.materials,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 2,
      progressPercent: 25,
      title: "3D-Printed Graphene Foundation Completed",
      description: `A perfectly smooth, dark-grey graphene composite slab with glowing diagnostic blue data tracks etched onto its surface.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.gianthelping.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.gianthelping.builders,
        environment: `futuristic high-tech variant of ${userEnv} matching previous coordinates`,
        action: `finishing the robotic layer-by-layer extrusion of a heavy graphene-composite polymer concrete foundation slab for ${cleanTopic}${specialText}. Dual 3D printing gantry heads slowly retract to the sides as the dark, glass-smooth foundation slab cures under high-intensity violet UV laser curing tubes. Embedded glowing cyan diagnostic sensor strips pulse beneath the surface`,
        materials: `dark liquid graphene composite concrete, smart fiber optic conduits, glowing UV lasers`,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 3,
      progressPercent: 50,
      title: "Titanium Structural Skeleton Rigging",
      description: `High-tensile titanium alloys and carbon fiber beams interlocking, assembled by mechanical claws with showers of orange sparks.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.gianthelping.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.gianthelping.builders,
        environment: `futuristic high-tech variant of ${userEnv} matching previous coordinates`,
        action: `assembling the load-bearing futuristic high-tensile carbon-fiber and dark titanium alloy framing trusses for ${cleanTopic}${specialText}. Huge multi-jointed hydraulic builder robots weld structural nodes in place. Sharp, brilliant electric-plasma welding arcs explode at the connection nodes, cascading showers of brilliant bright orange sparks onto the ground`,
        materials: STYLES.gianthelping.materials,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 4,
      progressPercent: 75,
      title: "Smart Cladding & Electrochromic Glass Sealing",
      description: `Self-cleaning dark titanium cladding plates and active electrochromic glass sheets enclosing the building.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.gianthelping.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: STYLES.gianthelping.builders,
        environment: `futuristic high-tech variant of ${userEnv} matching previous coordinates`,
        action: `installing smart-cladding insulation plates and sealing the exterior envelope of ${cleanTopic}${specialText}. Heavy, automated magnetic gantry cranes suspend sleek carbon-fiber facade tiles into place. Heavy mechanical suction gripper arms pick up massive sheets of dark electrochromic smart glass and fuse them into the frame, creating an airtight vacuum seal`,
        materials: `brushed titanium alloy panels, electrochromic smart glass window panes, light-absorbent polymer insulation plates`,
        quality: QUALITY_LOCK
      }))
    },
    {
      sceneNumber: 5,
      progressPercent: 100,
      title: "Completed Cybernetic Smart Architecture",
      description: `Sleek, pristine modern smart home with integrated hover-drone docking pads, glowing light paths, and lush cybernetic garden layouts.`,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        style: STYLES.gianthelping.photoStyle,
        camera: cameraSpecs,
        lighting: lightDesc,
        builders: "patrolling autonomous security drone systems hovering silently in place on a solar charger dock",
        environment: `futuristic high-tech variant of ${userEnv} matching previous coordinates with beautiful pristine clear skies`,
        action: `the completed architectural cyber-masterpiece of ${cleanTopic}${specialText} standing fully finished. Seamless matte-charcoal carbon-fiber siding lines are highlighted by thin, integrated neon-orange and blue luminescent fiber light trails glowing along the building seams. A small automated landscape drone docks on the clean rooftop pad as the garden's cyber-vegetation grows pristine`,
        materials: "brushed self-cleaning carbon-composite panels, active electrochromic glass panes, glowing cyan neon copper-wire channels",
        quality: QUALITY_LOCK
      }))
    }
  ];

  const transitions = [
    {
      videoNumber: 1,
      startSceneNumber: 1,
      endSceneNumber: 2,
      title: "Cyber Scan -> Graphene Foundation Extrusion",
      transitionDetail: "Holographic guides scan the terrain rapidly. Large automated 3D printing gantry nozzles glide back and forth, extruding thick, structured ribbons of liquid grey polymer-graphene material which solidify instantly under integrated high-intensity ultraviolet curing lamps.",
      soundDetail: "High-tech ultrasonic pulses, low magnetic hums of 3D printers gliding on rails, mechanical whir of hydraulic nozzle adjusters, sudden hiss of gas cooling systems."
    },
    {
      videoNumber: 2,
      startSceneNumber: 2,
      endSceneNumber: 3,
      title: "Foundation Slab -> Titanium Column Assembly",
      transitionDetail: "Heavy autonomous mechanical crane rigs lift massive pre-engineered titanium structural steel frames. Hydraulic welding arms extend out, grabbing columns and interlocking them with high precision, showering brilliant bright orange sparks across the camera frame.",
      soundDetail: "Heavy pneumatic piston releases, loud crackle of electric plasma welding arcs, metallic industrial thuds of titanium locking joints, electric motor winding whines."
    },
    {
      videoNumber: 3,
      startSceneNumber: 3,
      endSceneNumber: 4,
      title: "Titanium Frame -> Smart Panel Enclosure",
      transitionDetail: "Robotic gantry cranes slide carbon fiber cladding panels into position. Suction robotic arms pick up massive, dark electrochromic smart glass window plates and lock them into frames. A blue neon sealant laser outlines every single border to make it fully airtight.",
      soundDetail: "Heavy industrial vacuum suction seals activating, robotic joints clicking into locked sockets, high-pitched electronic lasers scanning, magnetic coupler snaps."
    },
    {
      videoNumber: 4,
      startSceneNumber: 4,
      endSceneNumber: 5,
      title: "Sealed Structure -> Autonomous Cyber Finish",
      transitionDetail: "Automated spray arms apply self-cleaning charcoal paint coating. Scaffolding structures fold back into the ground. Landscape drones unroll vibrant synthetic green lawns. Neon-LED conduits along the trim lines click on with high-tech orange and blue illumination.",
      soundDetail: "Uniform hiss of high-pressure smart paints, cybernetic lawn rollers humming, crisp digital power grids switching online, quiet electric cooling fans."
    }
  ].map(t => {
    const videoPrompt = `Static camera fixed in one position recording a realistic construction timelapse. ${CAMERAS.lockedTripod} Starts precisely from the previous generated Scene ${t.startSceneNumber} frame. Transition movement is fully visible and mechanically driven: ${t.transitionDetail} on the futuristic build of ${cleanTopic}${specialText}. Futuristic autonomous drone-mech construction aesthetic. Passing light trails and flying clouds speed up overhead. Highly consistent geometric assemblies, no surreal morphs, 4K high-tech footage.`;
    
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

  const durationText = "Duration per Scene: 10 Seconds\nTotal Keyframes: 5\nTotal Video Transitions: 4\nAspect Ratio: 9:16\nCamera Movement: Static\nStyle: Futuristic Automated Timelapse\nQuality: 4K\nMethod: Start Frame to End Frame";

  return {
    projectTitle: `Giant Helping: ${cleanTopic} Cyber-Timelapse Blueprint`,
    keyframes,
    transitions,
    klingSettings: durationText,
    youtubeShortsTitle: `Insane Futuristic Mech Build of ${cleanTopic}! 🤖`,
    youtubeShortsDescription: `Watch autonomous mechs and laser-guided drones build a complex high-tech ${cleanTopic} in a stabilized modern timelapse! #scifi #robotics #timelapse`,
    facebookProCaption: `The future of architecture: Stable drone-perspective timelapse of ${cleanTopic} assembled fully by heavy hydraulic mechs and 3D graphene printers. Absolute realism. #futurehouse #technology #timelapse`,
    tiktokCaption: `Sci-fi robotic construction is here! 🤖 Watch autonomous spider-mechs and hover-drones print a futuristic ${cleanTopic}. #cyberpunk #robotics #scifi #architect #futuretech`,
    instagramCaption: `Welcome to the future. ⚡ A stunning locked-camera look at how heavy industrial mechs and lasers assemble this ${cleanTopic} autonomously. 🚀📐 #cyberpunkcity #roboticart #futurearchitecture #technews #synthwave`,
    seoKeywords: `robotic construction, futuristic building, cyber timelapse, 3D printed house, autonomous mechs, sci-fi architecture`,
    hashtags: `#scifi #cyberpunk #futurehouse #robotics #technology #timelapse`,
    formattedOutput: ""
  };
}
