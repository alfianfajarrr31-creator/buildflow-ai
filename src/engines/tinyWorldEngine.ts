import { BuildFlowInput, BuildFlowOutput } from '../promptEngine';
import { STYLES, CAMERAS, LIGHTING, QUALITY_LOCK, NEGATIVE_PROMPTS, ENVIRONMENTS, MOTIONS, buildCinematicPrompt } from '../shared/promptLibrary';

export const tinyWorldScenePlan = [
  {
    stage: "Micro Landscape Groundwork Contour",
    focus: "Sculpting miniature clay bases, laying microscopic aggregate pebbles and organic fibers under a shallow tilt-shift macro lens focus."
  },
  {
    stage: "Liquid Model Resin Foundation & Curing",
    focus: "Casting tiny foundations. Pouring two-part glossy grey or clear model resin between delicate balsa wood boundary molds."
  },
  {
    stage: "Toothpick Structural Skeleton framing",
    focus: "Erecting skeletal balsa posts, miniature toothpick rafters, or fine structural styrene girders with stainless steel tweezers."
  },
  {
    stage: "Paper-Thin Wall panels & Roof shingle shingling",
    focus: "Bonding laser-cut siding sheets and individually layering 2mm clay or card shingles with micro craft pins."
  },
  {
    stage: "Completed Handcrafted Miniature Diorama Masterpiece",
    focus: "The finished model structure glowing with warm micro-LED copper wires, wrapped in static lawn grass flocking and micro moss bushes."
  }
];

type TinyCategory = 'landscape' | 'urban' | 'fairy' | 'mechanical' | 'train' | 'interior' | 'general';

function detectTinyCategory(topic: string): TinyCategory {
  const t = topic.toLowerCase();
  if (t.includes('river') || t.includes('waterfall') || t.includes('forest') || t.includes('mountain') || t.includes('nature') || t.includes('camp') || t.includes('pond') || t.includes('lake') || t.includes('cliff') || t.includes('terrain') || t.includes('landscape')) {
    return 'landscape';
  }
  if (t.includes('city') || t.includes('railway') || t.includes('street') || t.includes('cyberpunk') || t.includes('alley') || t.includes('sci-fi') || t.includes('station') || t.includes('metro') || t.includes('shop') || t.includes('store') || t.includes('neon')) {
    return 'urban';
  }
  if (t.includes('fairy') || t.includes('mushroom') || t.includes('acorn') || t.includes('treehouse') || t.includes('organic') || t.includes('gnome') || t.includes('forest cottage') || t.includes('fanciful') || t.includes('shell')) {
    return 'fairy';
  }
  if (t.includes('watch') || t.includes('clock') || t.includes('gear') || t.includes('mechanical') || t.includes('steampunk') || t.includes('escapement') || t.includes('cogs')) {
    return 'mechanical';
  }
  if (t.includes('train') || t.includes('locomotive') || t.includes('railroad') || t.includes('tracks') || t.includes('village') || t.includes('h0') || t.includes('tunnel')) {
    return 'train';
  }
  if (t.includes('interior') || t.includes('kitchen') || t.includes('roombox') || t.includes('dollhouse') || t.includes('library') || t.includes('furniture') || t.includes('sofa')) {
    return 'interior';
  }
  return 'general';
}

// Highly descriptive, non-repetitive macro camera setups
const MACRO_CAMERAS = [
  "A tilt-shift photographic macro shot, razor-thin f/8 macro depth of field rendering gorgeous creamy background bokeh.",
  "Locked-off close-up macro lens perspective, captured on Hasselblad H6D-100c with high studio lighting rendering sub-millimeter details.",
  "Fixed macro lens framing with dynamic shallow focus, isolating specific micro contact points.",
  "Static eye-level macro photography setup, displaying high-contrast studio spotlight flares.",
  "Locked tripod macro camera at a sharp 45-degree angle, showcasing exquisite scale textures.",
  "Cinematic macro lens alignment, capturing pristine material specular highlights."
];

// Crafting tools and modeler's hand accessories
const CRAFT_TOOLS = [
  "stainless steel fine-point curved tweezers",
  "ultra-thin precision dropper squeeze bottles with steel tips",
  "sharp surgical X-Acto metal craft knives with pristine blades",
  "micro fine-tip Kolinsky sable detailing brushes",
  "precision brass-tip pin-vise hand drills and steel bits"
];

// Modeler's hand action details
const DETAILED_ACTIONS = [
  "gently positioning a microscopic, millimeter-scale peg into place under narrow focus",
  "carefully capillary-feeding a tiny drop of fast-acting liquid weld adhesive",
  "dusting fine green static grass powders using a high-voltage electrostatic shaker",
  "using a single fiber-tip needle tool to gently align balsa wood seams"
];

// Rich material textures
const DIORAMA_MATERIALS = [
  "micro-dried green lichen, static grass fiber tufts, and fine polymer turf dustings",
  "hand-painted matte acrylic textured plastic siding sheets and laser-etched cardboards",
  "fine-grain organic balsa wood strips, microscopic copper wire coils, and clear acetate window panes",
  "hand-kneaded grey modeling clay, micro aggregate slate shards, and liquid polyurethane gloss glaze"
];

