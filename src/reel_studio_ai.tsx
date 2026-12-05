import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, Info, Heart, Clapperboard, Send, Play, Pause, 
  Volume2, VolumeX, RefreshCw, SlidersHorizontal, ChevronDown, ChevronUp, Copy 
} from 'lucide-react';

export default function App() {
  // Preset & Selection States
  const [selectedPresetCategory, setSelectedPresetCategory] = useState('All');
  const [activePreset, setActivePreset] = useState('Slide From Left');

  // Accordion Dropdown States
  const [openSections, setOpenSections] = useState({
    presets: true,
    mcp: true,
    timing: true,
    spring: true,
    promptScope: true
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Video & Motion Settings
  const [duration, setDuration] = useState(10);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [delay, setDelay] = useState(0);
  const [tension, setTension] = useState(1.0);
  const [friction, setFriction] = useState(1.0);
  const [stagger, setStagger] = useState(80);
  const [promptApplyTarget, setPromptApplyTarget] = useState('All headings');

  // Generator State
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [progress, setProgress] = useState(0);
  const [videoProject, setVideoProject] = useState(null);

  const canvasRef = useRef(null);

  const presets = [
    { id: '1', tag: 'LETTER', name: 'Rise & Settle' },
    { id: '2', tag: 'WORD', name: 'Fade Cascade' },
    { id: '3', tag: 'LETTER', name: 'Blur In' },
    { id: '4', tag: 'LINE', name: 'Slide From Left' },
    { id: '5', tag: 'LETTER', name: 'Pop Scale' },
    { id: '6', tag: 'WORD', name: 'Curtain Up' },
    { id: '7', tag: 'LETTER', name: 'Flip In' },
    { id: '8', tag: 'LETTER', name: 'Typewriter' },
    { id: '9', tag: 'WORD', name: 'Word Rise' },
    { id: '10', tag: 'LINE', name: 'Stagger Reveal Lines' },
  ];

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setProgress(10);
    setStatusMessage('Analyzing motion prompt...');

    setTimeout(() => {
      setProgress(50);
      setStatusMessage('Rendering video keyframes...');
    }, 1000);

    setTimeout(() => {
      setProgress(100);
      setStatusMessage('Complete');
      setIsGenerating(false);
      setVideoProject(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#141414] via-[#0a0a0a] to-[#040404] text-zinc-200 flex flex-col font-sans selection:bg-white/20 selection:text-white antialiased p-4 h-screen">
      
      {/* Main Layout */}
      <div className="flex-1 flex gap-4 overflow-hidden max-w-[1700px] mx-auto w-full h-full">
        
        {/* LEFT PANEL: Scrollable Dropdown Accordions */}
        <aside className="w-[320px] shrink-0 bg-gradient-to-b from-[#1b1b1b] via-[#101010] to-[#070707] border border-white/10 rounded-[16px] p-4 flex flex-col overflow-hidden shadow-2xl">
          <button className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1.5 mb-3 font-medium shrink-0">
            <ArrowLeft className="w-3 h-3" /> Back to all tools
          </button>

          <div className="mb-3 shrink-0">
            <h2 className="text-base font-bold text-white tracking-tight">Text Animations</h2>
          </div>

          {/* Scrollable Accordion Container */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-3 custom-scrollbar">
            
            {/* 1. PRESETS ACCORDION */}
            <div className="bg-[#121212] border border-white/5 rounded-[12px] overflow-hidden">
              <button 
                onClick={() => toggleSection('presets')}
                className="w-full px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-white bg-white/5 hover:bg-white/10 transition"
              >
                <span className="flex items-center gap-1.5"><TIcon /> Presets</span>
                {openSections.presets ? <ChevronUp className="w-3.5 h-3.5 text-zinc-400" /> : <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />}
              </button>

              {openSections.presets && (
                <div className="p-3 space-y-3">
                  {/* Category Dropdown */}
                  <div className="relative">
                    <select
                      value={selectedPresetCategory}
                      onChange={(e) => setSelectedPresetCategory(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 text-xs text-zinc-200 rounded-[8px] px-2.5 py-1.5 appearance-none focus:outline-none focus:border-white/30 cursor-pointer"
                    >
                      <option value="All">All Categories</option>
                      <option value="Letter">Letter</option>
                      <option value="Word">Word</option>
                      <option value="Line">Line</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-zinc-400 absolute right-2.5 top-2.5 pointer-events-none" />
                  </div>

                  {/* Preset Grid */}
                  <div className="grid grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
                    {presets
                      .filter(p => selectedPresetCategory === 'All' || p.tag.toLowerCase() === selectedPresetCategory.toLowerCase())
                      .map(p => (
                        <button
                          key={p.id}
                          onClick={() => setActivePreset(p.name)}
                          className={`group h-20 rounded-[10px] p-2 flex flex-col justify-between text-left transition border ${
                            activePreset === p.name 
                              ? 'bg-gradient-to-b from-[#2a2a2a] to-[#141414] border-white/40 ring-1 ring-white/20 shadow-lg' 
                              : 'bg-gradient-to-b from-[#1c1c1c] to-[#0e0e0e] border-white/5 hover:border-white/20'
                          }`}
                        >
                          <span className="text-[7.5px] font-mono tracking-widest text-zinc-500 uppercase">{p.tag}</span>
                          <div>
                            <p className="text-[10px] font-semibold text-white leading-tight">Design in motion</p>
                            <p className="text-[8px] text-zinc-500 mt-0.5">{p.name}</p>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {/* 2. MCP BANNER ACCORDION */}
            <div className="bg-[#121212] border border-white/5 rounded-[12px] overflow-hidden">
              <button 
                onClick={() => toggleSection('mcp')}
                className="w-full px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-white bg-white/5 hover:bg-white/10 transition"
              >
                <span className="flex items-center gap-1.5"><span className="text-[9px] bg-white/10 px-1 rounded font-mono font-bold">MCP</span> Integration</span>
                {openSections.mcp ? <ChevronUp className="w-3.5 h-3.5 text-zinc-400" /> : <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />}
              </button>

              {openSections.mcp && (
                <div className="p-3">
                  <p className="text-[11px] font-semibold text-white leading-snug">Pull text animations straight into your code with GetLayers MCP</p>
                  <button className="text-[10px] text-zinc-400 hover:text-white mt-2 flex items-center gap-1">Upgrade to unlock →</button>
                </div>
              )}
            </div>

            {/* 3. TIMING ACCORDION */}
            <div className="bg-[#121212] border border-white/5 rounded-[12px] overflow-hidden">
              <button 
                onClick={() => toggleSection('timing')}
                className="w-full px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-white bg-white/5 hover:bg-white/10 transition"
              >
                <span className="flex items-center gap-1.5"><SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" /> Timing</span>
                {openSections.timing ? <ChevronUp className="w-3.5 h-3.5 text-zinc-400" /> : <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />}
              </button>

              {openSections.timing && (
                <div className="p-3 space-y-3 text-[11px]">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Speed</span>
                    <div className="flex items-center gap-2 w-28">
                      <input 
                        type="range" 
                        min="0.1" 
                        max="3.0" 
                        step="0.1" 
                        value={speed}
                        onChange={(e) => setSpeed(parseFloat(e.target.value))}
                        className="w-full accent-white h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-white font-mono text-[10px] w-6 text-right">{speed.toFixed(1)}x</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Delay</span>
                    <div className="flex items-center gap-2 w-28">
                      <input 
                        type="range" 
                        min="0" 
                        max="1000" 
                        step="50" 
                        value={delay}
                        onChange={(e) => setDelay(parseInt(e.target.value))}
                        className="w-full accent-white h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-white font-mono text-[10px] w-6 text-right">{delay}ms</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-full bg-gradient-to-b from-[#262626] to-[#141414] hover:from-[#2e2e2e] hover:to-[#1a1a1a] border border-white/10 text-zinc-300 py-1.5 rounded-[8px] text-[11px] font-medium transition shadow-sm mt-1"
                  >
                    {isPlaying ? 'Pause Replay' : 'Replay'}
                  </button>
                </div>
              )}
            </div>

            {/* 4. SPRING ACCORDION */}
            <div className="bg-[#121212] border border-white/5 rounded-[12px] overflow-hidden">
              <button 
                onClick={() => toggleSection('spring')}
                className="w-full px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-white bg-white/5 hover:bg-white/10 transition"
              >
                <span className="flex items-center gap-1.5"><span className="text-zinc-400">⁛</span> Spring</span>
                {openSections.spring ? <ChevronUp className="w-3.5 h-3.5 text-zinc-400" /> : <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />}
              </button>

              {openSections.spring && (
                <div className="p-3 space-y-3 text-[11px]">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Tension</span>
                    <div className="flex items-center gap-2 w-28">
                      <input 
                        type="range" 
                        min="0.1" 
                        max="2.0" 
                        step="0.1" 
                        value={tension}
                        onChange={(e) => setTension(parseFloat(e.target.value))}
                        className="w-full accent-white h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-white font-mono text-[10px] w-6 text-right">{tension.toFixed(1)}x</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Friction</span>
                    <div className="flex items-center gap-2 w-28">
                      <input 
                        type="range" 
                        min="0.1" 
                        max="2.0" 
                        step="0.1" 
                        value={friction}
                        onChange={(e) => setFriction(parseFloat(e.target.value))}
                        className="w-full accent-white h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-white font-mono text-[10px] w-6 text-right">{friction.toFixed(1)}x</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Stagger</span>
                    <div className="flex items-center gap-2 w-28">
                      <input 
                        type="range" 
                        min="0" 
                        max="200" 
                        step="10" 
                        value={stagger}
                        onChange={(e) => setStagger(parseInt(e.target.value))}
                        className="w-full accent-white h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-white font-mono text-[10px] w-6 text-right">{stagger}ms</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 5. PROMPT SCOPE ACCORDION */}
            <div className="bg-[#121212] border border-white/5 rounded-[12px] overflow-hidden">
              <button 
                onClick={() => toggleSection('promptScope')}
                className="w-full px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-white bg-white/5 hover:bg-white/10 transition"
              >
                <span className="flex items-center gap-1.5"><SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" /> Prompt applies to</span>
                {openSections.promptScope ? <ChevronUp className="w-3.5 h-3.5 text-zinc-400" /> : <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />}
              </button>

              {openSections.promptScope && (
                <div className="p-3">
                  <div className="grid grid-cols-3 gap-1 bg-[#141414] p-1 rounded-[8px] border border-white/5 text-[9.5px]">
                    {['All headings', 'All text', 'Hero title only'].map(opt => (
                      <button
                        key={opt}
                        onClick={() => setPromptApplyTarget(opt)}
                        className={`py-1 rounded-[5px] transition text-center truncate px-1 ${
                          promptApplyTarget === opt 
                            ? 'bg-gradient-to-b from-[#333] to-[#1e1e1e] text-white font-semibold border border-white/10' 
                            : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Bottom Action Footer Buttons */}
          <div className="space-y-2 pt-3 border-t border-white/5 shrink-0 mt-2">
            <button className="w-full bg-gradient-to-b from-[#222222] to-[#121212] hover:from-[#2a2a2a] hover:to-[#181818] border border-white/10 text-zinc-300 py-2 rounded-[10px] text-[11px] font-medium flex items-center justify-center gap-1.5 transition shadow-sm">
              <Copy className="w-3 h-3" /> Copy link
            </button>

            <button 
              onClick={() => navigator.clipboard.writeText(prompt)}
              className="w-full bg-gradient-to-b from-white to-zinc-200 hover:from-zinc-100 hover:to-zinc-300 text-black py-2 rounded-[10px] text-[11px] font-bold flex items-center justify-center gap-1.5 transition shadow-lg"
            >
              <Copy className="w-3.5 h-3.5" /> Copy prompt
            </button>
          </div>
        </aside>

        {/* CENTER PANEL: Expanded Main Viewport Workspace */}
        <main className="flex-1 bg-gradient-to-b from-[#181818] via-[#0e0e0e] to-[#050505] rounded-[16px] border border-white/10 p-4 flex flex-col relative overflow-hidden shadow-2xl h-full">
          
          {/* Main Display Canvas */}
          <div className="flex-1 bg-black rounded-[14px] overflow-hidden relative shadow-2xl flex items-center justify-center">
            {videoProject ? (
              <canvas
                ref={canvasRef}
                width={1280}
                height={720}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-b from-[#121212] via-[#090909] to-black flex flex-col items-center justify-center text-zinc-600">
                <Clapperboard className="w-8 h-8 opacity-20 mb-2" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-600">Timeline Workspace Ready</span>
              </div>
            )}

            {/* Processing Overlay */}
            {isGenerating && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-6 z-30">
                <RefreshCw className="w-8 h-8 text-white animate-spin mb-4" />
                <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest">{statusMessage}</p>
                <div className="w-48 bg-white/10 h-1 rounded-full mt-4 overflow-hidden">
                  <div className="bg-white h-full transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}
          </div>

          {/* Timeline Transport Bar */}
          <div className="mt-3 flex items-center justify-between bg-gradient-to-b from-[#1c1c1c] to-[#0e0e0e] border border-white/10 rounded-[10px] px-3 py-2 text-[11px] text-zinc-400 shrink-0">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsPlaying(!isPlaying)} 
                className="text-white hover:text-zinc-300 transition"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <span className="font-mono text-[10px] text-zinc-300">
                00:{currentTime.toFixed(1).padStart(4, '0')} / 00:{duration.toFixed(1).padStart(4, '0')}
              </span>
            </div>

            {/* Scrub Line */}
            <div className="flex-1 mx-4 bg-white/10 h-1 rounded-full overflow-hidden relative">
              <div 
                className="bg-white h-full transition-all duration-100" 
                style={{ width: `${(currentTime / duration) * 100}%` }} 
              />
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsMuted(!isMuted)} 
                className="text-zinc-400 hover:text-white transition"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Bottom Composer Bar */}
          <form onSubmit={handleGenerate} className="mt-3 relative shrink-0">
            <div className="bg-gradient-to-b from-[#222222] via-[#141414] to-[#0c0c0c] border border-white/15 rounded-[12px] p-2 flex items-center justify-between shadow-xl">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleGenerate(e);
                  }
                }}
                placeholder="Type video description to generate motion..."
                rows={2}
                className="w-full bg-transparent px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none resize-none"
              />
              <button
                type="submit"
                disabled={!prompt.trim() || isGenerating}
                className="bg-gradient-to-b from-white to-zinc-200 hover:from-zinc-100 hover:to-zinc-300 text-black px-4 py-2 rounded-[8px] text-[11px] font-bold tracking-tight shrink-0 flex items-center gap-1.5 transition disabled:opacity-40 shadow-md"
              >
                <Send className="w-3 h-3" />
                <span>Render</span>
              </button>
            </div>
          </form>
        </main>

      </div>
    </div>
  );
}

function TIcon() {
  return (
    <span className="w-3.5 h-3.5 rounded-full bg-white/10 flex items-center justify-center text-[8px] font-bold text-white">T</span>
  );
}