import { useState, FormEvent, useEffect, useRef } from 'react';
import { 
  Building2, 
  ChevronRight, 
  Copy, 
  Check, 
  Sparkles, 
  Video, 
  Image as ImageIcon, 
  Volume2, 
  Sliders, 
  Youtube, 
  Facebook, 
  Instagram,
  Search,
  HelpCircle, 
  RefreshCw,
  HardHat,
  Download,
  AlertCircle
} from 'lucide-react';
import { 
  BuildFlowInput, 
  BuildFlowOutput, 
  getMockOutput,
  cleanForbiddenWords,
  formatBuildFlowOutput,
  limitToMaxChars,
} from './promptEngine';
import { constructionConfig } from './config/constructionConfig';
import { tinyWorldConfig } from './config/tinyWorldConfig';
import { giantHelpingConfig } from './config/giantHelpingConfig';

export default function App() {
  // 1. Core input states with compliant MVP default values matching first preset's defaults
  const [inputs, setInputs] = useState<BuildFlowInput>(() => {
    const initialPreset = constructionConfig.presets[0];
    return {
      projectTopic: initialPreset.value,
      aiPlatform: 'Kling AI / Veo 3',
      cameraPOV: initialPreset.defaults?.cameraPOV || constructionConfig.cameraViews[0].value,
      visualStyle: initialPreset.defaults?.visualStyle || constructionConfig.cameraTypes[0].value,
      environment: initialPreset.defaults?.environment || constructionConfig.locations[0].value,
      lightingPreset: initialPreset.defaults?.lightingPreset || constructionConfig.field6Options[0].value,
      timeOfDay: initialPreset.defaults?.timeOfDay || constructionConfig.field7Options[0].value,
      specialFeature: '',
      captionLanguage: 'English',
      engineMode: 'construction'
    };
  });

  // Preset tracking states
  const [presetOption, setPresetOption] = useState<string>(constructionConfig.presets[0].value);
  const [customTopic, setCustomTopic] = useState<string>('');

  const getConfigByMode = (mode?: string) => {
    switch (mode) {
      case 'tinyworld':
        return tinyWorldConfig;
      case 'gianthelping':
        return giantHelpingConfig;
      case 'construction':
      default:
        return constructionConfig;
    }
  };

  const currentConfig = getConfigByMode(inputs.engineMode);

  // Track previous engine mode to detect change transitions
  const prevEngineModeRef = useRef<string>('construction');

  useEffect(() => {
    if (prevEngineModeRef.current !== inputs.engineMode) {
      prevEngineModeRef.current = inputs.engineMode || 'construction';
      const config = getConfigByMode(inputs.engineMode);
      const defaultPresetValue = config.presets[0]?.value || '';
      const presetObj = config.presets.find(p => p.value === defaultPresetValue);
      
      setPresetOption(defaultPresetValue);
      setCustomTopic('');
      setInputs(prev => ({
        ...prev,
        projectTopic: defaultPresetValue,
        cameraPOV: presetObj?.defaults?.cameraPOV || config.cameraViews[0]?.value || '',
        visualStyle: presetObj?.defaults?.visualStyle || config.cameraTypes[0]?.value || '',
        environment: presetObj?.defaults?.environment || config.locations[0]?.value || '',
        lightingPreset: presetObj?.defaults?.lightingPreset || config.field6Options[0]?.value || '',
        timeOfDay: presetObj?.defaults?.timeOfDay || config.field7Options[0]?.value || ''
      }));
    }
  }, [inputs.engineMode]);

  const handlePresetChange = (val: string) => {
    setPresetOption(val);
    if (val === '') {
      setInputs(prev => ({ ...prev, projectTopic: '' }));
    } else if (val === 'Others') {
      setInputs(prev => ({ ...prev, projectTopic: customTopic }));
    } else {
      const selectedPreset = currentConfig.presets.find(p => p.value === val);
      if (selectedPreset && selectedPreset.defaults) {
        setInputs(prev => ({
          ...prev,
          projectTopic: val,
          cameraPOV: selectedPreset.defaults.cameraPOV,
          visualStyle: selectedPreset.defaults.visualStyle,
          environment: selectedPreset.defaults.environment,
          lightingPreset: selectedPreset.defaults.lightingPreset,
          timeOfDay: selectedPreset.defaults.timeOfDay || prev.timeOfDay
        }));
      } else {
        setInputs(prev => ({ ...prev, projectTopic: val }));
      }
    }
  };

  const handleCustomTopicChange = (val: string) => {
    setCustomTopic(val);
    setInputs(prev => ({ ...prev, projectTopic: val }));
  };

  // 2. Active output state
  const [output, setOutput] = useState<BuildFlowOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState<string>('');
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});
  const [activeTab, setActiveTab] = useState<'all' | 'raw' | 'image' | 'video' | 'audio'>('all');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // References to track running intervals/timeouts and component mount status
  const generationIntervalRef = useRef<any>(null);
  const offlineTimeoutRef = useRef<any>(null);
  const isMountedRef = useRef<boolean>(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (generationIntervalRef.current) clearInterval(generationIntervalRef.current);
      if (offlineTimeoutRef.current) clearInterval(offlineTimeoutRef.current);
    };
  }, []);

  // Resilient fallback clipboard copy (essential for sandboxed iframe environments)
  const copyToClipboardFallback = (text: string): boolean => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    // Keep fixed off-screen position to prevent scrolling or focusing issues
    textArea.style.position = "fixed";
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    let success = false;
    try {
      success = document.execCommand("copy");
    } catch (err) {
      console.warn("Resilient copy fallback failed:", err);
    }
    document.body.removeChild(textArea);
    return success;
  };

  // Utility to handle clip copy with robust fallback methods
  const handleCopyToClipboard = (text: string, id: string) => {
    const safeText = cleanForbiddenWords(text);
    
    const triggerCopiedLabel = () => {
      if (!isMountedRef.current) return;
      setCopiedStates(prev => ({ ...prev, [id]: true }));
      setTimeout(() => {
        if (isMountedRef.current) {
          setCopiedStates(prev => ({ ...prev, [id]: false }));
        }
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(safeText)
        .then(() => {
          triggerCopiedLabel();
        })
        .catch((err) => {
          console.warn("Clipboard API failed, running fallback copy method:", err);
          const success = copyToClipboardFallback(safeText);
          if (success) triggerCopiedLabel();
        });
    } else {
      const success = copyToClipboardFallback(safeText);
      if (success) triggerCopiedLabel();
    }
  };

  // Helper to generate key-specific toast tracking
  const getCopyLabel = (id: string) => copiedStates[id] ? 'Copied!' : 'Copy';

  // Local Offline/Mock Generator when Live API falls back or fails
  const runMockGenerator = () => {
    if (offlineTimeoutRef.current) clearInterval(offlineTimeoutRef.current);
    if (generationIntervalRef.current) clearInterval(generationIntervalRef.current);

    setErrorMsg(null);
    setIsGenerating(true);
    setGenerationStep('🏗️ Initializing offline prompt builder...');

    const mode = inputs.engineMode || 'construction';
    const steps = mode === 'tinyworld' ? [
      '🔍 Aligning tilt-shift focal lens (Tiny World)...',
      '🧸 Positioning miniature miniature scaffolding elements...',
      '🎨 Applying stop-motion speed frames...',
      '📦 Assembling miniature blueprint models and prompts...'
    ] : mode === 'gianthelping' ? [
      '🤝 Establishing hand-to-worker cooperation scale (Giant Helping)...',
      '🖐️ Calibrating giant hand anatomical detail textures...',
      '📏 Simulating physical contact and scale friction...',
      '🛠️ Formulating giant assisting timelapse instructions...'
    ] : [
      '🏗️ Clearing terrain & laying out safety grids (Offline mode)...',
      '🚜 Excavating foundations at fixed focal point...',
      '🧱 Pouring concrete matching stable horizon...',
      '🛠️ Assembling wood framing layout (workers active)...',
      '✨ Applying lighting preset and preparing copy-ready prompts...'
    ];

    let currentStepIndex = 0;
    setGenerationStep(steps[0]);

    offlineTimeoutRef.current = setInterval(() => {
      currentStepIndex++;
      if (currentStepIndex < steps.length) {
        setGenerationStep(steps[currentStepIndex]);
      } else {
        if (offlineTimeoutRef.current) clearInterval(offlineTimeoutRef.current);

        const customOutput = getMockOutput(mode, inputs);
        setOutput(customOutput);
        setIsGenerating(false);
      }
    }, 400);
  };

  // Secure Live Server-side API Generation Call
  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!presetOption) {
      setErrorMsg("Please select a project topic or choose Others to write your own idea.");
      return;
    }
    
    if (presetOption === 'Others') {
      const trimmed = customTopic.trim();
      if (!trimmed) {
        setErrorMsg("Please write your custom construction idea.");
        return;
      }
      if (trimmed.length < 4) {
        setErrorMsg("Please write a descriptive custom idea of at least 4 characters.");
        return;
      }
    }

    if (offlineTimeoutRef.current) clearInterval(offlineTimeoutRef.current);
    if (generationIntervalRef.current) clearInterval(generationIntervalRef.current);

    setIsGenerating(true);
    setErrorMsg(null);
    setGenerationStep("📡 Dispatching site plan to Gemini processor...");

    // Periodic site reporting messages during generation to enhance dynamic feel
    const mode = inputs.engineMode || 'construction';
    const steps = mode === 'tinyworld' ? [
      "🔍 Calibrating micro-aperture tilt-shift lensing...",
      "📡 Transferring miniature grid specs to Gemini...",
      "🧸 Generating stop-motion keyframe stages...",
      "✨ Polishing diorama timelapse details..."
    ] : mode === 'gianthelping' ? [
      "🤝 Preparing micro-scale cooperation mechanics...",
      "📡 Dispatching hand anatomical textures to Gemini...",
      "🖐️ Balancing giant fingers with 1:87 scale workers...",
      "✨ Calibrating high-fidelity contact friction models..."
    ] : [
      "🏗️ Analyzing site layout parameters...",
      "📡 Contacting Gemini Live Builder Server...",
      "🧱 Generating locked-POV start frame blueprints...",
      "🛠️ Structuring sequential timelapse video directions...",
      "✨ Assembling social captions and polishing codeboxes..."
    ];
    let stepIdx = 0;
    generationIntervalRef.current = setInterval(() => {
      if (stepIdx < steps.length - 1) {
        stepIdx++;
        setGenerationStep(steps[stepIdx]);
      }
    }, 1800);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(inputs)
      });

      if (generationIntervalRef.current) clearInterval(generationIntervalRef.current);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        let customErr = "";
        if (errorData.code) {
          customErr += `Generation failed: ${errorData.code}`;
        } else {
          customErr += errorData.error || `Server responded with unscheduled status: ${response.status}`;
        }
        if (errorData.detail) {
          customErr += `\nDetail: ${errorData.detail}`;
        } else if (errorData.code && errorData.error) {
          customErr += `\nDetail: ${errorData.error}`;
        }
        throw new Error(customErr);
      }

      const generatedData: BuildFlowOutput = await response.json();
      setOutput(generatedData);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Could not successfully generate prompt package from API.");
    } finally {
      if (generationIntervalRef.current) {
        clearInterval(generationIntervalRef.current);
      }
      setIsGenerating(false);
    }
  };

  // Export fully built prompt blueprint to a clean markdown document
  const exportToMarkdown = () => {
    if (!output) return;
    const cleanTopic = inputs.projectTopic || "Custom_Build";

    const blob = new Blob([output.formattedOutput], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `BuildFlow_Blueprint_${cleanTopic.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // One-click Copy of All Output contents
  const copyAllOutput = () => {
    if (!output) return;
    handleCopyToClipboard(output.formattedOutput, 'copy-all');
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-800 font-sans selection:bg-orange-500 selection:text-white pb-16">
      
      {/* Dynamic Ribbon Warning Banner for Locked POV compliance */}
      <div className="bg-neutral-900 border-b border-orange-500 py-2 px-4 shadow-sm text-center">
        <p className="text-xs text-orange-400 font-mono flex items-center justify-center gap-2 tracking-wider">
          <span className="inline-block w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
          SAFETY PROTOCOL ACTIVE: CAMERA LOCKED-OFF (STATIC POV) • FORBIDDEN WORD FILTER ARMED
        </p>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 mt-8">
        
        {/* Header Block with Architectural Touch */}
        <header className="mb-10 text-center" id="aistudio-header">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full border border-neutral-200 text-xs font-semibold text-neutral-600 mb-4 shadow-sm">
            <HardHat className="w-4 h-4 text-orange-500" />
            <span>PROJECT PHASE: ARC 3 — SITE CONTROL ROOM</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-neutral-900 flex items-center justify-center gap-3">
            BuildFlow <span className="bg-orange-500 text-white px-2.5 py-0.5 rounded text-2xl font-mono tracking-tighter">AI</span>
          </h1>
          <p className="mt-2 text-neutral-500 text-sm max-w-xl mx-auto">
            Lightweight single-page Construction Timelapse Prompt Generator. Focused strictly on generating 5-scene progressive workflows for AI videographers.
          </p>
        </header>

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Settings (Span 5) */}
          <section className="lg:col-span-5 bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden" id="form-section">
            <div className="border-b border-neutral-100 px-6 py-4 bg-neutral-50 flex items-center justify-between">
              <h2 className="font-semibold text-neutral-900 flex items-center gap-2 text-sm uppercase tracking-wide">
                <Sliders className="w-4 h-4 text-orange-500" />
                Build Site Specifications
              </h2>
              <span className="text-xs text-neutral-400 font-mono">STEP 1</span>
            </div>

            <form onSubmit={handleGenerate} className="p-6 space-y-4">
              
              {/* Feature 0: Select Timelapse Prompt Engine */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                  0. Select Prompt Engine Mode *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'construction', label: 'Construction', desc: 'Realistic standard' },
                    { id: 'tinyworld', label: 'Tiny World', desc: 'Miniature diorama' },
                    { id: 'gianthelping', label: 'Giant Helping', desc: 'Giant hand & micro crew' }
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setInputs(prev => ({ ...prev, engineMode: mode.id as any }));
                        // If demo/placeholder results are currently shown, refresh them smoothly
                        if (output) {
                          setOutput(null);
                        }
                      }}
                      className={`p-2.5 rounded border transition-all flex flex-col items-center justify-center text-center ${
                        (inputs.engineMode || 'construction') === mode.id
                          ? 'border-orange-500 bg-orange-50 text-orange-600 ring-1 ring-orange-500'
                          : 'border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 hover:border-neutral-300'
                      }`}
                    >
                      <span className="text-xs font-bold">{mode.label}</span>
                      <span className="text-[9px] text-neutral-400 mt-0.5 leading-none">{mode.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Feature 1: Project Topic */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5" id="topic-label">
                  1. Project Topic *
                </label>
                <select
                  id="preset-topic-select"
                  value={presetOption}
                  onChange={e => handlePresetChange(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-sm bg-white"
                  required
                >
                  <option value="">-- Select project topic --</option>
                  {currentConfig.presets.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                  <option value="Others">Others / Custom Idea</option>
                </select>

                {presetOption === 'Others' && (
                  <div className="mt-3.5 space-y-1.5 animate-fadeIn">
                    <label className="block text-[11px] font-bold text-neutral-500 uppercase tracking-wider" id="custom-topic-label">
                      {inputs.engineMode === 'tinyworld' 
                        ? 'Describe Custom Diorama Idea *' 
                        : inputs.engineMode === 'gianthelping' 
                        ? 'Describe Custom Assistance Idea *' 
                        : 'Describe Custom Construction Idea *'}
                    </label>
                    <textarea
                      id="custom-topic-input"
                      value={customTopic}
                      onChange={e => handleCustomTopicChange(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-neutral-300 rounded cursor-text focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-sm transition-colors text-neutral-800"
                      placeholder={inputs.engineMode === 'tinyworld' 
                        ? 'Example: A tiny magical potion brewery inside an antique glass bottle' 
                        : inputs.engineMode === 'gianthelping' 
                        ? 'Example: A giant hand carefully soldering a hair-thin wire on a green microchip' 
                        : 'Example: Renovating an old gas station into a futuristic roadside cafe'}
                      required
                    />
                  </div>
                )}
                <p className="text-[11px] text-neutral-400 mt-1">Specify what structure is erected gradually.</p>
              </div>

              {/* Feature 2: AI Platform Selector */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  2. AI Video Engine
                </label>
                <select 
                  value={inputs.aiPlatform}
                  onChange={e => setInputs({...inputs, aiPlatform: e.target.value})}
                  className="w-full px-3 py-2 border border-neutral-300 rounded focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-sm"
                >
                  <option value="Kling AI / Veo 3">Kling AI / Veo 3 (Optimized)</option>
                  <option value="Hailuo AI MiniMax">Hailuo AI MiniMax (Pro)</option>
                  <option value="Grok 2 Image & Video">Grok 2 Image & Video</option>
                  <option value="Luma Dream Machine">Luma Dream Machine 2.0</option>
                </select>
              </div>

              {/* Grid for parameters */}
              <div className="grid grid-cols-2 gap-4">
                {/* Feature 3: POV */}
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    3. Camera POV
                  </label>
                  <select 
                    value={inputs.cameraPOV}
                    onChange={e => setInputs({...inputs, cameraPOV: e.target.value})}
                    className="w-full px-2 py-1.5 border border-neutral-300 rounded text-xs focus:outline-none focus:border-orange-500"
                  >
                    {currentConfig.cameraViews.map((v) => (
                      <option key={v.value} value={v.value}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Feature 4: Visual Style */}
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    4. Visual Style
                  </label>
                  <select 
                    value={inputs.visualStyle}
                    onChange={e => setInputs({...inputs, visualStyle: e.target.value})}
                    className="w-full px-2 py-1.5 border border-neutral-300 rounded text-xs focus:outline-none focus:border-orange-500"
                  >
                    {currentConfig.cameraTypes.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Feature 5: Environment */}
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    5. Location
                  </label>
                  <select 
                    value={inputs.environment}
                    onChange={e => setInputs({...inputs, environment: e.target.value})}
                    className="w-full px-2 py-1.5 border border-neutral-300 rounded text-xs focus:outline-none focus:border-orange-500 bg-white"
                  >
                    {currentConfig.locations.map((loc) => (
                      <option key={loc.value} value={loc.value}>
                        {loc.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Feature 6: Dynamic Weather / Mood / Lighting Style */}
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    6. {currentConfig.field6Label}
                  </label>
                  <select 
                    value={inputs.lightingPreset}
                    onChange={e => setInputs({...inputs, lightingPreset: e.target.value})}
                    className="w-full px-2 py-1.5 border border-neutral-300 rounded text-xs focus:outline-none focus:border-orange-500 bg-white"
                  >
                    {currentConfig.field6Options.map((l) => (
                      <option key={l.value} value={l.value}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Feature 7: Dynamic Time of Day / Scale / Hand Character */}
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    7. {currentConfig.field7Label}
                  </label>
                  <select 
                    value={inputs.timeOfDay || ''}
                    onChange={e => setInputs({...inputs, timeOfDay: e.target.value})}
                    className="w-full px-2 py-1.5 border border-neutral-300 rounded text-xs focus:outline-none focus:border-orange-500 bg-white"
                  >
                    {currentConfig.field7Options.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Feature 8: Special Feature Add-on */}
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5 font-sans">
                    8. Accent Feature (Optional)
                  </label>
                  <input 
                    type="text" 
                    value={inputs.specialFeature || ''}
                    onChange={e => setInputs({...inputs, specialFeature: e.target.value})}
                    className="w-full px-3 py-1.5 border border-neutral-300 rounded focus:outline-none focus:border-orange-500 text-xs"
                    placeholder={
                      inputs.engineMode === 'tinyworld'
                        ? "e.g. microscopic solder joints, micro led fibers"
                        : inputs.engineMode === 'gianthelping'
                        ? "e.g. gentle thumb pressure, giant finger shadow"
                        : "e.g. subtle rain, high-intensity safety sparks"
                    }
                  />
                </div>
              </div>

              {/* Feature 9: Caption Language */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  9. Caption Language Target
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['English', 'Indonesian', 'Bilingual'].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setInputs({...inputs, captionLanguage: lang as any})}
                      className={`py-1.5 rounded text-xs font-medium border transition-all ${
                        inputs.captionLanguage === lang 
                          ? 'border-orange-500 bg-orange-50 text-orange-600 ring-1 ring-orange-500 font-bold' 
                          : 'border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isGenerating}
                  className={`w-full py-3 px-6 font-bold text-sm tracking-wider uppercase rounded flex items-center justify-center gap-2 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    isGenerating 
                      ? 'bg-neutral-200 text-neutral-500 border border-neutral-300 cursor-not-allowed' 
                      : 'bg-orange-500 hover:bg-orange-600 text-white border-b-2 border-orange-700 scale-[1.01]'
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-orange-500" />
                      <span>{generationStep}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate Prompt Package</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </section>

          {/* Right Column: Prompt Core Output Display (Span 7) */}
          <section className="lg:col-span-7 bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden" id="output-section">
            <div className="border-b border-neutral-100 px-6 py-4 bg-neutral-50 flex items-center justify-between">
              <h2 className="font-semibold text-neutral-900 flex items-center gap-2 text-sm uppercase tracking-wide">
                <Video className="w-4 h-4 text-orange-500" />
                Prompt Blueprint Output
              </h2>
              {output && (
                <div className="flex gap-2 text-xs">
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded font-mono font-bold flex items-center gap-1 animate-fadeIn">
                    <Check className="w-3 h-3" /> STATICS PASS
                  </span>
                </div>
              )}
            </div>

            {/* Live API Error and Failsafe Fallback recommendation */}
            {errorMsg && (
              <div className="p-5 border-b border-rose-100 bg-rose-50 text-rose-900 space-y-3.5 animate-fadeIn">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-rose-900">Live Gemini Generation Failed</h3>
                    <p className="text-xs text-rose-700 leading-relaxed">
                      Error: <code className="font-mono bg-rose-100 px-1 py-0.5 rounded text-[11px] font-bold block whitespace-pre-wrap mt-1">{errorMsg}</code>
                    </p>
                    <p className="text-xs text-rose-600 leading-relaxed">
                      This is normal if your <strong>GEMINI_API_KEY</strong> environment variable is not configured yet or has expired. You can use the local offline generator to assemble the prompt packages immediately.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2.5 pl-8">
                  <button
                     onClick={runMockGenerator}
                     className="text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 py-1.5 px-3 rounded transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Run Local Offline Builder</span>
                  </button>
                  <button
                    onClick={() => setErrorMsg(null)}
                    className="text-xs font-semibold text-rose-700 hover:text-rose-900 py-1.5 px-3 rounded border border-rose-200 hover:bg-rose-100/50 transition-all"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* Empty State before Generate */}
            {!output && !isGenerating && (
              <div className="px-6 py-20 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-neutral-50 border border-dashed border-neutral-300 flex items-center justify-center text-neutral-400">
                  <Building2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-neutral-800 text-sm">No Foundation Formed Yet</h3>
                  <p className="text-xs text-neutral-500 max-w-sm">
                    Enter your project topic above and click the generate button. BuildFlow AI will assemble a custom 5-scene locked-perspective prompt set.
                  </p>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row gap-2">
                  <button 
                    onClick={() => {
                      // Trigger loaded sample directly
                      const mode = inputs.engineMode || 'construction';
                      setInputs(prev => ({
                        ...prev,
                        projectTopic: prev.projectTopic || 'A custom modular beach house cabin'
                      }));
                      if (!inputs.projectTopic) {
                        setPresetOption('Others');
                        setCustomTopic('A custom modular beach house cabin');
                      }
                      setOutput(getMockOutput(mode, {
                        ...inputs,
                        projectTopic: inputs.projectTopic || 'A custom modular beach house cabin'
                      }));
                    }}
                    className="text-xs text-orange-500 hover:text-orange-600 font-bold border border-orange-200 hover:border-orange-300 bg-orange-50/50 py-1.5 px-3 rounded transition-all flex items-center gap-1.5"
                  >
                    <span>Load Current Engine Demo</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => {
                      setInputs(prev => ({
                        ...prev,
                        projectTopic: prev.projectTopic || 'Modern minimalist structure with floor-to-ceiling glass'
                      }));
                      if (!inputs.projectTopic) {
                        setPresetOption('Others');
                        setCustomTopic('Modern minimalist structure with floor-to-ceiling glass');
                      }
                      runMockGenerator();
                    }}
                    className="text-xs text-neutral-600 hover:text-neutral-700 font-semibold border border-neutral-200 bg-white py-1.5 px-3 rounded transition-all flex items-center gap-1.5"
                  >
                    <span>Instant Offline Generator</span>
                    <Sparkles className="w-3 h-3 text-orange-500" />
                  </button>
                </div>
              </div>
            )}

            {/* Simulated Loading Skeleton */}
            {isGenerating && (
              <div className="p-6 space-y-6 animate-pulse">
                <div className="h-6 bg-neutral-100 rounded w-1/3"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-neutral-100 rounded w-full"></div>
                  <div className="h-4 bg-neutral-100 rounded w-5/6"></div>
                  <div className="h-4 bg-neutral-100 rounded w-4/5"></div>
                </div>
                <div className="border border-dashed border-neutral-200 rounded-lg p-4 space-y-2">
                  <div className="h-5 bg-neutral-100 rounded w-1/4"></div>
                  <div className="h-10 bg-neutral-50 rounded w-full"></div>
                </div>
                <div className="border border-dashed border-neutral-200 rounded-lg p-4 space-y-2">
                  <div className="h-5 bg-neutral-100 rounded w-1/4"></div>
                  <div className="h-10 bg-neutral-50 rounded w-full"></div>
                </div>
              </div>
            )}

            {/* Generated Outputs Screen */}
            {output && !isGenerating && (
              <div className="divide-y divide-neutral-100 animate-fadeIn">
                
                {/* Visual Settings Overview Card */}
                <div className="p-6 bg-orange-50/30">
                  <h3 className="text-xs font-bold text-orange-700 uppercase tracking-widest mb-3 flex items-center gap-1.5 font-mono">
                    <Sliders className="w-3.5 h-3.5 text-orange-500" />
                    AI Platform Parameters & Setup — {inputs.engineMode?.toUpperCase() || 'CONSTRUCTION'} ENGINE
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="bg-white p-2.5 rounded border border-neutral-200 text-xs">
                      <div className="text-neutral-400 mb-0.5 text-[9px] font-mono">PLATFORM</div>
                      <div className="font-bold text-neutral-800">{inputs.aiPlatform}</div>
                    </div>
                    <div className="bg-white p-2.5 rounded border border-neutral-200 text-xs">
                      <div className="text-neutral-400 mb-0.5 text-[9px] font-mono">TIMELAPSE SEGMENTS</div>
                      <div className="font-bold text-neutral-800">4 Unbroken Transitions</div>
                    </div>
                    <div className="bg-white p-2.5 rounded border border-neutral-200 text-xs">
                      <div className="text-neutral-400 mb-0.5 text-[9px] font-mono">CAMERA PERSPECTIVE</div>
                      <div className="font-bold text-neutral-800">Static Locked-off View</div>
                    </div>
                    <div className="bg-white p-2.5 rounded border border-neutral-200 text-xs">
                      <div className="text-neutral-400 mb-0.5 text-[9px] font-mono">KEYFRAMES DEFINED</div>
                      <div className="font-bold text-neutral-800">5 Progressive Keys</div>
                    </div>
                  </div>

                  {/* Copy all suggested engine flags tag */}
                  <div className="mt-3 bg-white p-3 rounded border border-neutral-200 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                    <div className="text-xs">
                      <span className="font-bold text-neutral-700">Recommended Flags:</span>{' '}
                      <code className="text-xs font-mono text-orange-600 bg-neutral-50 px-1 py-0.5 rounded">
                        {output.klingSettings}
                      </code>
                    </div>
                    <button
                      onClick={() => handleCopyToClipboard(output.klingSettings, 'flags')}
                      className="text-[11px] font-bold text-neutral-600 hover:text-orange-500 transition-colors uppercase font-mono border border-neutral-200 hover:border-neutral-300 rounded py-1.5 px-3 flex items-center justify-center gap-1 shadow-sm bg-neutral-50"
                    >
                      {copiedStates['flags'] ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{getCopyLabel('flags')}</span>
                    </button>
                  </div>

                  {/* Copy all/Export all action buttons bar */}
                  <div className="mt-3 bg-neutral-100/50 p-3.5 rounded border border-neutral-200 flex flex-col sm:flex-row gap-3 justify-between items-center">
                    <div className="text-xs text-neutral-500 font-medium font-mono">
                      🚀 Blueprint Package Options:
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        onClick={copyAllOutput}
                        className="flex-1 sm:flex-initial text-xs font-bold text-neutral-700 bg-white hover:bg-neutral-50 border border-neutral-300 rounded-lg py-2 px-4 flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                      >
                        {copiedStates['copy-all'] ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-neutral-500" />}
                        <span>{copiedStates['copy-all'] ? 'All Copied!' : 'Copy All Output'}</span>
                      </button>
                      <button
                        onClick={exportToMarkdown}
                        className="flex-1 sm:flex-initial text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 border border-orange-600 rounded-lg py-2 px-4 flex items-center justify-center gap-1.5 transition-colors shadow-xs hover:shadow"
                      >
                        <Download className="w-3.5 h-3.5 text-white/90" />
                        <span>Export as Markdown (.md)</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tab Filtering System */}
                <div className="px-6 py-2.5 bg-neutral-50 border-b border-neutral-100 flex items-center justify-between flex-wrap gap-2">
                  <div className="text-xs font-semibold text-neutral-500 font-mono">FILTER SCOPE:</div>
                  <div className="flex gap-1" id="filter-tabs">
                    {[
                      { id: 'all', label: 'Complete Blueprint' },
                      { id: 'raw', label: 'Final Copy-Paste Output' },
                      { id: 'image', label: 'T2I Keyframes' },
                      { id: 'video', label: 'I2V Transitions' },
                      { id: 'audio', label: 'SFX Audio Prompts' },
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-3 py-1 rounded text-xs font-medium cursor-pointer transition-all ${
                          activeTab === tab.id 
                            ? 'bg-neutral-800 text-white font-semibold' 
                            : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* raw Final Copy-Paste Output */}
                {(activeTab === 'raw') && (
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-orange-500" />
                        <h3 className="font-bold text-xs text-neutral-900 uppercase tracking-widest font-mono">
                          Final Copy-Paste Output
                        </h3>
                      </div>
                      <button
                        onClick={copyAllOutput}
                        className="text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 border border-orange-600 rounded-lg py-2 px-4 flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                      >
                        {copiedStates['copy-all'] ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5 text-white/95" />}
                        <span>{copiedStates['copy-all'] ? 'All Copied!' : 'Copy Full Final Output'}</span>
                      </button>
                    </div>

                    <div className="relative">
                      <textarea
                        readOnly
                        value={output.formattedOutput}
                        className="w-full text-xs font-mono bg-neutral-900 text-neutral-200 p-4 rounded-lg border border-neutral-800 shadow-inner h-[500px] focus:outline-none resize-y"
                      />
                    </div>
                  </div>
                )}

                {/* 1. TEXT TO IMAGE KEYFRAMES */}
                {(activeTab === 'all' || activeTab === 'image') && (
                  <div className="p-6 space-y-6">
                    <div className="flex items-center gap-2 border-b border-neutral-200 pb-3">
                      <ImageIcon className="w-4 h-4 text-orange-500" />
                      <h3 className="font-bold text-xs text-neutral-900 uppercase tracking-widest font-mono">
                        ## 1. TEXT TO IMAGE KEYFRAMES
                      </h3>
                    </div>

                    <div className="space-y-8">
                      {output.keyframes.map((kf, idx) => (
                        <div key={kf.sceneNumber} className="relative pl-6 border-l-2 border-orange-500 space-y-2.5" id={`keyframe-card-${kf.sceneNumber}`}>
                          {/* Timeline Node Badge with Orange Highlight */}
                          <div className="absolute -left-3.5 top-0 bg-orange-600 text-white text-[11px] font-mono font-black w-7 h-7 rounded-full flex items-center justify-center shadow-sm">
                            {kf.sceneNumber}
                          </div>

                          {/* Header Title Grid */}
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <span className="text-[10px] font-bold font-mono tracking-widest text-orange-600 uppercase">
                                Scene {kf.sceneNumber} — {kf.progressPercent}% Progress
                              </span>
                              <h4 className="text-md font-bold text-neutral-900 mt-0.5">{kf.title}</h4>
                            </div>
                          </div>

                          <div className="bg-neutral-50 p-3 rounded border border-neutral-200 text-xs text-neutral-700 font-sans leading-relaxed">
                            {kf.description}
                          </div>

                          {/* Text to Image CodeBox */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs text-neutral-500 font-medium font-mono">
                              <span className="text-[11px] font-semibold text-neutral-700">Text-to-Image Prompt (Keyframe Generator)</span>
                              <span className="text-[10px] text-neutral-400">INPUT TO GENERATOR</span>
                            </div>
                            <div className="relative group">
                              <textarea 
                                readOnly
                                value={kf.textToImagePrompt}
                                className="w-full text-xs font-mono bg-neutral-900 text-neutral-200 p-3 rounded-md border border-neutral-800 shadow-inner h-20 focus:outline-none resize-none"
                              />
                              <button
                                onClick={() => handleCopyToClipboard(kf.textToImagePrompt, `kf-${idx}`)}
                                className="absolute right-2.5 top-2.5 bg-neutral-800 text-neutral-300 hover:text-white py-1.5 px-3 rounded border border-neutral-700 text-xs font-mono hover:bg-neutral-700 transition-colors flex items-center gap-1.5 shadow"
                              >
                                {copiedStates[`kf-${idx}`] ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                <span>{getCopyLabel(`kf-${idx}`)}</span>
                              </button>
                            </div>
                          </div>

                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. IMAGE TO VIDEO TRANSITIONS */}
                {(activeTab === 'all' || activeTab === 'video' || activeTab === 'audio') && (
                  <div className="p-6 space-y-6">
                    <div className="flex items-center gap-2 border-b border-neutral-200 pb-3">
                      <Video className="w-4 h-4 text-orange-500" />
                      <h3 className="font-bold text-xs text-neutral-900 uppercase tracking-widest font-mono">
                        ## 2. IMAGE TO VIDEO TRANSITIONS
                      </h3>
                    </div>

                    <div className="space-y-8">
                      {output.transitions.map((t, idx) => (
                        <div key={t.videoNumber} className="relative pl-6 border-l-2 border-neutral-600 space-y-4" id={`transition-card-${t.videoNumber}`}>
                          {/* Timeline Node Badge with Grey/Dark Highlight */}
                          <div className="absolute -left-3.5 top-0 bg-neutral-700 text-white text-[11px] font-mono font-black w-7 h-7 rounded-full flex items-center justify-center shadow-sm">
                            T{t.videoNumber}
                          </div>

                          {/* Header Title Grid */}
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <span className="text-[10px] font-bold font-mono tracking-widest text-neutral-600 uppercase">
                                Transition {t.videoNumber}: Scene {t.startSceneNumber} (Start Frame) → Scene {t.endSceneNumber} (End Frame)
                              </span>
                              <h4 className="text-md font-bold text-neutral-900 mt-0.5">{t.title}</h4>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* 1. Image to Video Guide CodeBox wrapper */}
                            {(activeTab === 'all' || activeTab === 'video') && (
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-xs text-neutral-500 font-medium">
                                  <span className="flex items-center gap-1 text-neutral-700 font-semibold font-mono text-[11px]">
                                    <Video className="w-3.5 h-3.5 text-orange-500" />
                                    TIMELAPSE DRIVE DIRECTION
                                  </span>
                                  <span className="text-[10px] font-mono text-neutral-400">IMAGE TO VIDEO</span>
                                </div>
                                <div className="relative group">
                                  <textarea 
                                    readOnly
                                    value={t.imageToVideoPrompt}
                                    className="w-full text-xs font-mono bg-neutral-900 text-neutral-200 p-3 rounded-md border border-neutral-800 shadow-inner h-24 focus:outline-none resize-none"
                                  />
                                  <button
                                    onClick={() => handleCopyToClipboard(t.imageToVideoPrompt, `i2v-${idx}`)}
                                    className="absolute right-2.5 top-2.5 bg-neutral-800 text-neutral-300 hover:text-white py-1.5 px-3 rounded border border-neutral-700 text-xs font-mono hover:bg-neutral-700 transition-colors flex items-center gap-1.5 shadow"
                                  >
                                    {copiedStates[`i2v-${idx}`] ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                    <span>{getCopyLabel(`i2v-${idx}`)}</span>
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* 2. Audio/SFX CodeBox wrapper */}
                            {(activeTab === 'all' || activeTab === 'audio') && (
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-xs text-neutral-500 font-medium">
                                  <span className="flex items-center gap-1 text-neutral-700 font-semibold font-mono text-[11px]">
                                    <Volume2 className="w-3.5 h-3.5 text-neutral-500" />
                                    FOLEY AUDIO / SFX PROMPT
                                  </span>
                                  <span className="text-[10px] font-mono text-neutral-400">AUDIO ENGINE</span>
                                </div>
                                <div className="relative group">
                                  <textarea 
                                    readOnly
                                    value={t.soundEffectsPrompt}
                                    className="w-full text-xs font-mono bg-neutral-900 text-neutral-200 p-3 rounded-md border border-neutral-800 shadow-inner h-24 focus:outline-none resize-none"
                                  />
                                  <button
                                    onClick={() => handleCopyToClipboard(t.soundEffectsPrompt, `sfx-${idx}`)}
                                    className="absolute right-2.5 top-2.5 bg-neutral-800 text-neutral-300 hover:text-white py-1.5 px-3 rounded border border-neutral-700 text-xs font-mono hover:bg-neutral-700 transition-colors flex items-center gap-1.5 shadow"
                                  >
                                    {copiedStates[`sfx-${idx}`] ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                    <span>{getCopyLabel(`sfx-${idx}`)}</span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Social Media Copy-ready Captions Section */}
                <div className="p-6 bg-neutral-50 space-y-6">
                  
                  <div className="flex items-center gap-2 border-b border-neutral-200 pb-3">
                    <Sparkles className="w-4 h-4 text-orange-500" />
                    <h3 className="font-bold text-sm text-neutral-900 uppercase tracking-widest font-mono">
                      Social Media Caption & SEO Outlines
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* YouTube Shorts Title */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-700 uppercase tracking-wide">
                          <Youtube className="w-4 h-4 text-red-500" />
                          Shorts Title
                        </span>
                        <button
                          onClick={() => handleCopyToClipboard(output.youtubeShortsTitle, 'shortsTitle')}
                          className="text-[11px] font-bold text-neutral-600 hover:text-orange-500 transition-all font-mono border border-neutral-200 bg-white py-1 px-2 rounded shadow-xs"
                        >
                          {copiedStates['shortsTitle'] ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div className="bg-white p-3 rounded border border-neutral-200 text-xs text-neutral-700 h-24 overflow-y-auto whitespace-pre-line leading-relaxed font-sans font-semibold">
                        {output.youtubeShortsTitle}
                      </div>
                    </div>

                    {/* YouTube Shorts Description */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-700 uppercase tracking-wide">
                          <Youtube className="w-4 h-4 text-red-500" />
                          Shorts Description
                        </span>
                        <button
                          onClick={() => handleCopyToClipboard(output.youtubeShortsDescription, 'shortsDesc')}
                          className="text-[11px] font-bold text-neutral-600 hover:text-orange-500 transition-all font-mono border border-neutral-200 bg-white py-1 px-2 rounded shadow-xs"
                        >
                          {copiedStates['shortsDesc'] ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div className="bg-white p-3 rounded border border-neutral-200 text-xs text-neutral-700 h-24 overflow-y-auto whitespace-pre-line leading-relaxed font-sans">
                        {output.youtubeShortsDescription}
                      </div>
                    </div>

                    {/* Facebook Pro Box */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-700 uppercase tracking-wide">
                          <Facebook className="w-4 h-4 text-blue-600" />
                          Facebook Pro Blueprint
                        </span>
                        <button
                          onClick={() => handleCopyToClipboard(output.facebookProCaption, 'fb')}
                          className="text-[11px] font-bold text-neutral-600 hover:text-orange-500 transition-all font-mono border border-neutral-200 bg-white py-1 px-2 rounded shadow-xs"
                        >
                          {copiedStates['fb'] ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div className="bg-white p-3 rounded border border-neutral-200 text-xs text-neutral-700 h-24 overflow-y-auto whitespace-pre-line leading-relaxed font-sans">
                        {output.facebookProCaption}
                      </div>
                    </div>

                    {/* TikTok Caption */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-700 uppercase tracking-wide">
                          <Sparkles className="w-4 h-4 text-purple-500" />
                          TikTok Video Caption
                        </span>
                        <button
                          onClick={() => handleCopyToClipboard(output.tiktokCaption || '', 'tiktok')}
                          className="text-[11px] font-bold text-neutral-600 hover:text-orange-500 transition-all font-mono border border-neutral-200 bg-white py-1 px-2 rounded shadow-xs"
                        >
                          {copiedStates['tiktok'] ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div className="bg-white p-3 rounded border border-neutral-200 text-xs text-neutral-700 h-24 overflow-y-auto whitespace-pre-line leading-relaxed font-sans">
                        {output.tiktokCaption || `Building satisfying projects from scratch! 🏗️ #construction #satisfying #timelapse`}
                      </div>
                    </div>

                    {/* Instagram Caption */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-700 uppercase tracking-wide">
                          <Instagram className="w-4 h-4 text-pink-500" />
                          Instagram Reel Blueprint
                        </span>
                        <button
                          onClick={() => handleCopyToClipboard(output.instagramCaption || '', 'insta')}
                          className="text-[11px] font-bold text-neutral-600 hover:text-orange-500 transition-all font-mono border border-neutral-200 bg-white py-1 px-2 rounded shadow-xs"
                        >
                          {copiedStates['insta'] ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div className="bg-white p-3 rounded border border-neutral-200 text-xs text-neutral-700 h-24 overflow-y-auto whitespace-pre-line leading-relaxed font-sans">
                        {output.instagramCaption || `Aesthetic modern architectural masterpiece. ✨📐 #architecture #modernhome #timelapse`}
                      </div>
                    </div>

                    {/* SEO Keywords & Hashtags */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-700 uppercase tracking-wide">
                          <Search className="w-4 h-4 text-emerald-500" />
                          SEO Tags & Keywords
                        </span>
                        <button
                          onClick={() => handleCopyToClipboard(`${output.seoKeywords || ''}\n\n${output.hashtags || ''}`, 'seo')}
                          className="text-[11px] font-bold text-neutral-600 hover:text-orange-500 transition-all font-mono border border-neutral-200 bg-white py-1 px-2 rounded shadow-xs"
                        >
                          {copiedStates['seo'] ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div className="bg-white p-3 rounded border border-neutral-200 text-xs text-neutral-700 h-24 overflow-y-auto whitespace-pre-line leading-relaxed font-sans">
                        <div className="font-semibold text-[10px] text-neutral-400 uppercase tracking-wider mb-1">Keywords:</div>
                        <p className="text-neutral-600 mb-2">{output.seoKeywords || 'timelapse, building, construction'}</p>
                        <div className="font-semibold text-[10px] text-neutral-400 uppercase tracking-wider mb-1">Hashtags:</div>
                        <p className="text-neutral-700 font-medium">{output.hashtags || '#construction #timelapse'}</p>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            )}
            
          </section>

        </div>

        {/* Quick Tips / Blueprint guidelines on construction timelapse generation */}
        <footer className="mt-12 bg-white rounded-xl border border-neutral-200 p-6 shadow-sm" id="aistudio-footer">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-orange-50 text-orange-600">
              <HelpCircle className="w-5 h-5 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h4 className="font-semibold text-neutral-800 text-sm">Satisfying Timelapse Prompt Guide</h4>
              <p className="text-xs text-neutral-500 leading-relaxed">
                To guarantee optimal consistency when moving between Kling AI or Veo 3: Always input scene 1 as a Text to Image prompt first. Utilize the generated result as your Start Frame anchor inside the video generation tool. Proceed with the written Image-to-Video prompts sequentially to witness the structures elevate step-by-step without perspective shifts, floating materials, or unrequested magical transformations.
              </p>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