// Dynamic diorama ending finishes
const DIORAMA_ENDINGS = [
  "glows with warm micro-LED copper wires shining cozy amber light beams out through tiny windows.",
  "shines with vibrant pink and cyan LED neon signboards, casting mirror-like colors onto wet resin puddles.",
  "glistens beautifully under focused spotlights, surrounded by rich static grass beds and tiny red clay mushrooms.",
  "springs to life with a tiny running watch escapement and spinning brass gears under high-contrast macro focus.",
  "features a tiny model steam locomotive headlight shining, pulling detailed miniature cargo cars down track rails."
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

  const category = detectTinyCategory(cleanTopic);

  // We use pseudo-randomness combined with Math.random() to prevent repetitive storyboards!
  const randomVal = Math.random();
  const selectedCamera = MACRO_CAMERAS[Math.floor(randomVal * MACRO_CAMERAS.length)];
  const selectedTool = CRAFT_TOOLS[Math.floor(randomVal * CRAFT_TOOLS.length)];
  const selectedAction = DETAILED_ACTIONS[Math.floor((randomVal * 1.5) % DETAILED_ACTIONS.length)];
  const selectedMaterial = DIORAMA_MATERIALS[Math.floor((randomVal * 2.2) % DIORAMA_MATERIALS.length)];
  const selectedEnding = DIORAMA_ENDINGS[Math.floor(randomVal * DIORAMA_ENDINGS.length)];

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

  const domainKnowledge: Record<TinyCategory, { title: string; desc: string; subject: string; environment: string; materials: string; action: string; interaction: string; physics: string; atmosphere: string; }[]> = {
    landscape: [
      {
        title: "Micro Riverbed Clay Sculpting",
        desc: "Sculpting the organic curves of miniature hills and riverbeds with fine steel sculpting loops.",
        subject: `An empty, hand-sculpted miniature natural riverbed clay terrain prepared for the landscape diorama of ${cleanTopic}${specialText}.`,
        environment: "A professional modeler's workbench with a green grid-pattern PVC cutting mat, visible in the distant soft bokeh.",
        materials: "damp grey modeling clay, microscopic real slate river gravel, tiny dried lichen shreds, fine dark wood mulch shavings.",
        action: "Stainless steel curved tweezers carefully press a microscopic boundary peg into the damp clay riverbed bank.",
        interaction: `The metallic tweezer tip gently slides the toothpick-sized peg down, leaving a tiny circular footprint in the damp soil.`,
        physics: "Micro soil displacement: the soft sculpting clay deforms realistically around the wooden peg base without cracking.",
        atmosphere: "Focused studio spotlights catching microscopic floating dust particles in the narrow focal pane."
      },
      {
        title: "Liquid Water Epoxy Resin Cast",
        desc: "Casting the river core. Pouring high-gloss clear epoxy resin over microscopic river stones.",
        subject: `A transparent liquid epoxy resin pour curing flat within mini balsa wood boundary dams for the river of ${cleanTopic}${specialText}.`,
        environment: "The identical 1:87 scale landscape setup, maintaining perfect locked-off frame coordinates and background details.",
        materials: "liquid clear epoxy water resin, tiny trapped air bubbles, smooth grey aggregate shards, oiled balsa wood dividers.",
        action: "A precision syringe dispenser drops tiny dollops of clear liquid resin, which flow smoothly around micro gravel rocks.",
        interaction: "A detail metal pin tool carefully guides the viscous resin flow, popping micro air bubbles near the wood boundaries.",
        physics: "Viscous fluid surface tension: the liquid resin forms a beautiful meniscus curve against the balsa wood borders, self-leveling flat.",
        atmosphere: "Bright studio lighting displaying gorgeous specular glare off the wet, curing liquid resin surface."
      },
      {
        title: "Arched Balsa Bridge skeleton framing",
        desc: "Erecting a delicate arched balsa-wood bridge frame across the cured resin river canyon.",
        subject: `An intricate structural arched balsa-wood bridge framing skeleton rising across the cured resin river of ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale natural landscape, with background mountain ridges fully locked in position.",
        materials: "fine-grain dry organic balsa wood strips, microscopic steel modeling pins, tiny semi-dried beads of white PVA craft glue.",
        action: "Tiny toothpick-sized timber arch joists are being systematically assembled and pinned across the miniature canyon.",
        interaction: "Fine curved tweezers hold a tiny cross-truss timber in place, while a microscopic silver pin secures the joint.",
        physics: "Rigid-body micro structural balance: the lightweight balsa-wood arch transfers the structural load to the clay banks under perfect static equilibrium.",
        atmosphere: "Warm twilight studio spotlight casting long, intricate shadows of the bridge framework onto the glossy resin below."
      },
      {
        title: "Electrostatic Grass & Moss Flocking",
        desc: "Applying vertical grass fibers with a static applicator and dabbing foam evergreen bushes.",
        subject: `The terrain finishing phase of the landscape diorama, receiving realistic static lawn grass fibers and fine foliage details for ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale natural landscape, matching previous frames with zero structural drifting or texture shifting.",
        materials: "green nylon static grass flocking fibers, clump green foam moss bushes, watered-down matte PVA adhesive, fine turf powders.",
        action: "A static grass shaker applicator coats the wet adhesive beds, forcing individual green nylon grass fibers to stand vertically.",
        interaction: "A detail Kolinsky sable brush dabs fine brown weathering pigment onto the bridge wood seams, adding realistic decay textures.",
        physics: "Electrostatic fiber alignment: thousands of microscopic green nylon grass fibers stand perfectly upright, bonded securely to the adhesive bed.",
        atmosphere: "Soft morning light, highlighting the dense texture of the vertical grass blades."
      },
      {
        title: "Completed Natural Diorama Masterpiece",
        desc: "The completed miniature landscape, featuring clear river water, static grass turf, and a glowing campfire LED.",
        subject: `The breathtaking, fully completed and hand-painted 1:87 scale landscape model of ${cleanTopic}${specialText}.`,
        environment: "The completed 1:87 scale pristine natural diorama display with all crafting tools and cutting mats fully cleared.",
        materials: "gorgeous cured glossy water resin, rich static green lawn turf, tiny dry moss bushes, micro-LED copper wire filament.",
        action: "A cozy, microscopic camping tent sits nestled beside the glowing river, surrounded by realistic micro evergreen trees.",
        interaction: "A single warm-orange micro-LED copper wire embedded in a tiny mound of charcoal sticks ignites, casting a cozy campfire glow.",
        physics: "Total structural stability: the tiny camping tent and trees rest flush on the grass bed with absolute weight-driven realism.",
        atmosphere: "Cozy, atmospheric twilight studio lighting, with a warm campfire glow reflecting beautifully on the glossy, clear river resin."
      }
    ],
    urban: [
      {
        title: "Urban Styrene Baseboard Scribing",
        desc: "Carving concrete brick pavement grid lines onto a black styrene plastic sheet with a steel scribe.",
        subject: `An empty black styrene plastic sheet prepared for the metropolitan street diorama of ${cleanTopic}${specialText}.`,
        environment: "Handcrafted urban studio setting with steel rulers and acrylic paint bottles in the distant bokeh.",
        materials: "rigid black styrene plastic sheets, white layout lines, sharp steel scribing needles, microscopic grey plastic curls.",
        action: "A steel scribing needle is dragged along a metal ruler, carving realistic pavement brick lines into the sheet.",
        interaction: "The sharp scribe tip carves deep, uniform grooves, throwing off micro plastic shaving curls under focused light.",
        physics: "Perfect frictional scratching: the metal needle carves clean, non-jagged brick pavement lines with mechanical precision.",
        atmosphere: "Cool white studio spotlighting, casting razor-sharp highlights along the newly carved styrene grooves."
      },
      {
        title: "Matte-Primed Wall Panel Assembly",
        desc: "Gluing laser-cut wall plates at 90-degree angles and airbrushing them with matte dark grey primer.",
        subject: `Laser-cut grey styrene wall panels being assembled and glued for the alleyway foundation of ${cleanTopic}${specialText}.`,
        environment: "The identical 1:87 scale urban diorama setup, maintaining perfectly locked-off camera coordinates.",
        materials: "grey styrene wall panels, liquid plastic weld adhesive, matte dark grey aerosol primer paint, masking tape.",
        action: "Wall panels are joined at 90-degree angles, while a fine airbrush coats the exterior surfaces in smooth matte dark grey primer.",
        interaction: "A precision applicator dabs liquid plastic weld adhesive onto joints, capillary action pulling the glue tight within seconds.",
        physics: "Capillary adhesive fusion: the liquid plastic weld melts the contact edges, fusing them into a single rigid structure.",
        atmosphere: "Diffused airbrush paint mist, displaying a smooth matte finish curing on the walls."
      },
      {
        title: "Micro-LED Copper Wire Routing",
        desc: "Routing microscopic copper wires and soldering warm LED diodes through pre-drilled holes in the walls.",
        subject: `Routing microscopic copper-wire LED filaments through pre-drilled wall holes for the urban lighting of ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale city alleyway framing, perfectly locked with neighboring structures to ensure temporal consistency.",
        materials: "hair-thin copper wires, tiny SMD 0603 LED diodes, silver solder wire, yellow translucent resin, micro drilling bits.",
        action: "Stainless steel tweezers pull microscopic copper wire filaments through pre-drilled holes, soldering the tiny SMD LEDs.",
        interaction: "A fine soldering iron tip heats the wire joints, leaving a shiny silver bead of solder, holding the LED flush to the wall.",
        physics: "Rigid tension anchoring: the hair-thin copper wires are pulled taut against the inner walls, showing zero sagging or loose loops.",
        atmosphere: "Moody, high-contrast studio spotlighting, with fine soldering smoke drifting in the air, catching the light."
      },
      {
        title: "Weathering Paint & Micro Graffiti Decals",
        desc: "Applying dark acrylic washing paint to weathered wall corners, and sliding microscopic graffiti decals.",
        subject: `Weathering and detailing of the urban alleyway walls, receiving micro graffiti decals and rust paints for ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale urban street landscape, matching earlier frames with zero coordinate drift.",
        materials: "water-slide micro decals, dark black acrylic washing paints, rust-brown enamel pigment powders, fine cotton swab applicators.",
        action: "A fine detail brush dabs dark wash paint into corner grooves, while a cotton swab slides a microscopic graffiti decal onto the brick wall.",
        interaction: "The brush bleeds dark paint wash down the scribed brick lines by capillary action, creating highly realistic aged grime textures.",
        physics: "Capillary pigment suspension: the watered-down dark wash settles into the lowest crevices of the brick texture, drying matte grey.",
        atmosphere: "High-gloss ambient lighting, highlighting the wet weathering paint before it dries into a highly realistic dusty grime."
      },
      {
        title: "Completed Cyberpunk Street Diorama",
        desc: "The completed cyberpunk alleyway, with neon LED signboards reflecting on a shiny wet resin puddle.",
        subject: `The breathtaking, completed 1:87 scale futuristic cyberpunk urban diorama of ${cleanTopic}${specialText}.`,
        environment: "The completed 1:87 scale pristine urban showcase display with all workspace tools and cutting mats cleared.",
        materials: "glowing acrylic signs, cured glossy wet resin puddles, realistic matte brick facades, miniature metal ladders.",
        action: "The finished cyberpunk alleyway stands highly detailed, with tiny overhead cables and scale trash cans positioned.",
        interaction: "Integrated pink, cyan, and amber micro-LEDs ignite, casting vibrant neon reflections across a glossy wet resin puddle on the street.",
        physics: "Optical mirror reflection: the glossy wet resin puddle acts as a perfect flat mirror, reflecting the glowing neon signboards.",
        atmosphere: "Moody, high-contrast neon atmosphere, with a spectacular color gradient glowing out from the narrow alleyway opening."
      }
    ],
    fairy: [
      {
        title: "Hollow Tree Bark Cylinder Mount",
        desc: "Mounting a hand-carved weathered cylinder of pine tree bark onto a moss-covered clay base.",
        subject: `A hand-carved dried hollow pine tree bark cylinder prepared for the fairy treehouse of ${cleanTopic}${specialText}.`,
        environment: "Modeler's workbench with real pine needles and acorn shells visible in the distant bokeh.",
        materials: "rough textured pine tree bark, organic moss tufts, damp brown modeling clay base, wooden toothpick pins.",
        action: "A pair of fine-point tweezers positions the tree bark cylinder vertically, pressing it into the soft moss-covered clay base.",
        interaction: "The bark's rough organic fibers sink into the clay, creating a tight physical connection with no gap, securing the base.",
        physics: "Mechanical interlocking: the rough bark crevices sink deep into the dense, high-friction modeling clay base, holding it plumb.",
        atmosphere: "Warm, fairy-tale style studio spotlight, highlighting the rich, rough textures of the bark under narrow depth of field."
      },
      {
        title: "Carving Micro Windows & Acorn Roof",
        desc: "Carving circular window holes with a craft knife and gluing a dried acorn shell roof dome.",
        subject: `Carving tiny circular window holes and gluing a dried acorn shell roof dome for the fairy shell of ${cleanTopic}${specialText}.`,
        environment: "The identical 1:87 scale fairy forest diorama setup, maintaining perfect camera framing.",
        materials: "weathered pine bark, dried round acorn shells, clear liquid PVA wood adhesive, fine sand particles.",
        action: "A surgical X-Acto metal craft knife carves clean circular window openings, while a dried acorn shell is glued onto the bark top.",
        interaction: "A detail applicator dabs a tiny bead of white PVA wood glue around the acorn base, sliding it onto the hollow bark cylinder top.",
        physics: "Frictional adhesive bond: the wood glue fills the porous rough bark gaps, securing the acorn roof dome with zero sliding or gaps.",
        atmosphere: "Diffused warm studio light, revealing a faint fingerprint on the bark edge where the craft glue cured clear."
      },
      {
        title: "Willow Twig Spiral Ladder Assembly",
        desc: "Weaving thin dried willow twigs to build a delicate spiral ladder ascending the bark trunk.",
        subject: `An intricate miniature spiral ladder woven from thin dried willow twigs ascending the tree bark trunk for ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale fairy diorama, with surrounding dried grass and micro moss beds locked securely with zero drift.",
        materials: "thin flexible dried willow twigs, cotton fiber threads, tiny dots of fast-drying clear gel glue, micro wire rungs.",
        action: "Delicate willow twigs are bent and woven into an elegant spiral ladder, wrapping around the rough tree bark exterior.",
        interaction: "Fine-point tweezers wrap thin cotton threads around twig junctions, securing each micro step with a pinhead-sized dot of gel glue.",
        physics: "Flexible material tension: the bent willow twigs maintain a beautiful curved tension, anchored firmly to the rough bark crevices.",
        atmosphere: "Soft, magical morning studio lighting, casting delicate, intricate twig shadows across the green moss-covered clay."
      },
      {
        title: "Paper Leaf & Dried Flower Cladding",
        desc: "Gluing microscopic laser-cut paper leaves and dried flower petals onto the walls.",
        subject: `Detailing the fairy treehouse exterior, receiving tiny paper leaves, dried flower petals, and glowing paint highlights for ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale fairy forest setting, fully matching preceding scenes.",
        materials: "microscopic laser-cut paper leaves, dried purple hydrangea petals, neon fluorescent green paints, detail sable brushes.",
        action: "A detail sable brush places microscopic paper leaves onto the twigs, dabbing tiny dots of fluorescent paint on window sills.",
        interaction: "The brush bristles gently bend, transferring a tiny dot of glowing green paint, creating realistic bioluminescent moss textures.",
        physics: "Liquid pigment adhesion: the fluorescent paint dots dry flatly, matching the rough bark texture with high microscopic resolution.",
        atmosphere: "Dimmed studio lighting, showcasing the beautiful neon fluorescent paint dots glowing softly in the shallow focus view."
      },
      {
        title: "Completed Enchanting Fairy Cottage",
        desc: "The finished fairy treehouse glows with warm micro-LED copper wires, surrounded by tiny clay mushrooms.",
        subject: `The breathtaking, fully completed and glowing 1:87 scale fairy treehouse diorama of ${cleanTopic}${specialText}.`,
        environment: "The completed 1:87 scale fairy diorama display with all workspace tools and glue bottles cleared.",
        materials: "glowing micro-LED copper wire, colorful polymer clay mushrooms, lush static green grass turf, dried moss bushes.",
        action: "The finished fairy treehouse stands nestled in a dense bed of green moss, surrounded by tiny handcrafted red mushrooms.",
        interaction: "Warm-orange micro-LED copper wires inside the treehouse ignite, casting cozy, soft downward cones of light out through the windows.",
        physics: "Perfect surface rest: the heavy bark cottage sits flush in the soft moss bed, showing realistic moss compression.",
        atmosphere: "Magical, whimsical twilight studio atmosphere, with a spectacular orange-to-indigo color gradient reflecting on the moss."
      }
    ],
    mechanical: [
      {
        title: "Brass Baseboard Polishing & Anchor Pins",
        desc: "Polishing a circular watch-casing baseboard and inserting micro steel gear pivot pins.",
        subject: `An empty, high-polish circular brass watch-casing plate prepared for the steampunk mechanism of ${cleanTopic}${specialText}.`,
        environment: "A watchmaker's bench layout under high macro lens focus, with magnifying loupes and micro screwdriver blocks.",
        materials: "highly reflective solid brass plate, microscopic steel pivot pins, micro machine oil droplets, copper layout rings.",
        action: "Precision steel tweezers slide a hair-thin steel pivot pin into a pre-bored ruby jewel bearing socket.",
        interaction: "The tweezer tips align the pin perfectly perpendicular, pushing it flush into the pink synthetic ruby bearing.",
        physics: "Frictionless vertical alignment: the steel pin stands perfectly upright inside the hard synthetic ruby jewel socket with zero play.",
        atmosphere: "Intense cool studio white spot lighting, casting sharp specular highlights off the polished brass plate."
      },
      {
        title: "Interlocking Brass Cog & Gear Fitment",
        desc: "Aligning interlocking brass gear teeth and sliding them down onto the micro pivot pins.",
        subject: `Intricate, interlocking gold-plated brass gear wheels being assembled onto the brass plate of ${cleanTopic}${specialText}.`,
        environment: "The identical watch-casing diorama, maintaining perfectly locked-off coordinates and zoom limits.",
        materials: "gold-plated brass cogs, steel-cut gear teeth, hair-thin steel springs, micro screw fasteners.",
        action: "Fine curved tweezers slide a central brass gear cog down over the steel pivot pin, engaging its teeth with an adjacent cog.",
        interaction: "A detail pusher tool gently taps the gear flat, checking that the microscopic teeth teeth interlock perfectly.",
        physics: "Perfect gear teeth engagement: the tiny gold cogs align with zero clearance gaps, turning slightly under capillary friction.",
        atmosphere: "Bright, focused spot beams reflecting off the gold-plated cog surfaces, displaying rich specular glare."
      },
      {
        title: "Hairspring & Balance Wheel Erection",
        desc: "Fitting a delicate steel hairspring spiral and balancing the mechanical escapement wheel.",
        subject: `A delicate coiled steel hairspring spiral and balance wheel being fitted to the clockwork core of ${cleanTopic}${specialText}.`,
        environment: "The static clockwork diorama, with background watch plates locked securely in place.",
        materials: "blued-steel coiled hairspring spiral, balance wheel weights, gold-plated timing screws, synthetic ruby pallets.",
        action: "Ultra-fine tweezers lift the blued-steel hairspring coil, anchoring its outer end to the brass balance bridge clamp.",
        interaction: "A detail watchmaker's needle adjusts the spiral coil tension, ensuring a perfect concentric breathing cycle.",
        physics: "Potential energy spring tension: the blued-steel hairspring coil contracts and expands uniformly, storing torque.",
        atmosphere: "Warm incandescent studio illumination, highlighting the deep blue oxide reflections of the coiled steel spring."
      },
      {
        title: "Mounting the Gear Train Escapement Bridge",
        desc: "Lowering a semi-circular bridge plate over the gears and tightening microscopic steel screws.",
        subject: `A structural semi-circular brass gear bridge plate being bolted over the interlocking cogs of ${cleanTopic}${specialText}.`,
        environment: "The static watchmaker's diorama, matching previous frames with perfect alignment.",
        materials: "brushed brass bridge plates, microscopic steel slot-head screws, ruby jewel bearings, blue-tinted steel washers.",
        action: "A watchmaker's micro-screwdriver tightens a sub-millimeter steel slot screw, locking the gear bridge flat.",
        interaction: "The screwdriver tip makes clean, non-slip contact with the tiny screw head, turning it clockwise to lock.",
        physics: "Rigid screw compression: the brass bridge clamps down flat, trapping the gear pivots inside ruby bearings with zero wobble.",
        atmosphere: "Cool high-contrast spotlighting, highlighting the rich brushed texture of the brass bridge."
      },
      {
        title: "Completed Running Steampunk Watch Mechanism",
        desc: "The clockwork mechanism operates smoothly, with spinning balance wheels, gears, and copper wire accents.",
        subject: `The breathtaking, fully completed and ticking steampunk watchwork mechanism of ${cleanTopic}${specialText}.`,
        environment: "The completed watchmaker's showcase layout, with all scrap metal dust and micro screwdrivers cleared.",
        materials: "polished brass cogs, blued steel springs, glowing copper wire filaments, synthetic pink rubies.",
        action: "The finished clockwork mechanism ticks beautifully, with the balance wheel oscillating rapidly back and forth.",
        interaction: "A single microscopic copper-wire LED filament inside the watch casing ignites, casting an elegant amber glow across cogs.",
        physics: "Perpetual mechanical force transfer: the balance wheel oscillates, releasing gear teeth blockages in a rhythmic ticking sequence.",
        atmosphere: "Moody, high-contrast twilight studio lighting, casting stunning glowing highlights off the rapidly moving metal gears."
      }
    ],
    train: [
      {
        title: "Scale Flex-Track Layout & Cork Beds",
        desc: "Laying HO-scale flex track sections onto a curved cork roadbed with fine modeling spikes.",
        subject: `An empty HO-scale wooden tie flex-track railroad bed prepared for the train diorama of ${cleanTopic}${specialText}.`,
        environment: "A model railroad workshop table with green cutting mats and tiny gravel bags in the distant soft focus.",
        materials: "HO-scale weathered track rails, brown plastic tie sleepers, grey aggregate ballast rocks, curved cork roadbeds.",
        action: "A modeler's curved pliers press a tiny metal rail spike into the wooden sleeper, clamping the nickel-silver rail flat.",
        interaction: "The pliers make clean contact with the micro spike head, driving it deep into the cork bed to secure track curves.",
        physics: "Rigid track anchoring: the silver rail resists bending, secured flat along the curved cork line with zero lateral play.",
        atmosphere: "Focused cool studio spotlighting, casting long, graphic tie shadows across the clean cork roadbed."
      },
      {
        title: "Ballast Gravel Pouring & Plaster Slurry",
        desc: "Pouring fine ballast aggregate sand over the tracks and spraying liquid adhesive sealer.",
        subject: `Pouring and laying fine aggregate ballast gravel along the railroad track sleepers of ${cleanTopic}${specialText}.`,
        environment: "The identical 1:87 scale railroad diorama, maintaining perfectly locked-off coordinates and zoom limits.",
        materials: "granular grey limestone ballast sand, liquid matte PVA glue sealer, grey plaster terrain cloth sheets, water droplets.",
        action: "A miniature cup pours fine grey aggregate sand over the tracks, while a dropper sprays misted PVA glue sealer.",
        interaction: "A dry detail brush sweeps excess gravel off the metal rail tops, ensuring a clean wheel contact path.",
        physics: "Granular settling: the wet sand particles settle tightly between the plastic sleepers, curing into a dense stone roadbed.",
        atmosphere: "Damp ambient air showing fine water mist droplets suspended in the macro focus view."
      },
      {
        title: "Skeletal Timber Water Tower Framing",
        desc: "Building a miniature timber water tower structure next to the tracks with balsa studs.",
        subject: `A skeletal structural timber water tower frame rising beside the railroad tracks of ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale railroad diorama, with track ballasts locked in place with zero coordinate drift.",
        materials: "raw balsa wood columns, micro copper bands, tiny plastic ladder rungs, steel pins.",
        action: "Precision tweezers align circular wood braces around the tower columns, gluing them with drops of craft adhesive.",
        interaction: "A mini spring clamp holds the balsa beams together, with a tiny bubble of white PVA glue squeezed out.",
        physics: "Rigid truss support: the lightweight timber tower columns stand perpendicular, supporting the water tank frame flat.",
        atmosphere: "Warm twilight studio light casting a tall geometric tower shadow across the aggregate track ballast."
      },
      {
        title: "Terrain Flocking & Miniature Signal Posts",
        desc: "Applying green turf powder to the landscape and mounting detailed metal railway signal posts.",
        subject: `Detailing the railway corridor, receiving green turf powder, foam bushes, and working metal signal posts for ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale rural railroad setting, matching previous scenes perfectly.",
        materials: "green foam turf powder, detailed metal signal poles, tiny colored plastic lenses, copper routing wires.",
        action: "A micro craft brush dabs green turf adhesive onto soil banks, while tweezers mount a metal signal post beside tracks.",
        interaction: "Fine wires are routed through base holes, connecting the signal post LED lights to a sub-table battery block.",
        physics: "Perfect landscape adhesion: the foam turf powder bonds flatly, creating a realistic mossy grass texture look.",
        atmosphere: "Soft, misty morning studio light, highlighting the vibrant green texture of the turf."
      },
      {
        title: "Completed Railroad Village Showcase",
        desc: "The completed railway diorama, featuring a running locomotive with glowing headlights pulling caboose cars.",
        subject: `The breathtaking, fully completed HO-scale railroad village diorama of ${cleanTopic}${specialText}.`,
        environment: "The completed HO-scale railroad display, with all aggregate gravel cups and workspace tools cleared.",
        materials: "nickel-silver track rails, painted model locomotives, green turf yards, glowing microscopic signal lamps.",
        action: "The finished railroad scene stands highly detailed, with a tiny steam locomotive resting on the ballasted tracks.",
        interaction: "A microscopic warm-yellow LED headlight inside the locomotive cab ignites, casting a bright forward beam down tracks.",
        physics: "Solid track alignment: the heavy model locomotive rests perfectly flush on the rails, showing realistic wheel contact.",
        atmosphere: "Moody, atmospheric twilight spotlighting, with the glowing locomotive headlight creating stunning track reflections."
      }
    ],
    interior: [
      {
        title: "Balsa Floorboard Cutting & Wall Pasting",
        desc: "Cutting balsa wood strips for flooring and pasting detailed patterned wallpaper onto wall panels.",
        subject: `An empty balsa wood wall-and-floor roombox shell prepared for the vintage kitchen of ${cleanTopic}${specialText}.`,
        environment: "A dollhouse artist's workspace with metal rulers, glue tubes, and cutting knives in the distant bokeh.",
        materials: "raw balsa wood planks, patterned card wallpaper sheets, clear liquid paper adhesive, metal pins.",
        action: "A sharp craft knife cuts thin horizontal lines into balsa flooring boards, mimicking real hardwood seams.",
        interaction: "Tweezers press a cut card wallpaper sheet onto the balsa wall panels, smoothing out bubbles with a soft pad.",
        physics: "Perfect surface adhesion: the paper wallpaper lies completely flat against the wood panel with zero wrinkles.",
        atmosphere: "Warm, diffused indoor craft studio lighting, casting soft highlights off the balsa wood grain."
      },
      {
        title: "Acetate Glass Window Pane Fitting",
        desc: "Fitting tiny wooden window frames and gluing clear acetate window panes with precision tips.",
        subject: `A miniature wooden window frame and glass panel being fitted to the roombox wall of ${cleanTopic}${specialText}.`,
        environment: "The identical roombox interior setup, maintaining perfect locked-off framing coordinates.",
        materials: "carved basswood window frames, clear acetate glass sheets, micro glue nozzles, fine toothpicks.",
        action: "Precision tweezers slide a clear acetate sheet into the grooved basswood frame, dabbing white glue drops on joints.",
        interaction: "A toothpick tip spreads a tiny bead of clear craft glue around the acetate border, securing the frame flat.",
        physics: "Frictional capillary bond: the wood glue dries clear inside frame grooves, holding the window pane tight.",
        atmosphere: "Soft daylight coming through the newly glazed window, casting a warm rectangular light beam across the floor."
      },
      {
        title: "Microscope Wooden Cabinet Assembly",
        desc: "Assembling a microscopic wooden dining table and cabinets with tiny balsa studs.",
        subject: `A microscopic wooden dining table and cabinet set being assembled for the kitchen diorama of ${cleanTopic}${specialText}.`,
        environment: "The static roombox interior, with finished wallpaper panels locked in position.",
        materials: "fine basswood strips, microscopic brass cabinet handles, craft wood stains, instant gel glue.",
        action: "Fine curved tweezers align microscopic table legs under the tabletop, securing them with dots of instant gel glue.",
        interaction: "A needle tool dabs a micro drop of walnut wood stain onto cabinet doors, highlighting detailed wood grains.",
        physics: "Rigid-body micro structural balance: the tiny table legs are aligned vertically, carrying table weight flat on the floorboards.",
        atmosphere: "Warm spot lighting highlighting rich wood grains and glossy wet-looking wood stain seams."
      },
      {
        title: "Painting Clay Plates & Miniature Food",
        desc: "Hand-painting tiny ceramic clay plates and placing miniature copper pots on the stove.",
        subject: `Detailing the roombox kitchen kitchen accessories, receiving hand-painted clay plates and copper pots for ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale roombox interior, matching previous scenes perfectly.",
        materials: "baked polymer clay plates, copper wire pot handles, acrylic detail paints, Kolinsky sable brushes.",
        action: "A fine detail brush paints blue floral patterns on a millimeter-scale clay plate, while tweezers place it on the cabinet.",
        interaction: "Tweezers arrange microscopic copper pots on the brick-pattern kitchen stove, aligning them with copper wire handles.",
        physics: "Friction-balanced placement: the tiny clay plates rest flatly inside cabinet shelves with zero sliding.",
        atmosphere: "Warm focused spotlighting, displaying beautiful micro highlights on the copper pots."
      },
      {
        title: "Completed Vintage Kitchen Roombox",
        desc: "The completed vintage kitchen diorama, with an overhead copper lamp LED casting cozy warm light.",
        subject: `The breathtaking, fully completed and hand-painted vintage kitchen roombox diorama of ${cleanTopic}${specialText}.`,
        environment: "The completed roombox diorama showcase, with all cutting scrap wood and glue bottles cleared.",
        materials: "stained balsa flooring, patterned wallpaper, microscopic copper pots, glowing micro-LED overhead lamp.",
        action: "The finished vintage kitchen looks incredibly cozy, with tiny detailed cabinets and plates neatly arranged.",
        interaction: "A tiny overhead copper-wire lamp LED ignites, casting cozy downward cones of warm light onto the dining table.",
        physics: "Perfect surface contact: all micro furniture items rest flush on the floorboards with absolute weight-driven realism.",
        atmosphere: "Cozy, atmospheric twilight lighting, with a warm lamp glow creating beautiful shadows across the roombox."
      }
    ],
    general: [
      {
        title: "Diorama Baseboard Scribing & Groundwork",
        desc: "Sculpting the diorama base and scribing layout boundaries under focused macro focus.",
        subject: `An empty groundwork base prepared for the 1:87 scale balsa-wood miniature diorama model of ${cleanTopic}${specialText}.`,
        environment: "Handcrafted studio model diorama workspace on a green PVC cutting mat with fine grid lines.",
        materials: "damp brown modeling clay base, dried pine bark chips, microscopic wood shavings, fine cutting mat scratches.",
        action: "High-precision curved tweezers align a microscopic yellow boundary peg into the clay groundwork.",
        interaction: "The tweezer tip gently presses the miniature toothpick stake, creating a tiny realistic indentation in the clay.",
        physics: "Friction-balanced micro physics: boundary strings are pulled taut, and pegs are driven firmly into the clay base.",
        atmosphere: "Warm focused studio spotlighting, revealing microscopic dust particles catching the narrow depth of field."
      },
      {
        title: "Casting the Grey Model Foundation Slab",
        desc: "Pouring light-grey liquid epoxy resin inside balsa borders to cast a flat foundation slab.",
        subject: `A flat grey model foundation slab cast from liquid epoxy resin, bounded by balsa wood formworks, for ${cleanTopic}${specialText}.`,
        environment: "The identical 1:87 scale diorama layout, maintaining perfectly locked-off camera coordinates.",
        materials: "cured matte grey epoxy resin, wet drops of shiny PVA model glue curing at joints, micro-sanded pine dividers.",
        action: "Tiny miniature plastic modeler workers in dynamic poses are positioned around the slab holding micro hand tools.",
        interaction: "A tiny 1:87 scale worker figurine holds a miniature stainless steel spatula, resting next to a small bead of adhesive.",
        physics: "Viscous fluid aggregate pressure: cured liquid resin shows a subtle meniscus curve at the boundary of the wood formwork.",
        atmosphere: "Diffused studio spotlighting, revealing a faint fingerprint on the outer edge of the clay base."
      },
      {
        title: "Toothpick Framing Truss Assembly",
        desc: "Erecting vertical balsa-wood studs and truss rafters skyward using fine curved tweezers.",
        subject: `An intricate structural skeletal framing system built of balsa wood wood-strips rising from the foundation for ${cleanTopic}${specialText}.`,
        environment: "The static 1:87 scale diorama, with surrounding structures locked in place with zero coordinate drift.",
        materials: "raw, dry, textured balsa wood strips showing organic wood fibers, tiny metallic modeling pins, translucent white craft glue.",
        action: "Microscopic plastic construction workers are arranged on tiny wire scaffolding, holding micro beams in place.",
        interaction: "A mini red plastic modeler's spring clamp is clamped tightly onto a joist connection, with a tiny bubble of white PVA glue.",
        physics: "Micro structural integrity: balsa beams are physically braced, showing realistic structural load balancing on the mini concrete slab.",
        atmosphere: "High-contrast studio spotlights, casting crisp long shadows of the intricate wood skeleton across the cutting mat."
      },
      {
        title: "Siding Panel Enclosure & Painting",
        desc: "Attaching laser-cut wall panels and applying detailed weathering pigments with fine craft brushes.",
        subject: `The partially completed micro structure of ${cleanTopic}${specialText} receiving thin laser-cut wall siding panels and roof tiles.`,
        environment: "The static 1:87 scale landscape, fully matching preceding scenes.",
        materials: "thin laser-cut styrene siding panels, paper roof tile sheets, micro precision glue nozzles, transparent clear acetate window panes.",
        action: "Miniature figurines are positioned on the roof, while a fine craft brush applicator applies detail weathering paint to wall seams.",
        interaction: "A fine metal brush needle dabs grey weathering paint onto a corner joint, creating a highly realistic aged wood appearance.",
        physics: "Capillary glue action: the thin acetate window panes are glued flush with no residue, showing tight seals with zero warping.",
        atmosphere: "Shallow depth of field macro view, showing fine specs of real household dust resting on the finished roof surfaces."
      },
      {
        title: "Completed Handcrafted Diorama Masterpiece",
        desc: "The completed miniature model stands finished under focused spotlights, glowing with warm micro-LED copper wires.",
        subject: `The breathtaking, fully completed and hand-painted 1:87 scale model masterpiece of ${cleanTopic}${specialText}.`,
        environment: "The pristine, completed 1:87 scale diorama layout with all modeling tools and cutting mats cleared.",
        materials: "vibrantly colored model paint, static green nylon lawn flocking, clump green foam moss bushes, microscopic copper wire filaments.",
        action: "The completed miniature structure glows softly from the inside, with tiny scale model trees framing the scene.",
        interaction: "Tiny warm-orange micro-LED copper wires illuminate the interior, casting soft, cozy warm light cones out through the windows.",
        physics: "Total physical anchorage: the finished model rests seamlessly on its green moss bed with perfect surface contact.",
        atmosphere: "Moody, dramatic studio spotlighting, emphasizing the exquisite micro-detail, realistic shadows, and rich textures."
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
        identityLock: "Elite professional tilt-shift macro diorama model photography, captured on Hasselblad H6D-100c with 120mm macro lens, miniature scale craftsmanship, zero toy plastic cheapness.",
        subjectLock: stepData.subject,
        environmentLock: stepData.environment || `A handcrafted miniature model diorama layout representing ${userEnv}, resting on a green PVC crafting cutting mat with fine grid lines visible in the distant soft bokeh.`,
        scaleLock: "Precise 1:87 miniature scale, correct ratio proportions, thin modeler boundaries, realistic micro vegetation height.",
        materialLock: stepData.materials,
        action: stepData.action,
        interaction: stepData.interaction + `, using ${selectedTool}`,
        camera: cameraSpecs,
        motion: sceneNum === 5 
          ? "Completely finished static shot. Absolute stillness with zero stop-motion frame shifting." 
          : MOTIONS.microAssembly,
        lighting: lightDesc,
        atmosphere: stepData.atmosphere || "Studio model lighting with warm spotlights, displaying visible microscopic dust particles floating in the narrow focal pane.",
        physics: stepData.physics,
        qualityLock: QUALITY_LOCK,
        negativePrompt: NEGATIVE_PROMPTS.image
      }))
    });
  }

  // Custom transitions based on category
  const transitions = [
    {
      videoNumber: 1,
      startSceneNumber: 1,
      endSceneNumber: 2,
      title: steps[0].title + " → " + steps[1].title,
      transitionDetail: category === 'landscape'
        ? "Watch as fine-tipped stainless tweezers clear miniature gravel. Balsa wood dam walls are pinned in place. A precision syringe slowly dispenses glossy clear epoxy resin, which flows smoothly around rocks, curing flat under stop-motion timing."
        : category === 'urban'
        ? "The steel scribing needle cuts clean paving grooves into the styrene sheet. CAP weld adhesive is brushed on panel seams. A micro-nozzle airbrush sweeps across, coating the styrene walls in smooth matte dark grey primer paint."
        : category === 'mechanical'
        ? "Precision tweezers insert tiny steel gear pins into ruby bearings. A fine machine oiler dabs sub-millimeter drops of synthetic oil, sliding brass cogs down onto the plate pivots sequentially."
        : category === 'train'
        ? "Metal track spikes are pressed flat. Miniature ballast gravelaggregate sand is poured. Droppers spray misted PVA glue sealer over sleepers, curing ballast aggregate into a solid stone roadbed."
        : category === 'interior'
        ? "Fine paper cutters cut wallpaper card panels. Wallpaper panels are pasted onto balsa wall frames. Precision craft knives score thin plank seams along balsa wood floorboards."
        : "Watch as miniature tweezers carefully dig out soil. Wooden toothpick formwork boards are pinned. A precision syringe slowly dispenses a glossy, light grey liquid epoxy resin, which self-levels and cures into a solid matte foundation slab.",
      soundDetail: category === 'landscape'
        ? "Soft micro scraping noises, high-pitch click of plastic syringes, low viscous resin fluid squelch, modeler's slow rhythmic breathing."
        : category === 'urban'
        ? "Rhythmic scratching of steel scribing needle, plastic panel clicking, soft continuous hiss of a miniature airbrush compressor, cap glue clicks."
        : category === 'mechanical'
        ? "High-frequency precision metal clicks, tiny tweezers brushing brass plates, micro machine oil dispenser puff, quiet breathing."
        : "Metallic track spike taps, aggregates clinking together, continuous mist sprayer hisses, liquid sand aggregate squelches."
    },
    {
      videoNumber: 2,
      startSceneNumber: 2,
      endSceneNumber: 3,
      title: steps[1].title + " → " + steps[2].title,
      transitionDetail: category === 'landscape'
        ? "Balsa wood strip joists are systematically aligned across the river gorge by tweezers. Stainless steel modeling pins anchor the arches to the clay bank. Fine beads of white PVA craft glue are dabbed onto joints, securing the balsa skeleton."
        : category === 'urban'
        ? "The primed grey plastic wall facade stands still. A miniature pin-vise drill bores tiny wall holes. Fine-tipped tweezers route hair-thin copper wire filaments through the holes, soldering tiny SMD LEDs onto wall brackets."
        : category === 'mechanical'
        ? "Interlocking gold-plated cog teeth are aligned down. Tiny blued-steel springs are tensioned across brass plates with tweezers, anchoring the escapement balance wheel concentric loop."
        : category === 'train'
        ? "Tweezers lift and assemble timber water tower columns beside tracks. Precision pins secure cross braces. Micro-applicators dab white wood adhesive onto column joints."
        : category === 'interior'
        ? "Tweezers mount carved wooden window frames into the balsa walls. Clear acetate sheets are slid inside frames using needle tools, secured with tiny beads of clear craft glue."
        : "Toothpick-sized balsa wood studs are sequentially picked up by metallic tweezers and fixed vertically onto the slab. Under stop-motion timing, wood trusses and crossbeams are aligned with microscopic precision, secured with dabs of white PVA glue.",
      soundDetail: category === 'landscape'
        ? "Micro balsa wood clicks, wood strip friction, rapid steel pin tapping, tiny squeeze-bottle air puff noises."
        : category === 'urban'
        ? "High-frequency manual hand drill squeak, copper wire dragging clicks, soldering iron sizzle pop, quiet metallic snips."
        : category === 'mechanical'
        ? "Precision gear-teeth scratching, tiny spring-clip clicks, high-frequency balance wheel hum, watch screwdriver slots."
        : "Micro balsa wood clicks, structural timber creaks, pin sliding friction, adhesive dropper puff."
    },
    {
      videoNumber: 3,
      startSceneNumber: 3,
      endSceneNumber: 4,
      title: steps[2].title + " → " + steps[3].title,
      transitionDetail: category === 'landscape'
        ? "Watered-down PVA adhesive is brushed onto the clay banks. The modeler shakes an electrostatic canister, dusting green nylon grass fibers that stand vertically. Fine foam moss lichen clump is glued around the bridge support posts."
        : category === 'urban'
        ? "Fine-tipped brushes apply thin black acrylic paint washes, bleeding down brick lines. Detail swabs apply rust pigments to metal stairs. Small water-slide paper graffiti decals are slid and pressed onto brick seams."
        : category === 'mechanical'
        ? "Brushed brass bridge plates are lowered over the gear train. Precision screwdrivers tighten sub-millimeter screws into bearings, securing the mechanical cog rotation assembly."
        : category === 'train'
        ? "Static grass applicator can shakes green turf powder across the soil bank. Foam evergreen tree canopies are glued. Tiny railroad signs are mounted beside track junctions."
        : category === 'interior'
        ? "Fine-point tweezers arrange miniature wooden tables and cabinets inside the roombox. Detail sable brushes stain basswood door panels, highlighting rich wood grain textures."
        : "Laser-cut model siding plates are attached. Micro shingles are layered piece-by-piece onto the roof. Tiny clear acrylic window sheets are carefully slid into microscopic window frames using a needle tool, enclosing the handcrafted model.",
      soundDetail: category === 'landscape'
        ? "Soft powder-canister rattling, dry brush bristles scraping, wet glue dabbing squishes, fine paper rustling."
        : category === 'urban'
        ? "Fine detail brush friction, soft cotton swab dabs, water slide decal paper slides, thin enamel bottle clinks."
        : category === 'mechanical'
        ? "Micro-screwdriver metal turning friction, screw slot slips, brass plate compression click, high gear precision whirs."
        : "Powder shaker rattle, grass fiber rustles, tiny sponge dab squishes, micro metal sign clinks."
    },
    {
      videoNumber: 4,
      startSceneNumber: 4,
      endSceneNumber: 5,
      title: steps[3].title + " → " + steps[4].title,
      transitionDetail: category === 'landscape'
        ? "Tiny campers are placed. Brushes coat tent edges. The modeler wires micro copper lines beneath the campfire. Suddenly, a micro campfire LED ignites, casting flickering orange illumination onto the river resin."
        : category === 'urban'
        ? "Polished overhead cables are stretched. Scaffolding pins are removed. Acrylic signs are clipped to walls. Suddenly, pink, cyan, and amber micro-LED neon boards ignite in unison, reflecting beautifully on wet street resin."
        : category === 'mechanical'
        ? "Brilliant copper wires are routed around the watch casing base. Scaffolding pins are removed. Suddenly, microscopic LEDs ignite, casting warm amber highlights across the oscillating ticking gears."
        : category === 'train'
        ? "Miniature scale figurines are placed in the village layout. Ballast agg gates are brushed clean. Suddenly, a micro LED headlight on the locomotive cab ignites, pulling scale cars forward down track lines."
        : category === 'interior'
        ? "Tiny clay plates and copper pots are arranged on stove cabinets. Fine brushes apply detail highlight paint. Suddenly, an overhead copper wire LED ignites, casting cozy warm light cones flat on tables."
        : "A tiny detail paintbrush coats the exterior walls in model paint. Modelers shake a static grass canister, covering the ground with green lawn fibers. Tiny moss shrubs are glued down. Suddenly, micro-LED copper wires inside the cottage ignite with warm light.",
      soundDetail: category === 'landscape'
        ? "Soft sponge roller squishes, copper wire filament pull, electric relay click, cozy silence."
        : category === 'urban'
        ? "Fine cable pulling friction, micro screwdriver turning, electrical toggle clicks, vibrant neon hum resonance."
        : category === 'mechanical'
        ? "Micro wire routing click, switch toggling clack, rhythmic rapid clockwork ticking hum, high spec whirs."
        : "Locomotive steam engine click-clack, wheel-on-rail friction hum, signal lamp relay clicks, tiny bell rings."
    }
  ].map(t => {
    const videoPrompt = `Static camera fixed in one position recording a realistic construction timelapse. ${selectedCamera} Starts precisely from the previous generated Scene ${t.startSceneNumber} frame. Transition movement is fully visible and physically driven: ${t.transitionDetail} on the miniature model of ${cleanTopic}${specialText}. Beautiful stop-motion tilt-shift aesthetic with narrow depth of field. The surrounding diorama environment of ${userEnv} and ambient ${userLight} remain absolutely constant. Pinpoint micro precision motion, zero morphing, realistic frame-by-frame assembly steps, 4K resolution.`;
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
