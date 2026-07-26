import { EngineConfig } from './constructionConfig';

export const giantHelpingConfig: EngineConfig = {
  presets: [
    {
      label: "Cooperative suspension bridge cable tensioning with giant hand assisting micro-workers",
      value: "Cooperative suspension bridge cable tensioning with giant hand assisting micro-workers",
      defaults: {
        cameraPOV: "Front perspective shot",
        visualStyle: "Locked physical eye-level scale-contrast perspective",
        environment: "Highly detailed modeler's workbench with grid lines",
        lightingPreset: "Calm professional industrial-documentary mood",
        timeOfDay: "highly detailed realistic bare skin fingers, clean manicured fingernails, natural skin creases"
      }
    },
    {
      label: "Landslide debris rescue operation using giant fingers to clear boulders and lift a trapped model truck",
      value: "Landslide debris rescue operation using giant fingers to clear boulders and lift a trapped model truck",
      defaults: {
        cameraPOV: "Low-angle looking up at descending giant hand",
        visualStyle: "Macro documentary filmmaking camera style",
        environment: "Lush green backyard grass lawn soil patch",
        lightingPreset: "Warm friendly, emotionally cooperative cinematic tone",
        timeOfDay: "rugged work-worn mature hand, faint scars, strong detailed fingers"
      }
    },
    {
      label: "Erecting a colossal ancient sandstone obelisk temple under the support of a giant human palm",
      value: "Erecting a colossal ancient sandstone obelisk temple under the support of a giant human palm",
      defaults: {
        cameraPOV: "Front perspective shot",
        visualStyle: "Locked physical eye-level scale-contrast perspective",
        environment: "Warm domestic cozy craft room workshop table",
        lightingPreset: "Cozy indoor amber light with deep atmospheric bokeh",
        timeOfDay: "gently-toned soft hand, warm skin tone, translucent pink nails with subsurface scattering"
      }
    },
    {
      label: "Adjusting a micro gear wheel tooth alignment inside a mechanical watch under a giant index fingernail",
      value: "Adjusting a micro gear wheel tooth alignment inside a mechanical watch under a giant index fingernail",
      defaults: {
        cameraPOV: "High-angle looking down",
        visualStyle: "Close slow tracking probe lens on contact points",
        environment: "Hobbyist garage workbench corner with tools",
        lightingPreset: "Clean bright professional workshop studio aesthetic",
        timeOfDay: "highly detailed realistic bare skin fingers, clean manicured fingernails, natural skin creases"
      }
    },
    {
      label: "Assembling a miniature wooden timber cabin on a grassy hill with giant hands helping",
      value: "Assembling a miniature wooden timber cabin on a grassy hill with giant hands helping",
      defaults: {
        cameraPOV: "High-angle looking down",
        visualStyle: "Macro documentary filmmaking camera style",
        environment: "Lush green backyard grass lawn soil patch",
        lightingPreset: "Warm friendly, emotionally cooperative cinematic tone",
        timeOfDay: "rugged work-worn mature hand, faint scars, strong detailed fingers"
      }
    }
  ],
  cameraTypes: [
    { label: "Macro Documentary", value: "Macro documentary filmmaking camera style" },
    { label: "Eye Level", value: "Locked physical eye-level scale-contrast perspective" },
    { label: "Overhead", value: "Overhead high-fidelity downward vertical angle" },
    { label: "Close Tracking", value: "Close slow tracking probe lens on contact points" }
  ],
  cameraViews: [
    { label: "Front Perspective View", value: "Front perspective shot" },
    { label: "High-Angle looking down", value: "High-angle looking down" },
    { label: "Locked 45-Degree Scale View", value: "Locked 45-degree scale comparison view" },
    { label: "Low-Angle looking up", value: "Low-angle looking up at descending giant hand" }
  ],
  locations: [
    { label: "Workbench", value: "Highly detailed modeler's workbench with grid lines" },
    { label: "Garage", value: "Hobbyist garage workbench corner with tools" },
    { label: "Kitchen", value: "Clean home kitchen stone-topped bench area" },
    { label: "Craft Room", value: "Warm domestic cozy craft room workshop table" },
    { label: "Garden", value: "Lush green backyard grass lawn soil patch" }
  ],
  field6Label: "Scene Mood",
  field6Options: [
    { label: "Warm Friendly", value: "Warm friendly, emotionally cooperative cinematic tone" },
    { label: "Professional Workshop", value: "Clean bright professional workshop studio aesthetic" },
    { label: "Cozy Indoor", value: "Cozy indoor amber light with deep atmospheric bokeh" },
    { label: "High Energy", value: "High energy dramatic scene with sparkling particles" },
    { label: "Calm Documentary", value: "Calm professional industrial-documentary mood" }
  ],
  field7Label: "Hand Character",
  field7Options: [
    { label: "Clean Bare Hand", value: "highly detailed realistic bare skin fingers, clean manicured fingernails, natural skin creases" },
    { label: "Work-Worn Hand", value: "rugged work-worn mature hand, faint scars, strong detailed fingers" },
    { label: "Soft Warm-Toned Hand", value: "gently-toned soft hand, warm skin tone, translucent pink nails with subsurface scattering" },
    { label: "White Cotton Glove", value: "pristine white archival cotton glove worn on the giant assisting hand" },
    { label: "Leather Work Glove", value: "tough yellow-brown leather work safety glove worn by the helper hand" }
  ]
};
