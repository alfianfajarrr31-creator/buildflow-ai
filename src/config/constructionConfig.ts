export interface Preset {
  label: string;
  value: string;
  defaults?: {
    cameraPOV: string;
    visualStyle: string;
    environment: string;
    lightingPreset: string;
    timeOfDay?: string;
  };
}

export interface EngineConfig {
  presets: Preset[];
  cameraTypes: { label: string; value: string }[];
  cameraViews: { label: string; value: string }[];
  locations: { label: string; value: string }[];
  field6Label: string; // Weather / Lighting Style / Scene Mood
  field6Options: { label: string; value: string }[];
  field7Label: string; // Time of Day / Miniature Scale / Hand Character
  field7Options: { label: string; value: string }[];
}

export const constructionConfig: EngineConfig = {
  presets: [
    {
      label: "Abandoned house renovation into a luxury two-story home with mini waterfall",
      value: "Abandoned house renovation into a luxury two-story home with mini waterfall",
      defaults: {
        cameraPOV: "Low-angle looking up",
        visualStyle: "Cinematic wide-angle architectural rendering",
        environment: "Quiet suburban neighborhood avenue",
        lightingPreset: "Cinematic Overcast weather with soft diffused lighting",
        timeOfDay: "Blue Hour Twilight"
      }
    },
    {
      label: "Empty land transformed into a modern Japanese-style house with flower garden and gazebo",
      value: "Empty land transformed into a modern Japanese-style house with flower garden and gazebo",
      defaults: {
        cameraPOV: "Front view",
        visualStyle: "Cinematic wide-angle architectural rendering",
        environment: "Serene mountain pine forest hillside",
        lightingPreset: "Natural Daylight with clear blue skies",
        timeOfDay: "Golden Hour Sunrise"
      }
    },
    {
      label: "Old warehouse renovation into a modern loft house",
      value: "Old warehouse renovation into a modern loft house",
      defaults: {
        cameraPOV: "Front view",
        visualStyle: "Time-lapse photo realism 35mm crane elevation",
        environment: "Busy urban downtown city street center",
        lightingPreset: "Cinematic Overcast weather with soft diffused lighting",
        timeOfDay: "Late Afternoon Warm Sun"
      }
    },
    {
      label: "Small alley abandoned house rebuilt into a simple two-story family home",
      value: "Small alley abandoned house rebuilt into a simple two-story family home",
      defaults: {
        cameraPOV: "Front view",
        visualStyle: "Time-lapse photo realism 35mm crane elevation",
        environment: "Quiet suburban neighborhood avenue",
        lightingPreset: "Natural Daylight with clear blue skies",
        timeOfDay: "Late Afternoon Warm Sun"
      }
    },
    {
      label: "Forest land construction into a wooden cabin with outdoor deck",
      value: "Forest land construction into a wooden cabin with outdoor deck",
      defaults: {
        cameraPOV: "Wide aerial view",
        visualStyle: "Ultra realistic construction drone timelapse camera",
        environment: "Serene mountain pine forest hillside",
        lightingPreset: "Crisp foggy atmospheric morning conditions",
        timeOfDay: "Golden Hour Sunrise"
      }
    },
    {
      label: "Beachside empty lot transformed into a minimalist villa with pool",
      value: "Beachside empty lot transformed into a minimalist villa with pool",
      defaults: {
        cameraPOV: "Wide aerial view",
        visualStyle: "Drone high-speed linear tracking hyperlapse",
        environment: "Quiet coastal suburb ocean beach backdrop",
        lightingPreset: "Direct bright sunny pristine skies",
        timeOfDay: "Bright High Noon"
      }
    },
    {
      label: "Old rooftop renovation into a small urban garden cafe",
      value: "Old rooftop renovation into a small urban garden cafe",
      defaults: {
        cameraPOV: "Low-angle looking up",
        visualStyle: "Cinematic wide-angle architectural rendering",
        environment: "Busy urban downtown city street center",
        lightingPreset: "Cinematic Overcast weather with soft diffused lighting",
        timeOfDay: "Blue Hour Twilight"
      }
    },
    {
      label: "Damaged school building renovated into a modern community library",
      value: "Damaged school building renovated into a modern community library",
      defaults: {
        cameraPOV: "Front view",
        visualStyle: "Time-lapse photo realism 35mm crane elevation",
        environment: "Quiet suburban neighborhood avenue",
        lightingPreset: "Natural Daylight with clear blue skies",
        timeOfDay: "Late Afternoon Warm Sun"
      }
    },
    {
      label: "Empty desert land transformed into a luxury glass house",
      value: "Empty desert land transformed into a luxury glass house",
      defaults: {
        cameraPOV: "Distant telephoto shot",
        visualStyle: "Drone high-speed linear tracking hyperlapse",
        environment: "Active muddy construction site layout",
        lightingPreset: "Direct bright sunny pristine skies",
        timeOfDay: "Late Afternoon Warm Sun"
      }
    },
    {
      label: "Old concrete house renovated into a warm Japandi home",
      value: "Old concrete house renovated into a warm Japandi home",
      defaults: {
        cameraPOV: "Front view",
        visualStyle: "Cinematic wide-angle architectural rendering",
        environment: "Quiet suburban neighborhood avenue",
        lightingPreset: "Natural Daylight with clear blue skies",
        timeOfDay: "Late Afternoon Warm Sun"
      }
    }
  ],
  cameraTypes: [
    { label: "Drone Shot", value: "Ultra realistic construction drone timelapse camera" },
    { label: "Crane Shot", value: "Time-lapse photo realism 35mm crane elevation" },
    { label: "Wide Angle", value: "Cinematic wide-angle architectural rendering" },
    { label: "Tracking Move", value: "Drone high-speed linear tracking hyperlapse" }
  ],
  cameraViews: [
    { label: "Front View", value: "Front view" },
    { label: "Wide Aerial View", value: "Wide aerial view" },
    { label: "Low-Angle", value: "Low-angle looking up" },
    { label: "Distant Telephoto Angle", value: "Distant telephoto shot" }
  ],
  locations: [
    { label: "Construction Site", value: "Active muddy construction site layout" },
    { label: "Urban Downtown", value: "Busy urban downtown city street center" },
    { label: "Suburbs", value: "Quiet suburban neighborhood avenue" },
    { label: "Mountain", value: "Serene mountain pine forest hillside" },
    { label: "Coastal", value: "Quiet coastal suburb ocean beach backdrop" }
  ],
  field6Label: "Weather",
  field6Options: [
    { label: "Natural Daylight", value: "Natural Daylight with clear blue skies" },
    { label: "Overcast Weather", value: "Cinematic Overcast weather with soft diffused lighting" },
    { label: "Rain / Mist", value: "Misty atmospheric light rain shower" },
    { label: "Foggy Morning", value: "Crisp foggy atmospheric morning conditions" },
    { label: "Sunny Sky", value: "Direct bright sunny pristine skies" }
  ],
  field7Label: "Time of Day",
  field7Options: [
    { label: "Golden Hour Sunrise", value: "Golden Hour Sunrise" },
    { label: "Late Afternoon Warm Sun", value: "Late Afternoon Warm Sun" },
    { label: "Blue Hour Twilight", value: "Blue Hour Twilight" },
    { label: "High Noon", value: "Bright High Noon" }
  ]
};
