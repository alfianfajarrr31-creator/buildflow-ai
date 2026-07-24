import { BuildFlowInput, BuildFlowOutput } from '../promptEngine';
import { STYLES, CAMERAS, LIGHTING, QUALITY_LOCK, NEGATIVE_PROMPTS, ENVIRONMENTS, MOTIONS, buildCinematicPrompt } from '../shared/promptLibrary';

export const giantHelpingScenePlan = [
  {
    stage: "Giant Hand Clearing & Micro-Surveying",
    focus: "Tiny workers setting out miniature yellow lines. A gigantic, highly realistic human hand gently lifting a heavy grey stone out of the dirt lot."
  },
  {
    stage: "Formwork Assembly & Giant Finger Leveling",
    focus: "Tiny builders assembling timber boundaries. A giant thumb gently pressing down on the dirt floor to pack the earth perfectly flat."
  },
  {
    stage: "Structural Truss Hoisting & Giant Hand Balance",
    focus: "Tiny carpenters hoisting wooden rafters. A massive, warm-toned human index finger gently supporting the central apex frame so workers can screw it secure."
  },
  {
    stage: "Roof Sealing & Giant Palm Pressing",
    focus: "Tiny roofers aligning individual dark tiles. A huge human hand gently flat-pressing the roof weatherproofing membrane with precise, satisfying contact."
  },
  {
    stage: "Completed Hand-Built Micro Masterpiece",
    focus: "A gorgeous completed structure. The giant hand rests next to it on the soil, with a tiny worker high-fiving the tip of the giant index finger in a heartwarming pose."
  }
];

type GiantCategory = 'infrastructure' | 'rescue' | 'ancient' | 'delicate' | 'general';

function detectGiantCategory(topic: string): GiantCategory {
  const t = topic.toLowerCase();
  if (t.includes('bridge') || t.includes('wind') || t.includes('turbine') || t.includes('dam') || t.includes('highway') || t.includes('infrastructure') || t.includes('cable') || t.includes('tower') || t.includes('viaduct')) {
    return 'infrastructure';
  }
  if (t.includes('rescue') || t.includes('landslide') || t.includes('block') || t.includes('clear') || t.includes('boulder') || t.includes('disaster') || t.includes('truck') || t.includes('accident') || t.includes('rubble') || t.includes('trapped')) {
    return 'rescue';
  }
  if (t.includes('ancient') || t.includes('temple') || t.includes('ruin') || t.includes('monument') || t.includes('stone') || t.includes('obelisk') || t.includes('pyramid') || t.includes('greece') || t.includes('roman') || t.includes('archaeology')) {
    return 'ancient';
  }
  if (t.includes('delicate') || t.includes('watch') || t.includes('jewelry') || t.includes('electronic') || t.includes('circuit') || t.includes('gem') || t.includes('precision') || t.includes('microchip') || t.includes('soldering')) {
    return 'delicate';
  }
  return 'general';
}

// Highly realistic human skin, subsurface scattering, and fingernail details
const SKIN_DETAILS = [
  "highly detailed realistic skin pores, fine hand hairs, natural palm creases, clean fingernails, with rich sub-surface scattering warm skin tones",
  "anatomically perfect human hand details, distinct skin cell patterns, microscopic joint folds at the finger knuckles, showing realistic flesh deformation on contact",
  "soft warm-toned human palm, natural skin ridges, translucent pink fingernails, displaying highly realistic physical friction and material contact lines",
  "real human hand skin texture, subtle fingernail lunulae, delicate hand hair follicles, showcasing flawless Hollywood VFX integration and scale realism"
];

// Believable scale physics and flesh deformation details
const INTERACTION_PHYSICS = [
  "casting a soft, realistic contact shadow beneath the giant fingers onto the soil/gravel bed",
  "creating micro skin-pressure wrinkles where the hand makes contact with the hard scale materials",
  "showing realistic weight-driven flesh compression and accurate ground-touch physics",
  "revealing perfect spatial scale contrast, showing gentle and emotional cooperation between giant skin and micro structures"
];

// Highly diverse micro-worker figures and actions
const COOPERATIVE_WORKERS = [
  "tiny 1:87 scale real-world construction worker figurines wearing neon-orange vests and yellow hard hats, looking up in collaborative focus",
  "microscopic lifelike workers in dynamic poses holding micro tools, actively communicating with the giant hand via hand gestures",
  "tiny micro-carpenters climbing microscopic copper wire ladders, working in unison with the giant fingers",
  "micro-engineers in protective yellow hard hats surveying the site, pointing up at the massive cooperative hand in gratitude"
];

// Descriptive camera angles specifically designed for macro scale helper hand
const GIANT_CAMERAS = [
  "Extreme macro lens perspective, captured on Arri Alexa Mini LF, high-fidelity focus on the giant fingertip interactions.",
  "Fixed tripod low-angle camera, looking upward to emphasize the grand celestial scale of the descending giant hand.",
  "Cinematic isometric macro camera, capturing high-precision contact lines and creamy background depth.",
  "Locked camera from a dynamic 45-degree angle, framing the colossal hand cooperating with micro figurines.",
  "Static eye-level telephoto shot, focusing on the beautiful scale contrast of the hand and the miniature model."
];

