import { EngineConfig } from './constructionConfig';

export const tinyWorldConfig: EngineConfig = {
  presets: [
    {
      label: "HO-scale miniature railroad layout with curved flex-tracks and plaster valley",
      value: "HO-scale miniature railroad layout with curved flex-tracks and plaster valley",
      defaults: {
        cameraPOV: "High-angle 45-degree macro view",
        visualStyle: "100mm professional close-up macro lens perspective",
        environment: "Modeler's green grid cutting mat workbench",
        lightingPreset: "Natural window light casting soft side shadows",
        timeOfDay: "HO Scale (1:87)"
      }
    },
    {
      label: "Delicate balsa wood modern forest cottage with toothpick framing",
      value: "Delicate balsa wood modern forest cottage with toothpick framing",
      defaults: {
        cameraPOV: "Eye-level miniature perspective",
        visualStyle: "Tilt-shift photographic ultra macro shot with razor-thin focus",
        environment: "Rustic oak wooden table top",
        lightingPreset: "Cozy miniature golden hour warm sunbeams",
        timeOfDay: "1:24 Detailed scale"
      }
    },
    {
      label: "Microscopic gold watch escapement wheels aligned on a polished brass plate",
      value: "Microscopic gold watch escapement wheels aligned on a polished brass plate",
      defaults: {
        cameraPOV: "Top-down bird's-eye macro view",
        visualStyle: "Tilt-shift photographic ultra macro shot with razor-thin focus",
        environment: "Professional dark craft-room hobbyist studio",
        lightingPreset: "Diffuse studio softbox overhead lighting",
        timeOfDay: "N Scale (1:160)"
      }
    },
    {
      label: "Tiny roombox vintage kitchen with wallpapered walls and clay plates",
      value: "Tiny roombox vintage kitchen with wallpapered walls and clay plates",
      defaults: {
        cameraPOV: "Macro front view",
        visualStyle: "Table-level miniature camera alignment",
        environment: "Clean marble kitchen counter corner background",
        lightingPreset: "Warm indoor incandescent bulb glow",
        timeOfDay: "1:12 Dollhouse Roombox"
      }
    },
    {
      label: "Miniature cyberpunk alleyway with pink and cyan LED neon signs",
      value: "Miniature cyberpunk alleyway with pink and cyan LED neon signs",
      defaults: {
        cameraPOV: "Eye-level miniature perspective",
        visualStyle: "100mm professional close-up macro lens perspective",
        environment: "Cozy warm-lit coffee shop window table",
        lightingPreset: "Moody cinematic spotlight with high shadow contrast",
        timeOfDay: "O Scale (1:48)"
      }
    },
    {
      label: "Small 1:87 scale landscape with liquid clear epoxy water river and green moss",
      value: "Small 1:87 scale landscape with liquid clear epoxy water river and green moss",
      defaults: {
        cameraPOV: "Top-down bird's-eye macro view",
        visualStyle: "Top-down birds-eye macro lens framing with shallow focus",
        environment: "Artisan bakery wooden preparation table",
        lightingPreset: "Natural window light casting soft side shadows",
        timeOfDay: "HO Scale (1:87)"
      }
    }
  ],
  cameraTypes: [
    { label: "Ultra Macro", value: "Tilt-shift photographic ultra macro shot with razor-thin focus" },
    { label: "100mm Macro", value: "100mm professional close-up macro lens perspective" },
    { label: "Top Macro", value: "Top-down birds-eye macro lens framing with shallow focus" },
    { label: "Table Level", value: "Table-level miniature camera alignment" }
  ],
  cameraViews: [
    { label: "Macro Front View", value: "Macro front view" },
    { label: "High-Angle 45-Degree View", value: "High-angle 45-degree macro view" },
    { label: "Top-Down Bird's-Eye", value: "Top-down bird's-eye macro view" },
    { label: "Eye-Level Miniature Angle", value: "Eye-level miniature perspective" }
  ],
  locations: [
    { label: "Kitchen Counter", value: "Clean marble kitchen counter corner background" },
    { label: "Wooden Table", value: "Rustic oak wooden table top" },
    { label: "Workbench", value: "Modeler's green grid cutting mat workbench" },
    { label: "Coffee Shop", value: "Cozy warm-lit coffee shop window table" },
    { label: "Bakery", value: "Artisan bakery wooden preparation table" },
    { label: "Studio", value: "Professional dark craft-room hobbyist studio" }
  ],
  field6Label: "Lighting Style",
  field6Options: [
    { label: "Warm Indoor", value: "Warm indoor incandescent bulb glow" },
    { label: "Studio Softbox", value: "Diffuse studio softbox overhead lighting" },
    { label: "Window Light", value: "Natural window light casting soft side shadows" },
    { label: "Golden Hour", value: "Cozy miniature golden hour warm sunbeams" },
    { label: "Moody Cinematic", value: "Moody cinematic spotlight with high shadow contrast" }
  ],
  field7Label: "Miniature Scale",
  field7Options: [
    { label: "HO Scale (1:87)", value: "HO Scale (1:87)" },
    { label: "N Scale (1:160)", value: "N Scale (1:160)" },
    { label: "O Scale (1:48)", value: "O Scale (1:48)" },
    { label: "1:12 Roombox", value: "1:12 Dollhouse Roombox" },
    { label: "1:24 Scale", value: "1:24 Detailed scale" }
  ]
};
