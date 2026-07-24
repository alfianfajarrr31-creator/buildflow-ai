import { BuildFlowInput, BuildFlowOutput } from '../promptEngine';
import { STYLES, CAMERAS, LIGHTING, QUALITY_LOCK, NEGATIVE_PROMPTS, ENVIRONMENTS, MOTIONS, buildCinematicPrompt } from '../shared/promptLibrary';

export const constructionScenePlan = [
  {
    stage: "Geotechnical Grading & Deep Excavation",
    focus: "Heavy drilling rigs and hydraulic excavators contouring structural earth, guided by land surveyors using robotic total stations."
  },
  {
    stage: "Industrial-Grade Steel & Concrete Slab Cast",
    focus: "Rigid timber formwork, high-tensile grade-60 steel rebar grids, and high-pressure concrete pumps pouring thick wet slurry."
  },
  {
    stage: "Skeletal Framework Rigging & Crane Hoist",
    focus: "Structural pine studs or heavy-duty structural steel columns raised, braced, and bolted under high-altitude crane hoists."
  },
  {
    stage: "Waterproof Cladding, Enclosure & Panel Sealing",
    focus: "Vapor insulation wraps, natural interlocking cedar siding panels, corrugated roof sheathing, and giant glazed panoramic windows."
  },
  {
    stage: "Completed Architectural Masterpiece & Landscaping",
    focus: "Finished, premium painted structure, manicured lush lawn turf, elegant external LED sconce illumination, and clean pavement paths."
  }
];

type ConstructionCategory = 'skyscraper' | 'infrastructure' | 'industrial' | 'residential' | 'dome' | 'roadway' | 'landscaping' | 'general';

function detectConstructionCategory(topic: string): ConstructionCategory {
  const t = topic.toLowerCase();
  if (t.includes('skyscraper') || t.includes('highrise') || t.includes('high-rise') || t.includes('tower') || t.includes('plaza') || t.includes('office building') || t.includes('condo')) {
    return 'skyscraper';
  }
  if (t.includes('bridge') || t.includes('dam') || t.includes('overpass') || t.includes('aqueduct') || t.includes('canal') || t.includes('tunnel') || t.includes('viaduct')) {
    return 'infrastructure';
  }
  if (t.includes('warehouse') || t.includes('factory') || t.includes('plant') || t.includes('industrial') || t.includes('refinery') || t.includes('hangar') || t.includes('facility')) {
    return 'industrial';
  }
  if (t.includes('dome') || t.includes('greenhouse') || t.includes('geodesic') || t.includes('biosphere') || t.includes('pavilion') || t.includes('spherical')) {
    return 'dome';
  }
  if (t.includes('road') || t.includes('highway') || t.includes('pavement') || t.includes('runway') || t.includes('expressway') || t.includes('street')) {
    return 'roadway';
  }
  if (t.includes('garden') || t.includes('deck') || t.includes('pool') || t.includes('patio') || t.includes('landscaping') || t.includes('pergola') || t.includes('courtyard') || t.includes('backyard')) {
    return 'landscaping';
  }
  if (t.includes('house') || t.includes('villa') || t.includes('cabin') || t.includes('home') || t.includes('cottage') || t.includes('mansion') || t.includes('residence') || t.includes('apartment') || t.includes('residential')) {
    return 'residential';
  }
  return 'general';
}

// Arrays of highly descriptive camera setups to increase camera angle diversity
const CAMERA_POVS = [
  "Static camera locked-off in a high-angle three-quarter drone isometric simulation.",
  "Fixed tripod camera from a dramatic low-angle perspective looking upward to emphasize grand scale.",
  "Eye-level locked 35mm lens perspective positioned across the active street layout.",
  "Locked-off wide cinematic perspective framing the structure with natural foreground foliage framing.",
  "Static medium-wide telephoto lens setup capturing flat graphic architectural elevations.",
  "Locked camera from a dynamic 45-degree corner perspective showcasing dimensional depth."
];

// Active builders with varied equipment and safety accessories
const WORKER_DETAILS = [
  "highly skilled ironworkers and carpenters wearing scuffed yellow hard hats, high-visibility neon-orange vests, protective dust goggles, and heavy leather tool belts loaded with hand tools",
  "specialist commercial engineers in pristine white hard hats and neon-yellow safety shirts, checking digital blueprints on rugged tablets",
  "rigging operators wearing fluorescent safety apparel, industrial impact gloves, and protective steel-toed leather work boots, signaling to crane operators",
  "technician crews in durable navy-blue utility overalls, high-vis green safety harnesses, and clear polycarbonate face shields"
];

// Tools that builders use dynamically
const TOOL_DETAILS = [
  "Trimble high-precision robotic total stations and laser layout targets",
  "heavy-duty Hilti commercial rotary hammer drills and pneumatic steel fasteners",
  "laser-guided optical leveling rigs mounted on heavy aluminum tripods",
  "industrial torque wrenches, cordless Makita impact drivers, and magnetic layout squares"
];

// Atmosphere variations
const ATMOSPHERE_DETAILS = [
  "Volumetric atmospheric dust motes catching the direct sunbeams, creating rich dimensional depth.",
  "Crisp, clear morning air with a delicate low-lying thermal mist rising from the wet excavated soil.",
  "Warm ambient outdoor haze with tiny wood sawdust particles suspended in the narrow macro depth of field.",
  "Damp, dense air showing heat-shimmer waves radiating off active combustion engines and hot materials."
];