// Heartwarming endings to prevent repetition
const ENDING_DETAILS = [
  "The giant hand rests next to the finished cottage on the soil, with a tiny scale worker high-fiving the giant fingertip in a heartwarming pose.",
  "A tiny micro-surveyor figurine stands tall on the giant hand's thumbnail, looking through a microscopic transit level toward the completed model.",
  "Micro workers stand in a line on the road asphalt, waving their arms up at the giant index finger tip in a heartwarming gesture of gratitude.",
  "At the edge of the giant hand's thumbnail, a tiny micro-archaeologist figurine stands tall, high-fiving the giant nail under golden sunrise rays."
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
  const cleanTopic = inputs.projectTopic || "delicate custom building";
  const specialText = inputs.specialFeature ? `, accented with ${inputs.specialFeature}` : "";

  const category = detectGiantCategory(cleanTopic);

  // We use pseudo-randomness combined with Math.random() to prevent repetitive storyboards!
  const randomVal = Math.random();
  const selectedSkin = SKIN_DETAILS[Math.floor(randomVal * SKIN_DETAILS.length)];
  const selectedPhysics = INTERACTION_PHYSICS[Math.floor(randomVal * INTERACTION_PHYSICS.length)];
  const selectedWorkers = COOPERATIVE_WORKERS[Math.floor(randomVal * COOPERATIVE_WORKERS.length)];
  const selectedCamera = GIANT_CAMERAS[Math.floor(randomVal * GIANT_CAMERAS.length)];
  const selectedEnding = ENDING_DETAILS[Math.floor(randomVal * ENDING_DETAILS.length)];

  let lightDesc = LIGHTING.daylight;
  if (userLight.toLowerCase().includes("sunrise") || userLight.toLowerCase().includes("golden")) {
    lightDesc = LIGHTING.sunrise;
  } else if (userLight.toLowerCase().includes("overcast") || userLight.toLowerCase().includes("cloud")) {
    lightDesc = LIGHTING.overcast;
  } else if (userLight.toLowerCase().includes("afternoon") || userLight.toLowerCase().includes("warm")) {
    lightDesc = LIGHTING.afternoon;
  }

  const cameraSpecs = `${userPOV} perspective. ${selectedCamera}`;

  const keyframes: any[] = [];

  const domainKnowledge: Record<GiantCategory, { title: string; desc: string; subject: string; materials: string; action: string; interaction: string; physics: string; atmosphere: string; }[]> = {
    infrastructure: [
      {
        title: "Pinching the Broken Cable End",
        desc: "A broken miniature suspension bridge hangs loosely over a clay gorge. A giant human hand enters, gently pinching the frayed steel cable end.",
        subject: `A frayed miniature 1:87 scale steel cable hanging loosely from a scale model bridge tower, prepared for cooperative repair of ${cleanTopic}${specialText}.`,
        materials: `coarse dark modeling clay gorge, frayed silver wire strands, miniature yellow warning signs, tiny plastic traffic cones, and ${selectedSkin}.`,
        action: "A gigantic, hyper-realistic human thumb and index finger enter the frame, gently pinching the micro steel cable end.",
        interaction: `The giant fingers grip the cable securely, while ${selectedWorkers} align boundary pegs on the bridge tower ledge below.`,
        physics: `Rigid-body tension friction: the giant fingertips compress slightly where they clamp the rigid cable, ${selectedPhysics}.`,
        atmosphere: "Volumetric morning air with tiny rising dust particles catching the solar rays, creating rich scale contrast depth."
      },
      {
        title: "Tensioning the Main Cable Anchor",
        desc: "The giant hand uses its massive fingers to pull the micro steel cable taut, aligning it into a tiny pre-cast anchor block.",
        subject: `The main bridge suspension cable being pulled taut and aligned into a miniature pre-cast anchor block for ${cleanTopic}${specialText}.`,
        materials: `weathered grey plaster anchor block, microscopic steel bolts, hair-thin steel wires, tiny metal structural brackets, and ${selectedSkin}.`,
        action: "The giant human hand pulls the cable horizontally, using its massive strength to tension the line across the river span.",
        interaction: `The giant palm hovers steadily, maintaining a constant tension, while micro-workers stand on the anchor block holding mini wrenches, preparing to lock the bolts.`,
        physics: `Tensile vector mechanics: the cable runs absolutely straight under tension, casting a thin, sharp shadow on the plaster wall, ${selectedPhysics}.`,
        atmosphere: "Diffused studio light, with fine plaster dust particles caught in the narrow focal pane."
      },
      {
        title: "Stabilizing the Bridge Central Deck Frame",
        desc: "The giant hand uses a single index finger to support the central bridge deck, while micro-workers bolt truss supports.",
        subject: `A delicate skeletal structural bridge deck truss being bolted and stabilized for ${cleanTopic}${specialText}.`,
        materials: `fine-grain dry balsa wood trusses, silver galvanized micro-brackets, tiny steel pins, weathered copper scaffolding, and ${selectedSkin}.`,
        action: "A gigantic real human index finger rests gently beneath the central apex of the bridge deck frame, supporting its scale weight.",
        interaction: `The giant finger keeps the balsa deck perfectly level and static, while micro-carpenters climb wire ladders to screw the girder joints tight.`,
        physics: `Structural equilibrium physics: the fragile balsa-wood bridge deck rests on the warm-toned finger skin, ${selectedPhysics}.`,
        atmosphere: "Crisp morning air, with tiny balsa wood shavings drifting in the background bokeh."
      },
      {
        title: "Lowering the Modular Deck Panel",
        desc: "The giant hand gently lowers a pre-assembled modular roadway section flatly onto the suspension hangers with pinpoint accuracy.",
        subject: `A modular pre-assembled grey plastic road deck panel being lowered flatly onto the bridge suspension hangers of ${cleanTopic}${specialText}.`,
        materials: `smooth grey plastic roadway, black micro-rubber joints, chrome guardrails, and ${selectedSkin} on the giant palm.`,
        action: "The giant hand uses its massive fingers to carry and lower a modular roadway panel, positioning it flush onto the steel hangers.",
        interaction: `Micro-workers stand on the adjacent bridge deck segment, waving yellow warning flags to guide the massive, slow-moving hand.`,
        physics: `Satisfying friction fitment: the modular deck panel slides plumb into place, meeting the adjacent panels with zero gap, ${selectedPhysics}.`,
        atmosphere: "High-gloss afternoon daylight, displaying brilliant sun glints reflecting off the smooth grey roadway panel."
      },
      {
        title: "Restored Bridge with Thumbnail Surveyor",
        desc: "The restored mini suspension bridge stands rock-solid. A micro-surveyor figurine stands on the giant hand's thumbnail.",
        subject: `The completed, fully restored 1:87 scale suspension bridge of ${cleanTopic}${specialText} spanning the gorge.`,
        materials: `painted matte grey steel pylons, clean black paved roadway, bright green moss banks, and ${selectedSkin} on a resting giant hand.`,
        action: "The giant hand rests peacefully and flatly on the grass cliff bank next to the completed scale bridge.",
        interaction: `A tiny micro-surveyor figurine stands tall on the giant hand's thumbnail, looking through a microscopic transit level toward the bridge in a heartwarming pose.`,
        physics: `Solid mechanical rest: the massive hand sits relaxed, compressing the soft moss bed, ${selectedPhysics}.`,
        atmosphere: "Deep, cozy twilight studio lighting, with a beautiful amber glow reflecting off the river and the giant hand's skin."
      }
    ],
    rescue: [
      {
        title: "Pinching the Blockade Pebble",
        desc: "A landslide of jagged granite pebbles blocks a miniature mountain road. The giant hand enters, pinching a heavy blocking boulder.",
        subject: `A blocked 1:87 scale mountain road diorama requiring emergency clearing for the project of ${cleanTopic}${specialText}.`,
        materials: `jagged grey granite pebbles, loose crumbling dirt loam, miniature plastic guardrails, tiny red emergency signs, and ${selectedSkin}.`,
        action: "A gigantic, hyper-realistic human thumb and index finger enter the frame, pinching a heavy granite pebble blocking the road.",
        interaction: `The giant fingertips grip the rough stone, while ${selectedWorkers} stand on the road below behind safety barriers, looking up.`,
        physics: `Friction-driven lift: the finger skin conforms to the rough granite grooves, ${selectedPhysics}.`,
        atmosphere: "Volumetric afternoon light with fine soil dust rising from the rock slide bed."
      },
      {
        title: "Pebble Clearing & Path Sweep",
        desc: "The giant hand lifts away blocking stones pebble-by-pebble, clearing the miniature road.",
        subject: `The landslide blockade rocks being removed piece-by-piece from the miniature mountain road of ${cleanTopic}${specialText}.`,
        materials: `rough grey granite stones, dark potting soil, clean asphalt road bed, scuffed orange plastic cones, and ${selectedSkin}.`,
        action: "The giant hand lifts a heavy granite pebble high into the air, clearing the road path sequentially.",
        interaction: `The giant hand removes the pebbles one-by-one, while micro-workers operate a miniature bulldozer to push remaining fine dirt.`,
        physics: `Massive earth displacement: a tiny pebble falls back, bouncing off the road guardrail with realistic scale-gravity physics, ${selectedPhysics}.`,
        atmosphere: "High-contrast studio spotlighting, highlighting the rough limestone textures and skin folds."
      },
      {
        title: "Palm Grader Soil Sweeping",
        desc: "The side of the giant palm sweeps across the road surface like a massive grader, pushing loose dirt off the cliff.",
        subject: `Cleaning loose dirt debris off the miniature road surface for ${cleanTopic}${specialText}.`,
        materials: `fine brown sandy loam, black asphalt roadway, yellow painted center stripes, textured palm skin folds of ${selectedSkin}.`,
        action: "The side of the giant human palm sweeps slowly across the road asphalt, acting as a massive grader blade.",
        interaction: `The giant palm pushes a wave of loose dirt and micro-pebbles over the cliff edge, while micro-workers watch from a safe distance.`,
        physics: `Friction contact sweeping: the hand skin pushes the dirt flat, leaving a clean, swept asphalt surface behind, ${selectedPhysics}.`,
        atmosphere: "Crisp midday light, displaying tiny dust particles suspended in the air near the cliff edge."
      },
      {
        title: "Cupping the Trapped Micro Truck",
        desc: "The giant hand gently cups and lifts a trapped miniature truck, setting it down safely onto stable paved ground.",
        subject: `A trapped 1:87 scale yellow plastic dump truck being rescued and lifted for ${cleanTopic}${specialText}.`,
        materials: `scuffed yellow model plastic, tiny black rubber wheels, soft palm skin cup of ${selectedSkin}, fine sand particles.`,
        action: "The giant human hand gently cups its palm beneath the trapped micro truck, lifting it slowly off the landslide debris.",
        interaction: `The micro truck rests safely inside the giant hand cup, while a tiny driver figurine waves his arm out of the cab window.`,
        physics: `Safe load transfer: the toy truck sits stable in the palm depression, showing realistic skin-cradling, ${selectedPhysics}.`,
        atmosphere: "Soft morning sunbeams, casting cozy light over the yellow toy cab and the giant hand."
      },
      {
        title: "Cleared Mountain Road and Hero's Wave",
        desc: "The mountain road is fully cleared and safe. Micro workers stand on the clean asphalt, waving up at the giant index finger.",
        subject: `The fully cleared, pristine 1:87 scale mountain road diorama of ${cleanTopic}${specialText}.`,
        materials: `clean black paved road, green moss grass shoulders, polished plastic barriers, highly detailed skin of ${selectedSkin} on a giant index finger.`,
        action: "The giant hand rests relaxed on the dirt shoulder next to the road, with its index finger pointing up slightly.",
        interaction: `Micro workers stand in a line on the asphalt, waving up at the giant index finger tip in a heartwarming gesture of gratitude.`,
        physics: `Satisfying rest: the heavy hand presses the gravel dirt shoulder flat, ${selectedPhysics}.`,
        atmosphere: "Warm twilight sunset glow, creating a beautiful orange-to-purple gradient across the clean roadway."
      }
    ],
    ancient: [
      {
        title: "Placing the Giant Foundation Sandstone",
        desc: "An ancient miniature ruins plot. The giant hand gently places a massive, hand-carved micro-sandstone block onto the ground.",
        subject: `An ancient miniature 1:87 scale temple ruins plot prepared for the restoration of ${cleanTopic}${specialText}.`,
        materials: `textured yellow sandstone blocks, dry yellow sand, miniature broken ceramic urns, tiny wooden scaffolding, and ${selectedSkin}.`,
        action: "A gigantic, hyper-realistic human hand gently places a massive, hand-carved sandstone block onto the sandy base.",
        interaction: `The giant fingers slide the heavy stone block down, while ${selectedWorkers} align wooden guide poles in the sand.`,
        physics: `Massive contact friction: the stone block presses into the fine sand, displacing tiny sand grains realistically, ${selectedPhysics}.`,
        atmosphere: "Dry, dusty desert air, with fine sand particles catching the direct solar rays."
      },
      {
        title: "Nudging the Ancient Pillar Straight",
        desc: "The giant index finger presses down on a misaligned stone wall, nudging a miniature granite pillar straight.",
        subject: `A misaligned 1:87 scale granite pillar being adjusted for the ancient temple of ${cleanTopic}${specialText}.`,
        materials: `weathered grey granite pillar, cracked plaster carvings, dry desert sand, highly textured finger skin of ${selectedSkin}.`,
        action: "A giant human index finger gently presses against the side of a leaning granite pillar, nudging it plumb.",
        interaction: `The giant finger applies precise, slow pressure, while a micro-engineer checks alignment with a plumb-bob tool.`,
        physics: `Incremental rotation adjustment: the granite pillar rotates slightly in its socket, settling into vertical plumb, ${selectedPhysics}.`,
        atmosphere: "High-contrast studio spotlighting, casting a long pillar shadow across the dry sand."
      },
      {
        title: "Balancing the Stone Column Lintel",
        desc: "The giant hand carefully hoists and positions a heavy stone lintel across two columns, holding it in perfect balance.",
        subject: `A heavy weathered stone lintel slab being positioned across ancient pillars for ${cleanTopic}${specialText}.`,
        materials: `aged sandstone columns, carved stone lintel slab, micro hemp ropes, tiny wooden scaffolding frames, and ${selectedSkin}.`,
        action: "The giant hand carefully holds a heavy stone lintel across the tops of two columns, maintaining absolute equilibrium.",
        interaction: `The giant fingers support the lintel's weight, while micro-masons climb ladders to pack micro mortar paste into the joints.`,
        physics: `Balanced load-bearing: the lintel rests flush on the columns, its heavy weight supported steadily by the giant hand, ${selectedPhysics}.`,
        atmosphere: "Volumetric midday sun, casting crisp, sharp column shadows onto the stone floor tiles."
      },
      {
        title: "Dabbing Mortar on the Cracked Frieze",
        desc: "The giant index finger dabs a microscopic drop of grey mortar adhesive to secure a cracked decorative frieze stone.",
        subject: `Dabbing micro adhesive mortar to repair a cracked stone frieze carving of ${cleanTopic}${specialText}.`,
        materials: `fine grey liquid cement adhesive, detailed sandstone frieze, microscopic relief carvings, wet skin textures of ${selectedSkin}.`,
        action: "A giant human index finger dabs a microscopic droplet of grey mortar paste onto a hairline crack in the frieze stone.",
        interaction: `The giant finger presses the crack closed, while tiny workers clean the squeezed-out mortar with micro sponges.`,
        physics: `Capillary adhesive compression: the viscous grey mortar fills the crack crevices, sealing the stone fragments flush, ${selectedPhysics}.`,
        atmosphere: "Warm, atmospheric late afternoon sun, highlighting the fine carving details on the sandstone."
      },
      {
        title: "Restored Ancient Temple and Thumbnail High-Five",
        desc: "The ancient temple stands restored and majestic. A tiny archaeologist figurine high-fives the giant thumbnail.",
        subject: `The fully restored, majestic 1:87 scale ancient temple monument of ${cleanTopic}${specialText}.`,
        materials: `restored yellow sandstone columns, golden desert sand, micro green moss, clean thumbnail skin of ${selectedSkin}.`,
        action: "The giant hand rests relaxed and flat on the warm desert sand next to the completed ancient temple model.",
        interaction: `At the edge of the giant hand's thumbnail, a tiny micro-archaeologist figurine stands tall, high-fiving the giant nail.`,
        physics: `Friction-balanced rest: the heavy hand sits relaxed, creating a shallow depression in the dry yellow sand, ${selectedPhysics}.`,
        atmosphere: "Breathtaking golden hour sunrise lighting, casting rich amber rays across the ancient pillars."
      }
    ],
    delicate: [
      {
        title: "Microchip Board Alignment Placement",
        desc: "The giant hand gently lowers a microscopic green circuit board with sub-millimeter precision.",
        subject: `A microscopic 1:87 scale green silicon printed circuit board being aligned onto a metal microplate for ${cleanTopic}${specialText}.`,
        materials: `green glass-epoxy board, hair-thin gold wiring traces, microscopic silver resistors, and ${selectedSkin}.`,
        action: "A gigantic human thumb and index finger gently hold the edges of a microchip board, lowering it onto the slot pins.",
        interaction: `The giant fingers hold the chip steady, while ${selectedWorkers} stand below with microscopic solder spools.`,
        physics: `Pristine coordinate friction: the chip slides vertically into slot brackets, compressing micro contact springs, ${selectedPhysics}.`,
        atmosphere: "Ultra-clean high-tech laboratory air, with subtle white spotlight reflections off the silicon."
      },
      {
        title: "Micro Capacitor Steady Hold",
        desc: "The giant index finger holds a hair-thin capacitor steady while micro-technicians solder the base connection.",
        subject: `A microscopic black cylinder capacitor being held perpendicular on a motherboard for ${cleanTopic}${specialText}.`,
        materials: `black plastic cylinder, two copper hair-wires, wet grey liquid solder paste, heated copper iron tips, and ${selectedSkin}.`,
        action: "The tip of the giant human index finger presses gently on the top of the capacitor, maintaining perfect vertical balance.",
        interaction: "The giant finger keeps the component static, while micro-technicians apply heat, fusing the wire pins with silver solder.",
        physics: "Frictional stabilization physics: the capacitor stays perfectly plumb under the giant fingertip pressure, showing zero side flex, " + selectedPhysics + ".",
        atmosphere: "Subtle silver solder smoke wisps drifting upwards, catching the bright lens glare."
      },
      {
        title: "Lowering the Delicate Glass Protective Dome",
        desc: "The giant hand gently carries and lowers a fragile glass cover dome over the completed clock mechanism.",
        subject: `A fragile crystal-clear glass cover dome being lowered over the delicate miniature clockwork mechanism of ${cleanTopic}${specialText}.`,
        materials: `polished clear glass dome, circular brass base ring, fine steel gear wheels, and ${selectedSkin} of the giant palm.`,
        action: "The giant hand cradles the fragile glass dome, slowly descending it to rest on the circular brass base plate.",
        interaction: "A line of micro-technicians stand on the brass border, waving green flags to guide the slow-moving glass dome rim.",
        physics: "Perfect slide fitment: the glass dome rim slides plumb into the circular brass groove, sealing the gears from air dust, " + selectedPhysics + ".",
        atmosphere: "Stunning specular reflections of the studio lights tracing around the curved glass dome surfaces."
      },
      {
        title: "Fingernail Gear Tooth Alignment Adjustment",
        desc: "A giant fingernail edge gently nudges a misaligned gold gear wheel tooth into the escapement gear slot.",
        subject: `A microscopic gold escapement wheel tooth being aligned for the mechanical watch core of ${cleanTopic}${specialText}.`,
        materials: `gold gear wheels, blue-steel hairspring spiral, microscopic sapphire jewel bearings, and the detailed nail of ${selectedSkin}.`,
        action: "The precise edge of the giant index finger's clean nail gently nudges a misaligned gear tooth to interlock.",
        interaction: "The nail applies a fraction of a millimeter of sliding force, engaging the tooth with the escapement pallet.",
        physics: "Frictionless micro rotational pivot: the gold gear turns slightly, locking its teeth with a satisfying mechanical snap, " + selectedPhysics + ".",
        atmosphere: "Crisp white spot illumination, showcasing high specular reflection off the polished gear facets."
      },
      {
        title: "Completed Delicate Masterpiece & Technician High-Five",
        desc: "The delicate assembly is complete and active. A tiny technician figurine high-fives the giant pinky fingertip.",
        subject: `The finished, fully functional and glowing high-tech mechanical core diorama of ${cleanTopic}${specialText}.`,
        materials: `glowing copper-wire filaments, silver solder joints, clear glass dome, clean nail skin of ${selectedSkin}.`,
        action: "The giant hand rests relaxed and open on the desk surface next to the glowing micro assembly.",
        interaction: `At the tip of the giant hand's pinky finger, a tiny scale technician figurine stands tall on a brass gear, high-fiving the giant fingertip in a heartwarming pose.`,
        physics: `Satisfying mechanical rest: the hand rests relaxed, compressing the soft velvet work pad, ${selectedPhysics}.`,
        atmosphere: "Deeply heartwarming twilight atmosphere, with a soft amber glow radiating from the clockwork gears."
      }
    ],
    general: [
      {
        title: "Giant Hand Clearing the Site",
        desc: "Empty miniature clay ground plot inside the environment. A gigantic, hyper-realistic human hand gently lifts a heavy granite pebble out of the way.",
        subject: `An empty 1:87 scale miniature earth plot prepared for the construction of ${cleanTopic}${specialText}.`,
        materials: `${selectedSkin}, damp potting soil, raw granite pebbles, neon layout lines.`,
        action: "A gigantic, warm-toned real human hand gently pinches and lifts a massive grey granite stone from the center of the plot.",
        interaction: `The massive thumb and index finger securely grip the stone, while ${selectedWorkers} look up in cooperation.`,
        physics: `Friction-driven weight physics: the heavy granite stone causes realistic pressure wrinkles on the giant fingertips, ${selectedPhysics}.`,
        atmosphere: "Volumetric warm atmosphere with fine soil dust catching the light, rich organic depth of field."
      },
      {
        title: "Hand-Smoothed Earth & Foundation Mold",
        desc: "A level, packed clay foundation mold with tiny wood borders. A giant human index finger gently taps the clay flat.",
        subject: `A level, packed clay foundation bed within miniature balsa-wood formwork boundaries for ${cleanTopic}${specialText}.`,
        materials: `smooth packed damp clay soil, realistic finger skin ridges of ${selectedSkin}, raw balsa-wood formwork dividers.`,
        action: "A massive human thumb flatly presses and compacts the clay earth, smoothing out a perfect level foundation pad.",
        interaction: "The giant thumb applies gentle downward pressure, while micro workers stand on the formwork perimeter holding miniature steel trowels.",
        physics: `Mass compression physics: the damp clay deforms slightly around the giant thumb, creating a perfectly flat, compacted surface, ${selectedPhysics}.`,
        atmosphere: "Clear studio spotlighting, highlighting the fine texture alignment on the smoothed soil bed."
      },
      {
        title: "Giant Finger Balancing the Truss Rafters",
        desc: "Tiny carpenters hoisting skeletal wooden framework studs, stabilized by a giant index finger resting gently at the peak.",
        subject: `An intricate balsa wood skeletal structural frame rising from the compacted foundation for ${cleanTopic}${specialText}.`,
        materials: `lightweight dry balsa wood beams, highly textured skin of ${selectedSkin} on the index finger tip, silver galvanized tiny metal brackets.`,
        action: "Tiny, believable carpenters climb microscopic wire ladders, while a gigantic human index finger gently supports the central apex of the wood frame.",
        interaction: "The giant fingertip rests lightly against the timber ridge board, keeping the skeleton perfectly stable as the micro carpenters drive tiny screws.",
        physics: `Structural balance physics: the toothpick frame remains absolutely rigid under the steady, warm-toned physical support, ${selectedPhysics}.`,
        atmosphere: "Volumetric ambient atmosphere with tiny sawdust particles illuminated in the narrow focal pane."
      },
      {
        title: "Siding Sealed under Giant Palm Pressure",
        desc: "Structure enclosed with micro cedar siding. A huge human hand gently flat-presses the roof cladding membrane down.",
        subject: `The fully enclosed micro structural siding and roof membrane of ${cleanTopic}${specialText} undergoing manual sealing.`,
        materials: `smooth balsa cladding panels, thin charcoal grey roof paper membrane, highly detailed skin ridges and lines on the massive human palm of ${selectedSkin}.`,
        action: "A huge real human hand gently presses and sweeps its palm flat across the roof, smoothing the protective membrane down.",
        interaction: "The giant palm makes complete, satisfying friction contact with the sloped roof, while tiny workers nail siding panels on the walls below.",
        physics: `Friction-based contact physics: the paper membrane flattens completely under the giant hand's sweeping motion, smoothing out all micro air bubbles, ${selectedPhysics}.`,
        atmosphere: "Warm, ambient late afternoon lighting casting long, soft shadows of the massive hand across the entire building."
      },
      {
        title: "Completed Miniature Masterpiece with High-Five",
        desc: "The structure is fully finished. The giant hand rests next to it, with a tiny scale worker high-fiving the giant fingertip.",
        subject: `The breathtaking, fully completed and hand-painted 1:87 scale model of ${cleanTopic}${specialText} standing finished on damp soil.`,
        materials: `smooth matte-painted wood siding, glowing micro-LED lights, rich green sponge moss landscaping, highly detailed realistic finger skin of ${selectedSkin}.`,
        action: "A gigantic real human hand rests flatly and peacefully on the soil next to the cottage in a relaxed gesture.",
        interaction: `At the tip of the giant index finger, a tiny micro-sized construction worker stands tall on a small pebble, high-fiving the giant fingertip, matching ${selectedEnding}.`,
        physics: `Satisfying structural rest: the giant hand and finished micro-house rest on the terrain with absolute ground contact, ${selectedPhysics}.`,
        atmosphere: "Deeply heartwarming and emotional atmosphere, soft warm glow radiating from the windows, flawless color gradient."
      }
    ]
  };

  const steps = domainKnowledge[category] || domainKnowledge.general;

  for (let sceneNum = 1; sceneNum <= 5; sceneNum++) {
    const progress = (sceneNum - 1) * 25;
    const stepData = steps[sceneNum - 1];

    keyframes.push({
      sceneNumber: sceneNum,
      progressPercent: progress,
      title: stepData.title,
      description: stepData.desc,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        identityLock: "Elite high-contrast cinematic macro photography, capturing dramatic scale contrast, shot on Arri Alexa Mini LF, high-fidelity sub-surface scattering, Hollywood VFX quality.",
        subjectLock: stepData.subject,
        environmentLock: `A highly detailed, realistic, and spatially stable 1:87 scale diorama landscape of ${userEnv} on damp potting soil with micro weeds.`,
        scaleLock: "Extreme scale contrast: a giant, anatomically correct human hand with realistic skin textures interacts with microscopic, 1:87 scale human figures.",
        materialLock: stepData.materials,
        action: stepData.action,
        interaction: stepData.interaction,
        camera: cameraSpecs,
        motion: sceneNum === 5 
          ? "Completely finished static shot. Deep stillness with warm twilight ambient illumination." 
          : MOTIONS.handAssembly,
        lighting: lightDesc,
        atmosphere: stepData.atmosphere,
        physics: stepData.physics,
        qualityLock: QUALITY_LOCK,
        negativePrompt: NEGATIVE_PROMPTS.image
      }))
    });
  }

  // Transitions with custom VFX timeline logic
  const transitions = [
    {
      videoNumber: 1,
      startSceneNumber: 1,
      endSceneNumber: 2,
      title: steps[0].title + " → " + steps[1].title,
      transitionDetail: category === 'infrastructure'
        ? "Watch as the giant human hand slowly lifts away heavy pebbles and debris. Tiny workers run in with warning signs. The giant index finger and thumb gently pinch the micro suspension steel cable end, clamping it secure."
        : category === 'rescue'
        ? "The giant thumb and index finger slowly descend. The fingers securely pinch and lift a massive grey granite pebble from the road. Dirt crumbs fall from the rock surface under gravity as the pebble rises."
        : category === 'ancient'
        ? "The giant hand places a massive sandstone foundation block down onto the sandy base. Masons wave poles. The giant index finger and thumb nudges a misaligned pillar straight, sliding it to stand plumb."
        : category === 'delicate'
        ? "The giant fingertips lower the microscopic printed circuit board onto its slot pins with slow precision. Tiny technicians run in with micro solder wire. The giant index finger holds a capacitor vertical."
        : "Watch as the giant human hand slowly lifts away heavy pebbles and debris. Tiny workers run in with mini tools, hammering balsa borders. A giant thumb presses down onto the dark soil in a slow, gentle pulsing motion, compacting the clay bed perfectly flat.",
      soundDetail: category === 'infrastructure'
        ? "Soft flesh-on-dirt pats, wire strands clicking, micro signpost taps, quiet room ambiance."
        : category === 'rescue'
        ? "Soft flesh on granite scrapings, sand sliding down, heavy rock lifting whoosh, modeler breathing."
        : category === 'ancient'
        ? "Heavy stone scraping dry sand, mortar squelch, dry wood snaps, quiet modeler breathing."
        : "Silicone board click, micro wire scrapes, capacitor base slide friction, silver solder pops."
    },
    {
      videoNumber: 2,
      startSceneNumber: 2,
      endSceneNumber: 3,
      title: steps[1].title + " → " + steps[2].title,
      transitionDetail: category === 'infrastructure'
        ? "Tiny wood rafters climb the bridge towers. As the timber frame climbs, the giant index finger slowly enters, gently balancing the apex of the structure. Microscopic workers climb wire ladders and bolt the brackets."
        : category === 'rescue'
        ? "With larger stones removed, the side of the giant palm sweeps slowly across the black asphalt, acting as a massive grader blade. A wave of loose sand and pebbles is pushed smoothly over the mountain cliff."
        : category === 'ancient'
        ? "Masons climb wooden scaffolding. The giant hand lifts a heavy sandstone lintel slab, placing it flatly across the column tops. The hand holds it steady as workers pack mortar."
        : category === 'delicate'
        ? "Technicians solder wires on the motherboard. The giant hand enters, carrying a clear glass dome dome, lowering it flatly over the gear mechanism to rest on the brass base plate."
        : "Tiny wooden rafters rise from the earth bed. As the wooden framing climbs, a massive human index finger enters the frame, gently balancing the apex of the framing structure. Tiny workers climb tiny ladders and screw the joints tight.",
      soundDetail: category === 'infrastructure'
        ? "Flesh-on-wood sliding friction, microscopic wood clicks, high-pitched mechanical whir of miniature toy drills, workers' tiny faint voices."
        : category === 'rescue'
        ? "Consistent hand skin on asphalt sliding friction, gravel grinding clatter, pebbles spilling off cliffs."
        : category === 'ancient'
        ? "Heavy stone block friction sliding, wet trowel dabs, wooden ladder wood creaks."
        : "Glass on metal rim scraping, copper wire snaps, air puff, technicians faint cheering."
    },
    {
      videoNumber: 3,
      startSceneNumber: 3,
      endSceneNumber: 4,
      title: steps[2].title + " → " + steps[3].title,
      transitionDetail: category === 'infrastructure'
        ? "Tiny siding boards slide up. The giant hand returns, holding a modular grey plastic deck panel. It gently slides the segment flatly into position across the hanger ropes, fitting flush against adjacent panels."
        : category === 'rescue'
        ? "The giant hand descends, cupping its palm flatly on the ground. It gently slides its fingers beneath a trapped yellow model dump truck, cradling the toy cab securely as it lifts it onto paved ground."
        : category === 'ancient'
        ? "Masons apply wet plaster mortar to the lintel. The giant index finger dabs a microscopic drop of grey cement adhesive onto a cracked frieze sandstone, sealing the fracture closed."
        : category === 'delicate'
        ? "A gold clockwork wheel is misaligned. The giant hand returns, using a single clean fingernail tip to gently nudge a gold gear tooth into the escapement pallet slot, engaging the cogs."
        : "Tiny siding planks slide upwards into place on the walls. The giant hand returns, using its index and middle finger to flatly smooth down the protective grey roof paper, flattening bubbles with satisfying touch-based precision.",
      soundDetail: category === 'infrastructure'
        ? "Satisfying squelch of glue, soft flesh sweeping over paper surfaces, low rustling of thin paper sheets, tiny modeler tweezers snapping."
        : category === 'rescue'
        ? "Toy plastic tire friction, soft hand cup slides, toy chassis creak, workers tiny cheering."
        : category === 'ancient'
        ? "Wet mortar squelch, sandstone scrape, tiny tweezers snapping, deep modeler breathing."
        : "Faint metallic gear tick-clicks, thumbnail sliding friction, gold cog teeth clashing."
    },
    {
      videoNumber: 4,
      startSceneNumber: 4,
      endSceneNumber: 5,
      title: steps[3].title + " → " + steps[4].title,
      transitionDetail: category === 'infrastructure'
        ? "Tiny rollers paint the bridge pylons grey. Vegetation foam is glued. The giant hand settles flat on the soil bank. A micro surveyor figurine walks up to the giant index finger, touching it in a heartwarming high-five."
        : category === 'rescue'
        ? "Tiny workers sweep the mountain roadway clean with micro brooms. The giant hand settles relaxed on the dirt shoulder. Micro workers stand in a line on the asphalt, waving up at the giant index finger in heartwarming gratitude."
        : category === 'ancient'
        ? "Archaeologists unroll green moss carpets. Sand dust is swept. The giant hand rests relaxed on the sand bank. A micro-archaeologist figurine walks up to the giant thumbnail, high-fiving it."
        : category === 'delicate'
        ? "Technicians wipe the glass dome with micro sponges. The giant hand rests relaxed on the velvet pad. A micro technician figurine stands on a brass gear, high-fiving the giant pinky fingertip."
        : "Tiny paint rollers paint the walls a sleek charcoal grey. Fine sponge vegetation is placed. The giant hand settles next to the home, and a tiny worker walks up to the fingertip, touching it in a heartwarming high-five.",
      soundDetail: category === 'infrastructure'
        ? "Gentle squish of miniature paint sponge rollers, soft rustle of flocking grass shaker, digital camera click, silent pause followed by a soft, emotional sigh."
        : category === 'rescue'
        ? "Micro broom sweeping, miniature engine start, camera shutter clicks, soft relieved sigh."
        : category === 'ancient'
        ? "Fine sand sweeping rustle, camera shutter click, micro high-five skin tap, soft content sigh."
        : "Glass wipe soft squeak, gear oscillation ticking, micro skin high-five tap, quiet chuckle."
    }
  ].map(t => {
    const videoPrompt = `Static camera fixed in one position recording a realistic construction timelapse. ${selectedCamera} Starts precisely from the previous generated Scene ${t.startSceneNumber} frame. Transition movement is fully visible and physically driven: ${t.transitionDetail} on the miniature construction of ${cleanTopic}${specialText}. Beautiful stop-motion aesthetic with extreme scale contrast. The giant hand and tiny workers interact with high-precision physics. Highly consistent scales, zero weird morphing, real-world camera speed, 4K resolution.`;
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

  const durationText = "Duration per Scene: 10 Seconds\nTotal Keyframes: 5\nTotal Video Transitions: 4\nAspect Ratio: 9:16\nCamera Movement: Static\nStyle: Stop-motion Miniature Diorama with Giant Hand Assistance\nQuality: 4K\nMethod: Start Frame to End Frame";

  return {
    projectTitle: `Giant Helping: ${cleanTopic} Hand-Built Timelapse Blueprint`,
    keyframes,
    transitions,
    klingSettings: durationText,
    youtubeShortsTitle: `Heartwarming Giant Hand Building ${cleanTopic}! 🧸`,
    youtubeShortsDescription: `Watch a giant human hand gently collaborate with microscopic construction workers to build ${cleanTopic}! #satisfying #stopmotion #crafts`,
    facebookProCaption: `The magic of scale: A gigantic realistic human hand assisting microscopic construction workers to build ${cleanTopic} from scratch. Absolute emotional realism! #timelapse #creative #art`,
    tiktokCaption: `Giant hand helps tiny workers build a house! 🥹 Watch the satisfying scale contrast to completion. #satisfying #diorama #stopmotion #crafts #fyp`,
    instagramCaption: `Teamwork across dimensions. ✨ A gigantic human hand guides microscopic builders to construct this gorgeous ${cleanTopic}. 📐🏡 #microart #miniaturescale #dioramacreation #stopmotionanimation #craftsman`,
    seoKeywords: `giant hand helping, miniature diorama, 1:87 scale model, stop-motion build, scale contrast, balsa wood craft, tiny workers`,
    hashtags: `#diorama #stopmotion #crafting #diy #toyart #miniatures`,
    formattedOutput: ""
  };
}