// Finish variations to prevent repetitive endings
const ENDING_DETAILS = [
  "illuminated by warm golden-hour sunset rays reflecting beautifully off polished exterior panels, with glowing internal warm LED fixtures visible through windows.",
  "glistening under a bright, high-contrast daylight sky with a perfectly manicured lawn, lush evergreen shrubs, and elegant upward-shining LED spot lighting accents.",
  "nestled in a pristine surrounding setting as day shifts to evening twilight, casting beautiful warm-white decorative sconce light cones down the side walls.",
  "showcasing premium clean architectural finishes, completely cleared of all construction tools, under a dramatic high-contrast sky with soft moving clouds."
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

  const category = detectConstructionCategory(cleanTopic);

  // We seed pseudo-randomness based on the project topic so that we can select different combinations,
  // but we ALSO inject Math.random() so that generating the same topic MULTIPLE times yields fresh, diverse storyboards!
  const randomVal = Math.random();
  const seedHash = cleanTopic.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  // Choose camera angle, workers, and endings dynamically using randomVal
  const selectedCamera = CAMERA_POVS[Math.floor(randomVal * CAMERA_POVS.length)];
  const selectedWorker = WORKER_DETAILS[Math.floor(randomVal * WORKER_DETAILS.length)];
  const selectedTool = TOOL_DETAILS[Math.floor((randomVal * 1.5) % TOOL_DETAILS.length)];
  const selectedAtmosphere = ATMOSPHERE_DETAILS[Math.floor((randomVal * 2.1) % ATMOSPHERE_DETAILS.length)];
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
  
  // For each of the 8 categories, we have an explicit, correct, and highly technical 5-stage build sequence
  const domainKnowledge: Record<ConstructionCategory, { title: string; desc: string; subject: string; materials: string; action: string; interaction: string; physics: string; }[]> = {
    skyscraper: [
      {
        title: "Mega Excavation & Slurry Retaining Walls",
        desc: "Deep geotechnical earth removal and reinforcement of massive perimeter slurry walls inside the urban foundation pit.",
        subject: `A cavernous, deep urban excavation canyon pit preparing the bedrock foundation for the modern high-rise ${cleanTopic}${specialText}.`,
        materials: "exposed damp dark grey bedrock, vertical concrete slurry wall guides, multi-strand high-strength steel tieback cables, bright yellow layout ropes.",
        action: "Massive 50-ton hydraulic rotary drilling rigs bore deep pile sockets, while two yellow CAT tracked excavators load damp fractured rock into dump trucks.",
        interaction: `Geotechnical engineers calibrate structural laser levels on steel tripods, directing the massive excavator buckets scraping limestone bedrock.`,
        physics: "Massive downward loading: the crawler tracks of heavy machinery sink visibly into loose gravel, creating realistic soil displacement ridges."
      },
      {
        title: "Mass Raft Steel Rebar Grid & Concrete Pour",
        desc: "Constructing the foundational slab core with thick interlocking rebar matrixes receiving continuous liquid concrete slurry.",
        subject: `The high-density foundation raft core of the skyscraper ${cleanTopic}${specialText}, framed by heavy wooden shuttering walls.`,
        materials: "epoxy-coated high-tensile steel rebar grids, thick grey viscous aggregate concrete slurry, oiled heavy plywood formwork panels, cooling pipes.",
        action: "Multiple high-pressure concrete pump trucks extend long articulating boom arms, discharging wet aggregate slurry into a multi-layered rebar mesh.",
        interaction: `Laborers guide the heavy rubber boom nozzle, while concrete technicians dip high-frequency vibrator shafts into the wet concrete to extract trapped air.`,
        physics: "Viscous self-leveling fluid: the heavy wet grey slurry flows steadily around the dense rebar grid, settling level under intense gravitational forces."
      },
      {
        title: "Climbing Core Slipform & Steel Frame Raise",
        desc: "The central elevator core rises hydraulically as massive structural columns and beam frameworks are bolted together.",
        subject: `The central climbing concrete core walls rising skyward, surrounded by skeletal heavy-duty steel columns for ${cleanTopic}${specialText}.`,
        materials: "matte-grey cured concrete core columns, massive red-oxide coated structural steel H-beams, high-tensile connection bolts, wire mesh safety barriers.",
        action: "Two giant tower cranes mounted to the climbing core lift heavy steel H-beams, positioning them onto column joint brackets.",
        interaction: `Ironworkers in full-body safety harnesses use heavy impact wrenches to bolt structural girders, signaling to crane operators with neon flags.`,
        physics: "Rigid truss tension: the massive steel columns carry weight directly down to the foundation, staying perfectly plumb with zero flex under heavy crane hoist."
      },
      {
        title: "Composite Deck Casting & Curtain Wall Cladding",
        desc: "Pouring concrete on metal decking while installing double-glazed unitized glass panels onto the structural perimeter.",
        subject: `Unitized double-glazed glass facade panels being fitted to the soaring steel and concrete floor plates of ${cleanTopic}${specialText}.`,
        materials: "high-performance insulated glass panels with deep blue-grey reflective coatings, aluminum mullion tracks, rubber wind gaskets, steel anchors.",
        action: "Facade crews on the upper floors use vacuum-cup spider cranes to swing giant glass panels, latching them onto bracket brackets.",
        interaction: `Technicians manually align the interlocking aluminum panel frames, tightening connection anchors and pressing compressed rubber gaskets into seams.`,
        physics: "Perfect flush alignment: the heavy hanging facade panels align vertically with millimeter precision, reflecting the moving sky clouds cleanly."
      },
      {
        title: "Completed Iconic Skyscraper Showcase",
        desc: "The finished tower reaches majestic heights, displaying modern cladding, glass reflections, and finished pedestrian plazas.",
        subject: `The completed, fully finished iconic modern skyscraper monument of ${cleanTopic}${specialText} towering into the high sky.`,
        materials: "polished reflective glass facade panes, brushed aluminum accents, pristine granite plaza pavers, architectural LED lighting poles.",
        action: `The towering skyscraper stands majestic and quiet, fully cleared of all heavy machinery, safety netting, and dirt piles.`,
        interaction: `Integrated architectural LED stripes running down the building's spine ignite, throwing clean upward beams of warm light onto the polished facade.`,
        physics: "Immutable architectural permanence: the immense tower stands with complete engineering balance on its bedrock plaza."
      }
    ],
    infrastructure: [
      {
        title: "Geotechnical Pile Drilling & Base Clearing",
        desc: "Drilling deep pile wells and clearing sloping terrain on abutments to prepare for heavy structural piers.",
        subject: `A rugged civil engineering clearing zone preparing the heavy infrastructure foundations of the majestic ${cleanTopic}${specialText}.`,
        materials: "loose grey gravel aggregate beds, coarse damp brown topsoil, structural pine stakes, bright neon-orange surveyor layout lines.",
        action: "Heavy-duty hydraulic crawler drilling rigs bore deep pile wells into the soil, while a diesel bulldozer grades the sloping gravel embankment flat.",
        interaction: `Land surveyors coordinate with ${selectedTool}, recording precise elevation markers on layout sheets.`,
        physics: "Frictional track traction: the heavy tracked vehicles displace soil under high gravity, leaving deep packed tire impressions in the gravel base."
      },
      {
        title: "Reinforced Concrete Piers & Caisson Cast",
        desc: "Casting massive structural support piers inside high-tensile steel cylindrical column molds.",
        subject: `Massive cylindrical concrete support piers being cast inside tall circular steel column formworks for ${cleanTopic}${specialText}.`,
        materials: "grade-60 high-tensile steel rebar grids, viscous grey aggregate cement slurry, heavy-duty oiled steel cylindrical molds, anchor bolts.",
        action: "High-pressure concrete boom pump trucks extend mechanical arms, pouring continuous wet slurry into the tall cylindrical steel molds.",
        interaction: `Crews guide the heavy rubber boom sleeve, while laborers operate high-frequency concrete vibrator rods to eliminate internal air pockets.`,
        physics: "Viscous aggregate settling: the heavy cement mixture flows under gravity, settling around the dense green rebar grid with high physical density."
      },
      {
        title: "Structural Girders & Heavy Truss Hoisting",
        desc: "Hoisting massive pre-fabricated structural steel girders onto the cured piers using heavy crawler cranes.",
        subject: `Heavy pre-fabricated structural steel girders being hoisted and positioned across massive cured concrete piers for ${cleanTopic}${specialText}.`,
        materials: "cured matte-grey reinforced concrete piers, charcoal-painted structural steel I-beams, heavy steel rigging cables, galvanized connection bolts.",
        action: "Two massive crawler cranes work in perfect synchronization, hoisting a heavy steel plate girder high into the air onto concrete pier brackets.",
        interaction: `High-altitude ironworkers wearing full safety harnesses secure the girder ends using pneumatic impact torque wrenches.`,
        physics: "Rigid-body tension suspension: the crane cables show intense strain and zero sway, supporting the multi-ton steel beam in perfect balance."
      },
      {
        title: "Precast Deck Slabs & Roadway Casting",
        desc: "Placing modular precast concrete panels on the girders and laying a dense rebar mesh for the pavement core.",
        subject: `Modular precast concrete deck panels laid across the structural steel frame, forming the solid deck of ${cleanTopic}${specialText}.`,
        materials: "smooth precast concrete panels, green epoxy-coated anti-corrosive steel rebar meshes, hot liquid asphalt sealer, expansion joints.",
        action: "Specialist roadway crews place interlocking deck panels, while ironworkers rapidly tie a dense green rebar mesh across the joints.",
        interaction: `Technicians align the panels using laser-guided optical leveling rigs, while others secure rebar connections with high-speed wire twisting tools.`,
        physics: "Even load distribution: the multi-panel deck sits flatly across the heavy steel girders with zero structural deflection under high gravity."
      },
      {
        title: "Finished Civil Infrastructure Triumph",
        desc: "The finished civil structure stands complete with painted lane stripes, safety guardrails, and glowing streetlights.",
        subject: `The breathtaking, fully finished and painted civil engineering masterpiece of ${cleanTopic}${specialText} spanning the terrain.`,
        materials: "matte-black asphalt road pavement, clean white road striping paint, chrome-plated steel guardrails, modern LED streetlamp poles.",
        action: `The completed structural span stands quiet and magnificent, fully cleared of all cranes, dirt piles, and scaffolding.`,
        interaction: `Integrated modern LED streetlights ignite in perfect unison, casting beautiful, crisp downward cones of warm light onto the pristine asphalt.`,
        physics: "Solid architectural permanence: the finished structure stands with absolute engineering stability, fully settled on its cured concrete abutments."
      }
    ],
    industrial: [
      {
        title: "Industrial Site Compaction & Ground Anchor Grid",
        desc: "Compacting a massive gravel pad and setting layout anchor pins for heavy column footings.",
        subject: `A vast compacted aggregate gravel pad prepared for the heavy industrial plant of ${cleanTopic}${specialText}.`,
        materials: "coarse crushed blue granite gravel, bright pink layout paint lines, fluorescent survey flags, steel layout pins.",
        action: "A massive yellow vibrating soil compactor drives slowly back and forth, compacting the granular gravel base perfectly flat.",
        interaction: `Surveyors map out the exact column grid lines using ${selectedTool}, driving heavy steel pins deep into the rock base.`,
        physics: "Granular compaction physics: the heavy vibratory roller tire treads leave shallow, packed impressions in the dense granite gravel base."
      },
      {
        title: "Monolithic Fiber-Reinforced Floor Plate Cast",
        desc: "Pouring a high-strength concrete floor slab with laser-guided screeds smoothing the wet cement perfectly flat.",
        subject: `A thick monolithic fiber-reinforced concrete slab foundation being cast inside wide wooden boundary molds for ${cleanTopic}${specialText}.`,
        materials: "wet grey concrete slurry, synthetic reinforcing fibers, heavy wooden boundary forms, steel dowel bars, oil-rubbed expansion joints.",
        action: "Multiple transit concrete mixers pour wet grey slurry onto the aggregate bed, while a wide laser-guided screed sweeps across the wet surface.",
        interaction: `Laborers manually rake the concrete before the laser screed machine pass, ensuring a perfectly smooth, glassy, and level floor.`,
        physics: "Viscous self-leveling flow: the heavy grey concrete slurry spreads flatly inside the timber borders under gravity, filling all corners perfectly."
      },
      {
        title: "Pre-Engineered Portal Steel Skeleton Raise",
        desc: "Raising heavy structural steel columns and rafters to form a rigid portal frame skeleton.",
        subject: `A rigid structural steel portal framing skeleton rising from the cured concrete floor slab of ${cleanTopic}${specialText}.`,
        materials: "heavy-duty red-oxide primer coated steel columns, H-beams, triangular truss rafters, thick galvanized structural bolts, high-tensile steel cables.",
        action: "Steel erectors raise tall vertical steel columns using a telescoping boom crane, securing diagonal bracing steel cables.",
        interaction: `Ironworkers in harnesses stand on elevated scissor lifts, aligning rafters and tightening heavy-duty structural bolts with pneumatic impact wrenches.`,
        physics: "Rigid steel structural tension: the portal frame struts are perfectly plumb, carrying load down to the heavy slab under balanced forces."
      },
      {
        title: "Insulated Metal Cladding & Loading Bays",
        desc: "Mounting insulated siding panels onto the steel framework and installing heavy overhead roller doors.",
        subject: `The industrial facility exterior enclosure process, with insulated sandwich cladding panels being fitted onto the steel framework of ${cleanTopic}${specialText}.`,
        materials: "double-walled corrugated metal cladding panels in matte light grey, clear polycarbonate skylight sheets, massive steel overhead rolling garage doors.",
        action: "Cladding crews hoist large vertical metal wall panels, securing them to the steel girts with self-tapping fasteners.",
        interaction: `Workers operate scissor lifts to bolt the interlocking wall panels, while garage door technicians guide a massive steel rolling door into heavy vertical tracks.`,
        physics: "Flush interlocking alignment: panels fit tightly together with zero gaps, showing realistic rubber compression gaskets at the seams."
      },
      {
        title: "Completed Logistics & Operational Center",
        desc: "The fully operational industrial complex stands complete with painted shipping bays, safety bollards, and floodlights.",
        subject: `The completed, ultra-modern and fully operational industrial facility of ${cleanTopic}${specialText}.`,
        materials: "smooth matte-finish grey exterior siding, high-friction black asphalt driveway pavement, bright white painted shipping lane stripes, heavy rubber dock bumpers.",
        action: `The massive finished logistics hub stands majestic, with all construction machinery cleared, showcasing clean concrete apron bays.`,
        interaction: `Heavy-duty warm-white LED floodlights mounted above the loading bays ignite, casting broad, crisp cones of downlight on parked trailers.`,
        physics: "Solid heavy load stability: massive semi-truck trailers rest solidly on the concrete loading docks, showing realistic tire pressure and contact."
      }
    ],
    dome: [
      {
        title: "Circular Ring-Beam Excavation & Grading",
        desc: "Digging and leveling a perfect circular footprint for the geodesic dome foundation ring-beam.",
        subject: `A circular architectural footprint excavation preparing the geodesic dome base of ${cleanTopic}${specialText}.`,
        materials: "dark organic soil, yellow pine ring-pegs, curved neon guide string lines, gravel bedding.",
        action: "A compact mini-excavator carefully carves a circular trench, while hand-crews shovel loose soil out of the footing ring.",
        interaction: `Surveyors verify the radius using a central rotating laser level, marking the pine stakes with black chalk.`,
        physics: "Circular soil displacement: dirt slopes crumble naturally at a 45-degree angle of repose along the trench borders under gravity."
      },
      {
        title: "Casting the Circular Ring-Beam Foundation",
        desc: "Pouring high-strength concrete into curved ring formworks to cast the circular foundation base.",
        subject: `A curved circular concrete ring-beam foundation being poured within flexible steel sheet formwork panels for ${cleanTopic}${specialText}.`,
        materials: "curved metal formwork panels, wet aggregate cement, dense curved circular steel rebar rings, anchor bolts.",
        action: "Concrete trucks pour wet grey aggregate slurry down steel chutes into the circular formwork, while workers level the curved top surface.",
        interaction: `Laborers tap the metal formwork sides with hammers to release air bubbles, while a mason trowels the ring-beam top flat.`,
        physics: "Confined fluid pressure: the liquid grey concrete exerts equal outward hydrostatic pressure against the curved steel formwork sheets."
      },
      {
        title: "Lightweight Geodesic Hub-and-Strut Network",
        desc: "Assembling the interlocking geodesic metal hub-and-strut struts skyward to form a rigid geometric dome network.",
        subject: `The self-supporting geodesic hub-and-strut metal frame network climbing skyward from the circular foundation of ${cleanTopic}${specialText}.`,
        materials: "anodized aluminum struts, circular steel connector hubs, high-grade hexagonal bolts, wire rigging pulleys.",
        action: "Assembly technicians on lightweight mobile scaffolding raise triangular strut patterns, bolting them to central steel connector hubs.",
        interaction: `Workers align metal struts with guide pins, tightening the connection bolts using compact cordless impact drivers.`,
        physics: "Geodesic tension distribution: the interlocking triangular struts distribute the framing load equally down to the ring foundation."
      },
      {
        title: "Double-Skinned ETFE Cladding & Window Sealing",
        desc: "Fitting double-skinned ETFE cushion sheets or triangular clear glass panels into the geodesic frame slots.",
        subject: `High-tech double-skinned ETFE cushion sheets being fitted into the geodesic structural frame of ${cleanTopic}${specialText}.`,
        materials: "translucent ETFE cushion membranes, clear double-glazed triangular glass panels, aluminum perimeter grip tracks, rubber gasket seals.",
        action: "Crews on aerial lifts slide triangular glass panes into aluminum tracks, inflating adjacent translucent ETFE cushions.",
        interaction: `Technicians lock the aluminum borders with hand rollers, securing the rubber weatherproofing gaskets around every geometric seam.`,
        physics: "Pneumatic cushion expansion: the ETFE cushions expand uniformly, resting flat against the aluminum frames under structural wind sealing."
      },
      {
        title: "Finished Smart Geodesic Pavilion Masterpiece",
        desc: "The completed dome glows with climate vents, interior light fixtures, and clean surrounding landscaping.",
        subject: `The breathtaking, fully completed and glowing smart geodesic dome pavilion of ${cleanTopic}${specialText}.`,
        materials: "shining aluminum struts, crystal-clear glass triangular facets, clean white gravel pathways, glowing warm LED accent lights.",
        action: `The completed smart dome structure stands glowing under the sky, fully cleared of all scaffolding, tools, and construction materials.`,
        interaction: `Integrated internal color-shifting LED spot lights ignite, casting beautiful, colorful geometric light patterns onto the translucent ETFE shells.`,
        physics: "Immutable geodesic structural stability: the self-supporting dome stands with complete wind-resistant balance on its ring foundation."
      }
    ],
    roadway: [
      {
        title: "Subgrade Stripping & Clay Stabilization",
        desc: "Stripping topsoil, stabilized clay grading, and heavy drum rollers leveling the road subgrade bed.",
        subject: `A vast cleared roadway corridor subgrade bed preparing the highway/runway construction of ${cleanTopic}${specialText}.`,
        materials: "compacted brown clay soil, lime-stabilizer dust, neon layout flags, steel survey grade rods.",
        action: "A massive yellow bulldozer blades loose topsoil away, while a high-pressure lime-spreader stabilized the underlying clay clay.",
        interaction: `Surveyors measure subgrade elevations with GPS rovers, marking grading targets on steel rods.`,
        physics: "Heavy drum compression: a massive 15-ton single-drum vibrating roller drives slowly over the soil, packing it perfectly flat."
      },
      {
        title: "Aggregate Base Spreading & Drainage Trenching",
        desc: "Spreading crushed aggregate stone bases and digging concrete drainage trenches along the road shoulder.",
        subject: `Spreading and leveling a dense aggregate stone base course for the roadway profile of ${cleanTopic}${specialText}.`,
        materials: "dense crushed limestone gravel aggregate base, concrete drainage pipe segments, bright layout string lines.",
        action: "A motor grader spreads wide waves of crushed aggregate stone, while a mini-excavator digs deep drainage shoulder trenches.",
        interaction: `Crews guide precast concrete pipe sections into the shoulder trenches, securing joints with liquid cement mortar.`,
        physics: "Granular material shearing: the motor grader steel moldboard blades slide and level the crushed aggregate stones with fluid physical flow."
      },
      {
        title: "Concrete Pavement Pouring & Asphalt Binder Laying",
        desc: "Placing dense concrete pavement slabs or laying hot-mix asphalt binder courses using massive paving machinery.",
        subject: `A massive slipform concrete slipform paving machine laying a wide structural pavement slab for ${cleanTopic}${specialText}.`,
        materials: "thick wet Portland concrete slurry, high-tensile steel transverse dowel bars, liquid curing compound sprays.",
        action: "Paving machines extrude a continuous 10-inch thick slab of wet concrete, while rear sprayers coat the surface in a white curing compound.",
        interaction: `Laborers place steel dowel bars across transverse joints ahead of the paver, checking slab alignment with layout strings.`,
        physics: "Viscous cement extrusion: the heavy slipform paver molds the wet concrete into a solid, vertical-walled slab that stands flat under gravity."
      },
      {
        title: "Asphalt Wear Course Laying & Sign Gantries",
        desc: "Laying the final hot asphalt wear course using heavy pavers, and raising massive steel overhead sign gantries.",
        subject: `A hot-mix asphalt paving crew laying the final smooth wear course layer for the roadway of ${cleanTopic}${specialText}.`,
        materials: "steaming black asphalt aggregate, metal overhead sign gantries, steel connection brackets, concrete footings.",
        action: "A wide tracked asphalt paver lays a dense layer of steaming black asphalt, followed closely by a tandem steel-drum roller compacting it.",
        interaction: `A crawler crane lifts a massive steel overhead sign gantry, while ironworkers bolt the gantry columns to heavy concrete footings.`,
        physics: "Thermal asphalt compaction: the hot asphalt compacts under the heavy steel roller, releasing fine wisps of white steam catching the sun."
      },
      {
        title: "Completed High-Speed Transport Corridor",
        desc: "The completed roadway stands finished with reflective thermoplastic stripes, safety guardrails, and glowing signage.",
        subject: `The breathtaking, fully completed high-speed transport corridor of ${cleanTopic}${specialText} stretching into the distance.`,
        materials: "smooth matte-black asphalt wearing course, reflective thermoplastic lane stripes, galvanized steel guardrails, glowing LED signs.",
        action: `The completed highway stands majestic and quiet, fully cleared of all heavy machinery, paving equipment, and soil piles.`,
        interaction: `High-power LED overhead sign boards ignite, casting sharp, glowing white-and-green navigational graphics across the pristine roadway.`,
        physics: "Solid transport engineering stability: the flat, high-friction pavement corridor rests with absolute permanence on its compacted base."
      }
    ],
    landscaping: [
      {
        title: "Terrace Contouring & Drainage Pipe Trenching",
        desc: "Excavating curved garden terraces, digging drainage channels, and laying perforated drain piping.",
        subject: `An active soil contouring and excavation site preparing the luxury landscaped garden of ${cleanTopic}${specialText}.`,
        materials: "loose rich black garden soil, black perforated corrugated drainage pipes, bright orange layout guide strings.",
        action: "A compact mini-excavator digs curved terrace channels in the dark topsoil, while landscape crews lay drainage gravel beds.",
        interaction: `Landscapers stake out curved layout lines with wooden pegs and bright strings, checking soil slopes with a hand-held transit level.`,
        physics: "Granular loam displacement: the mini excavator bucket scoops crumbling dark topsoil, spilling tiny crumbs down the trench slope."
      },
      {
        title: "Aggregate Masonry Bases & Retaining Wall Mortar",
        desc: "Compacting aggregate bases with plate compactors and laying stone retaining walls on cement mortar beds.",
        subject: `Laying and compacting the structural aggregate stone bases and concrete retaining wall footings for ${cleanTopic}${specialText}.`,
        materials: "dense grey crushed limestone gravel base, dry-stack granite retaining blocks, fluid grey masonry mortar cement.",
        action: "A worker guides a vibrating plate compactor over the crushed aggregate, while masons lay heavy granite blocks on mortar beds.",
        interaction: `Masons dab grey mortar onto stone block joints, tapping each block flat with a rubber mallet, checking plumb with a spirit level.`,
        physics: "Granular aggregate lock: the plate compactor creates a tightly interlocked grey stone surface, resisting any further footstep impressions."
      },
      {
        title: "Timber Decking Joists & Framing Grids",
        desc: "Assembling structural pressure-treated wood framing grids and joists for outdoor deck areas.",
        subject: `A structural wood framing grid being assembled and leveled for the outdoor deck areas of ${cleanTopic}${specialText}.`,
        materials: "pressure-treated Douglas fir wood joists, galvanized steel joist hanger brackets, heavy-duty carriage bolts, concrete anchor pads.",
        action: "Carpenters erect heavy structural timber posts, interlocking a level grid of horizontal floor joists across galvanized steel hanger plates.",
        interaction: `Carpenters clamp timber beams in position, drilling pilot holes with cordless drills and driving massive steel lag bolts into brackets.`,
        physics: "Rigid-body lumber frame load-bearing: the interlocking wood framing grid is perfectly horizontal, transferring weight down through heavy posts."
      },
      {
        title: "Premium Finish Siding & Stone Paver Laying",
        desc: "Screwing down premium wood decking planks or laying granite paving stone tiles with precise joint sealing.",
        subject: `The surface finish phase of the outdoor build, with natural hardwood decking planks or pavers being fitted for ${cleanTopic}${specialText}.`,
        materials: "premium reddish-brown natural Brazilian Ipe wood planks, hidden stainless steel deck fasteners, smooth grey granite paving stones, fine joint sand.",
        action: "Decking specialist carpenters screw down hardwood planks with uniform gaps, while masons lay grey granite paving stones side-by-side.",
        interaction: `One mason sweeps fine sand over the granite tile joints, sealing the gaps, while another uses a track saw to trim deck board edges flush.`,
        physics: "Perfect flush fitment: the wood planks and pavers sit perfectly level with tight, pristine seam gaps, showing zero warping."
      },
      {
        title: "Completed Luxury Landscaped Oasis Showcase",
        desc: "The fully finished garden with manicured grass sod, glowing LED copper lights, and quiet pool waters.",
        subject: `The breathtaking, completed premium landscaped outdoor recreation area of ${cleanTopic}${specialText}.`,
        materials: "rich oiled hardwood deck timber, clean sealed grey granite tiles, lush rolled green grass turf, warm LED copper wire spot lights.",
        action: `The finished backyard resort stands pristine, with all building materials and tools cleared, showcasing a gorgeous landscaped turf.`,
        interaction: `Warm-white LED spot lights embedded in the soil ignite, casting elegant soft light up through the leaves of manicured evergreen shrubs.`,
        physics: "Perfect organic resting state: clean, still water in the pool/pond reflects the building perfectly, with zero ripples or distortion."
      }
    ],
    residential: [
      {
        title: "Groundbreaking, Trenching & Layout Stakes",
        desc: "Clearing the residential plot, digging deep foundation trenches, and setting wood grade stakes.",
        subject: `An empty surveyed construction site plot prepared for the structural groundbreaking of ${cleanTopic}${specialText}.`,
        materials: "damp brown topsoil with dark gravel chunks, bright neon-pink layout string lines, fresh yellow Douglas fir wooden survey stakes.",
        action: "Two skilled construction land surveyors are actively aligning boundary markers while a diesel-powered skid-steer loader levels the dirt plot.",
        interaction: `The surveyors calibrate an optical transit level on a yellow tripod, writing notes on a clipboard, while the loader's steel bucket scoops loose soil.`,
        physics: "Earth-bound gravity: the heavy loader tires sink slightly into the soft earth, showing realistic soil displacement and tire tread impressions."
      },
      {
        title: "Reinforced Slab Pouring & Steel Mesh Cast",
        desc: "Pouring viscous concrete aggregate slurry inside pre-built wooden formworks over a dense rebar grid.",
        subject: `A solid reinforced concrete foundation slab being poured and leveled within pre-built timber molds for ${cleanTopic}${specialText}.`,
        materials: "wet viscous slurry concrete with aggregate textures, raw pine formwork boards, rust-brown grade-60 steel rebar grids, matte grey cured cement.",
        action: "A massive commercial concrete mixer truck pours wet slurry down its steel chute while workers distribute and level the mixture.",
        interaction: `Laborers in tall rubber boots guide the pouring chute, while two other workers use a long aluminum screed to level the top surface.`,
        physics: "Realistic high-viscosity liquid: wet concrete flows realistically, filling the corners of the formwork under gravity with high density."
      },
      {
        title: "Skeletal Wood Framing & Wall Stud Rises",
        desc: "Erecting vertical timber wall frames and hoisting triangular roof trusses onto the cured slab.",
        subject: `A highly structured pine wood framing skeleton with vertical studs and heavy roof trusses rising from the concrete foundation of ${cleanTopic}${specialText}.`,
        materials: "freshly cut, light-yellow Douglas fir timber studs with visible raw wood grain, galvanized steel joist hanger brackets, shiny zinc construction screws.",
        action: "A professional carpentry crew wearing tool belts is actively raising vertical framing walls and bracing roof trusses at heights.",
        interaction: `One carpenter uses a pneumatic framing nailer to secure studs, while two others hoist a heavy triangular truss into position, locking it onto the top plate.`,
        physics: "Rigid-body structural load-bearing: wood beams are perfectly locked with metal fasteners, showing realistic weight distribution."
      },
      {
        title: "Waterproof Cladding & Panoramic Window Sealing",
        desc: "Wrapping the building envelope in vapor barriers, mounting exterior cedar siding, and glazing large glass windows.",
        subject: `The fully enclosed exterior shell of ${cleanTopic}${specialText} undergoing horizontal cedar siding installation and window fitting.`,
        materials: "smooth reddish-brown natural cedar cladding planks, reflective silver thermal vapour wrap, pristine clear double-glazed insulated glass panes.",
        action: "Facade specialists systematically nail siding boards onto the walls while glazier technicians install large panoramic window panes.",
        interaction: `Technicians use industrial rubber suction cups to vacuum-lock and gently guide a heavy glass pane into its dark aluminum frame.`,
        physics: "Perfect structural sealing: materials are flush against each other, showing realistic contact seams and compressed rubber gaskets."
      },
      {
        title: "Finished Architectural Dream Masterpiece",
        desc: "The home stands complete with high-end painted siding, manicured garden paths, and elegant interior LED glows.",
        subject: `The breathtaking, fully completed and painted modern architectural masterpiece of ${cleanTopic}${specialText}.`,
        materials: "premium matte charcoal grey exterior siding paint, elegant clear varnished hardwood soffits, smooth grey granite pavement stones.",
        action: `The finished structure stands quiet and majestic, surrounded by beautifully manicured grass rolls and newly planted evergreen shrubs.`,
        interaction: `Integrated warm-white LED sconces on the building exterior illuminate in unison, casting elegant downward light cones on the textures.`,
        physics: "Solid architectural permanence: the heavy, finished building rests with absolute structural balance and zero geometric sliding."
      }
    ],
    general: [
      {
        title: "Comprehensive Earth Grading & Site Setup",
        desc: "Initial groundbreaking and site excavation to prepare a stable level foundation bed.",
        subject: `The initial geotechnical groundbreaking and grading site prepared for the build of ${cleanTopic}${specialText}.`,
        materials: "coarse brown earth soil, crushed aggregate stones, yellow pine layout stakes, bright neon marker lines.",
        action: "Excavators clear soil boundaries, while compact earth rollers drive back and forth to compact the loose ground flat.",
        interaction: `Workers drive timber pegs deep into the dirt boundary line, verifying grade heights with laser alignment receivers.`,
        physics: "Loose soil friction: the excavators blade lifts dirt mounds, crumbling realistically at the edges under scale-gravity forces."
      },
      {
        title: "Heavy Foundation Casting & Anchor Bolt Setting",
        desc: "Pouring concrete inside structural formwork and setting critical galvanized steel anchor bolts.",
        subject: `A solid reinforced concrete foundation slab being poured and cast within sturdy pine boundary forms for ${cleanTopic}${specialText}.`,
        materials: "wet grey cement aggregate slurry, high-tensile steel rebar grids, galvanized anchor bolts, wooden formwork panels.",
        action: "A transit concrete mixer truck pours wet grey concrete down a long metal chute, filling the foundation forms.",
        interaction: `Laborers shovel aggregate slurry into corner formwork gaps, checking the wet surface flatness with a heavy wood float.`,
        physics: "Self-leveling fluid aggregate: the concrete slurry spreads naturally inside the wooden molds, leveling out flat under gravity."
      },
      {
        title: "Skeletal framing System & Column Truss Assembly",
        desc: "Erecting vertical structural framework supports, studs, or columns to establish the building shell.",
        subject: `A rigid structural framing skeleton system rising from the cured concrete foundation of ${cleanTopic}${specialText}.`,
        materials: "freshly cut timber studs or red-oxide steel H-columns, metal connection brackets, galvanized fasteners, scaffolding.",
        action: "Erection crews raise vertical framing supports and lock heavy roof trusses into position across the structural joists.",
        interaction: `Carpenters in safety gear use pneumatic tools to secure structural brackets, aligning the framework plumb with vertical lines.`,
        physics: "Rigid truss tension: the skeletal frame structures distribute weight down to the foundation, standing with absolute load balance."
      },
      {
        title: "Weatherproofing, Siding Enclosure & Glazing",
        desc: "Enclosing the structural envelope with insulated wall sheets, cladding panels, and vacuum-sealed window panes.",
        subject: `The structural exterior envelope of ${cleanTopic}${specialText} receiving insulated siding cladding and window pane glazing.`,
        materials: "insulated siding panels, weather barrier wraps, double-glazed window frames, industrial rubber sealing gaskets.",
        action: "Cladding crews attach interlocking wall sheets to the framing studs, while glaziers seal heavy double-glazed window panels.",
        interaction: `Technicians use suction-cup grips to lift and slide large glass sheets into frames, locking them with rubber weather gaskets.`,
        physics: "Interlocking compression seams: siding panels snap flush against the frame with tight joints, showing zero gaps or material warping."
      },
      {
        title: "Completed Custom Architectural Triumph",
        desc: "The custom building stands fully complete, painted, with surrounding pathways and landscape lighting.",
        subject: `The breathtaking, fully completed and premium finished architectural masterpiece of ${cleanTopic}${specialText}.`,
        materials: "premium matte exterior paint siding, polished architectural aluminum trims, granite pavers, landscape LED fixtures.",
        action: `The completed custom structure stands finished and majestic, fully cleared of all heavy machinery, scaffolding, and tools.`,
        interaction: `Integrated external and internal LED lighting fixtures ignite simultaneously, casting a beautiful cozy glow across the building facades.`,
        physics: "Solid architectural permanence: the heavy, finished building rests with absolute structural balance on its cured base."
      }
    ]
  };

  const steps = domainKnowledge[category] || domainKnowledge.general;

  for (let sceneNum = 1; sceneNum <= 5; sceneNum++) {
    const progress = (sceneNum - 1) * 25;
    const stepData = steps[sceneNum - 1];

    // Build the final prompt using our 14-block system
    keyframes.push({
      sceneNumber: sceneNum,
      progressPercent: progress,
      title: stepData.title,
      description: stepData.desc,
      textToImagePrompt: cleanFn(buildCinematicPrompt({
        identityLock: sceneNum === 5 
          ? "Aesthetic masterclass of architectural documentary photography, ultra-premium showcase render, flawless photorealism."
          : `Aesthetic masterclass of architectural documentary photography, shot on Arri Alexa 65, Zeiss Supreme Prime lens, cinematic raw style, ultra-realistic photojournalism.`,
        subjectLock: stepData.subject,
        environmentLock: sceneNum === 5
          ? `The pristine ${userEnv} development setting, with all construction equipment, materials, and scaffolding fully cleared.`
          : `A realistic, highly detailed, and spatially anchored ${userEnv} surrounding plot, featuring neighboring buildings in crisp background focus.`,
        scaleLock: category === 'skyscraper'
          ? "Colossal skyscraper-scale construction site, accurate high-rise vertical perspective proportions."
          : "Real-world 1:1 scale construction site, accurate human-to-object spatial proportions, realistic building volumes.",
        materialLock: stepData.materials,
        action: stepData.action,
        interaction: stepData.interaction + `, utilizing ${selectedWorker}`,
        camera: cameraSpecs,
        motion: sceneNum === 5 
          ? "Completely finished static shot. The only movement is a gentle breeze softly swaying the distant landscape vegetation."
          : MOTIONS.physicalAssembly,
        lighting: lightDesc,
        atmosphere: selectedAtmosphere,
        physics: stepData.physics,
        qualityLock: QUALITY_LOCK,
        negativePrompt: NEGATIVE_PROMPTS.image
      }))
    });
  }

  // Generate transitions with highly tailored soundscape and dynamic visual timelines based on category
  const transitions = [
    {
      videoNumber: 1,
      startSceneNumber: 1,
      endSceneNumber: 2,
      title: steps[0].title + " → " + steps[1].title,
      transitionDetail: category === 'infrastructure' 
        ? "Watch as deep crawler drills extract rich core soil samples. Massive steel caisson reinforcement cages are sunk. High-pressure concrete pumps reverse, extending boom arms and spraying thick grey aggregate concrete into the cylindrical molds, self-leveling to form piers."
        : category === 'industrial'
        ? "The heavy vibratory roller compacts aggregate gravel flat. Layout pins are struck. Massive multi-axle concrete mixers back up in sequence, pouring wet grey slurry onto the bed while a wide laser-guided screed rolls over, smoothing a pristine flat industrial floor plate."
        : category === 'roadway'
        ? "The heavy drum roller compacts the clay stabilized soil. Bulldozers push limestone gravel waves flat. Massive tracked concrete pavers roll forward, extruding a thick monolithic concrete pavement slab that stands level."
        : category === 'skyscraper'
        ? "Heavy tracked excavators clear the cavernous pit. Slurry guide walls are raised. Articulating concrete boom pumps swing in, pouring viscous grey aggregate slurry onto a multi-layered rebar mesh, filling the pit level."
        : "Excavators clear soil borders. Timber formwork panels are pinned and secured. Smooth wet concrete flows from the chute of a transit mixer truck, spreading across a green rebar grid, leveled flatly by workers screeding the surface flat.",
      soundDetail: category === 'infrastructure'
        ? "Heavy low-end diesel crawler engines humming, high-torque rotary drills grinding clay rock, high-pressure hydraulic boom pump huffing, thick concrete aggregate slurry sliding down metal tubes, workers calling out over deep sub-frequency rumbling."
        : category === 'industrial'
        ? "Low-pitched rhythmic vibrations of soil compactors, metal cement chutes clanging, high-volume wet concrete splashing, rapid hum of laser-screed engines, backup beeps of multi-axle mixer trucks."
        : category === 'roadway'
        ? "Deafening roar of diesel paving engines, clashing metal hopper flaps, hot asphalt splashing, high-frequency vibratory roller hums."
        : "Heavy mechanical grinding, high-volume wet cement sloshing, crawler tractor squeaks, high-pressure hydraulic pumps, ironworker shouting."
    },
    {
      videoNumber: 2,
      startSceneNumber: 2,
      endSceneNumber: 3,
      title: steps[1].title + " → " + steps[2].title,
      transitionDetail: category === 'infrastructure'
        ? "From the cured circular concrete piers, massive structural steel I-girders are hoisted skyward by twin yellow crawler cranes. Ironworkers align the heavy connection bracket slots, bolting them under high-tension cable suspension."
        : category === 'industrial'
        ? "From the cured glossy industrial floor plate, vertical red-oxide steel H-columns are raised sequentially. Riggers guide portal frame rafters into place on high-altitude cranes, tightening heavy-duty structural bolts with impact guns."
        : category === 'roadway'
        ? "Concrete drainage trenches are cast in place. Masons lay stone block shoulders on wet mortar. Giant crane arms lift and align pre-fabricated steel overhead sign gantry columns onto foundation bolts."
        : category === 'skyscraper'
        ? "From the mass raft foundation core, central slipform concrete formworks lift hydraulically. Tower cranes hoist heavy structural steel columns skyward, raising column brackets sequentially as ironworkers bolt them."
        : "From the flat concrete foundation, vertical timber stud framing walls rise in rapid sequential steps. Carpenters raise pre-assembled wood wall sections and hoist engineered roof trusses using guide ropes, fastening them with pneumatic nail guns.",
      soundDetail: category === 'infrastructure'
        ? "High-tension crane cables groaning under weight, metal-on-concrete heavy clangs, high-impact pneumatic wrench bursts tightening massive steel bolts, wind whistling through open steel piers."
        : category === 'industrial'
        ? "Telescopic boom crane engines whining, heavy steel beams clashing together, rapid air-compressor pops, pneumatic impact gun rattle bursts, ironworker safety clips clicking."
        : category === 'roadway'
        ? "Heavy steel gantry clanks, muffle concrete scrapes, metal-on-metal bolting wrenches, air-compressor engine rumbling."
        : "Tense groan of crane cables, ironworker harness clips snapping, heavy impact wrench rattle bursts, deep tower crane hydraulic whines."
    },
    {
      videoNumber: 3,
      startSceneNumber: 3,
      endSceneNumber: 4,
      title: steps[2].title + " → " + steps[3].title,
      transitionDetail: category === 'infrastructure'
        ? "Watch as crawler cranes place modular precast deck panels onto the steel girders. Specialist highway crews spread green epoxy-coated rebar grids, casting a high-durability pavement topping coat over the steel expansion joints."
        : category === 'industrial'
        ? "The open structural steel skeleton is wrapped. Work crews hoist and snap insulated grey cladding panel sheets onto the walls. Massive rolling steel overhead garage doors are slid into vertical guide tracks."
        : category === 'roadway'
        ? "Hot-mix asphalt pavers lay a dense wearing course of steaming black asphalt. High-friction aggregate is rolled flat. Crane arms mount illuminated electronic traffic signs across the gantry structure."
        : category === 'skyscraper'
        ? "High-strength composite deck plates are poured with concrete. Spider cranes with suction pads crawl the vertical steel columns, hoisting and locking double-glazed curtain glass panels into place sequentially."
        : "The open timber skeleton is sealed as wood siding panels enclose the walls. Laborers wrap the building in silver vapor insulation. Cedar cladding boards interlock in rapid upward sequences. Massive glass window sheets are vacuum-lifted and slid into frames.",
      soundDetail: category === 'infrastructure'
        ? "Heavy concrete blocks scraping metal beams, high-speed steel rebar tie-wire wire twister clicks, continuous concrete paving machine whir, pneumatic hose hisses."
        : category === 'industrial'
        ? "Cordless impact drivers driving self-tapping metal screws, interlocking panel snaps, garage door roller guide clatter, metallic sheet resonance."
        : category === 'roadway'
        ? "Low asphalt steam hiss, heavy drum compactor rumble, crane mechanical clicks, pneumatic bolt wrenches."
        : "Suction cup release puff, metallic facade panel locking clicks, wind whistling through upper steel columns, metal bracket squeaks."
    },
    {
      videoNumber: 4,
      startSceneNumber: 4,
      endSceneNumber: 5,
      title: steps[3].title + " → " + steps[4].title,
      transitionDetail: category === 'infrastructure'
        ? "Paving machines apply asphalt across the roadway. Safety specialists bolt polished guardrails. Traffic crews spray reflective lane striping paint. Sophisticated modern LED streetlights on the bridge poles ignite in unison."
        : category === 'industrial'
        ? "The final matte coatings are sprayed. Construction scaffolding is disassembled and loaded onto flatbeds. Traffic crews paint bright white lane boundaries. External LED spotlights above truck bays ignite simultaneously."
        : category === 'roadway'
        ? "Thermoplastic spray trucks paint glowing reflective white-and-yellow lane markings. Safety guardrails are bolted. Suddenly, all overhead LED lane controls and streetlamps ignite in perfect unison."
        : category === 'skyscraper'
        ? "Exterior scaffolding and crane rigs are disassembled. Pedestrian plaza granite pavers are laid down. Suddenly, high-power decorative spine LED lights on the skyscraper crown ignite in luminous unison."
        : "Sprayers apply premium exterior paint across the siding. Scaffolding is disassembled. Landscape workers unroll vibrant green grass sod and plant shrubs. Built-in warm LED sconces on the soffits ignite in unison as day turns to evening.",
      soundDetail: category === 'infrastructure'
        ? "Low-frequency heavy roller asphalt compression, pneumatic guardrail bolt tightening, traffic paint sprayer hiss, electrical relay clicks as streetlamps ignite."
        : category === 'industrial'
        ? "Industrial paint sprayer hiss, metal scaffolding tube clatter, truck engines starting, high-power floodlight relay clicks."
        : category === 'roadway'
        ? "Continuous spray paint hiss, pneumatic guardrail wrenches, electric switch clicks, high-voltage hum."
        : "Rhythmic tile scraping, flatbed engine idling, high-power floodlight relay clicks, distant city ambient sirens."
    }
  ].map(t => {
    const videoPrompt = `Static camera fixed in one position recording a realistic construction timelapse. ${selectedCamera} Starts precisely from the previous generated Scene ${t.startSceneNumber} frame. Transition movement is fully visible and physically driven: ${t.transitionDetail} on the building of ${cleanTopic}${specialText}. Secondary movement of passing clouds and sun shadows crossing the ground is highly visible. Active construction workers operate with natural high-speed physics. No frame flickering, zero surreal morphing, realistic progressive assembly, premium 4K production quality.`;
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
