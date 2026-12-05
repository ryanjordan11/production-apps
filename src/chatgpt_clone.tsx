import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  Plus, 
  MessageSquare, 
  User, 
  Settings, 
  LogOut, 
  Send, 
  Paperclip, 
  Mic, 
  MoreHorizontal, 
  PanelLeftClose, 
  PanelLeftOpen,
  ChevronDown,
  Sparkles,
  Edit2,
  Copy,
  X,
  Image as ImageIcon,
  Volume2,
  Loader2,
  Globe,
  Palette,
  Brush,
  FileCode,
  MicOff,
  Folder,
  Trash2,
  Layout,
  Cpu,
  Zap,
  DollarSign,
  Eye,
  Flame,
  Target,
  ShieldAlert
} from 'lucide-react';

/* --- GOD MODE ASSETS --- */
const SYSTEM_AVATAR = (
  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-green-900/20">
    <Cpu size={16} className="text-white" />
  </div>
);

const USER_AVATAR = (
  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-900/20">
    <span className="text-xs font-bold text-white tracking-wider">OP</span>
  </div>
);

// --- UPDATED COMMAND PROTOCOLS ---
const MAGIC_TOOLS = [
  { id: 'viral', label: 'Viral Strike ⚡', icon: Zap, prefix: "GENERATE VIRAL CONTENT HOOKS, MEME ANGLES, AND SCROLL-STOPPERS FOR: ", color: "text-yellow-400" },
  { id: 'money', label: 'Money Matrix 💸', icon: DollarSign, prefix: "DESIGN A HIGH-TICKET MONETIZATION MODEL AND OFFER STACK FOR: ", color: "text-green-400" },
  { id: 'recon', label: 'Stealth Recon 👁️', icon: Eye, prefix: "ANALYZE COMPETITOR WEAKNESSES, MARKET GAPS, AND BLIND SPOTS FOR: ", color: "text-blue-400" },
  { id: 'algo', label: 'Algo Hack 🧠', icon: Cpu, prefix: "REVERSE ENGINEER THE ALGORITHM OPTIMIZATION STRATEGY FOR: ", color: "text-purple-400" },
  { id: 'roast', label: 'Destruction 🔥', icon: Flame, prefix: "RUTHLESSLY CRITIQUE, TEAR DOWN, AND REBUILD THIS CONTENT FOR MAXIMUM IMPACT: ", color: "text-red-500" },
];

// Audio Helper
const pcmToWav = (pcmData, sampleRate = 24000) => {
  const binaryString = atob(pcmData);
  const buffer = new ArrayBuffer(binaryString.length);
  const view = new Uint8Array(buffer);
  for (let i = 0; i < binaryString.length; i++) {
    view[i] = binaryString.charCodeAt(i);
  }
  const wavHeader = new ArrayBuffer(44);
  const headerView = new DataView(wavHeader);
  headerView.setUint32(0, 0x52494646, false); 
  headerView.setUint32(4, 36 + buffer.byteLength, true); 
  headerView.setUint32(8, 0x57415645, false); 
  headerView.setUint32(12, 0x666d7420, false); 
  headerView.setUint32(16, 16, true); 
  headerView.setUint16(20, 1, true); 
  headerView.setUint16(22, 1, true); 
  headerView.setUint32(24, sampleRate, true); 
  headerView.setUint32(28, sampleRate * 2, true); 
  headerView.setUint16(32, 2, true); 
  headerView.setUint16(34, 16, true); 
  headerView.setUint32(36, 0x64617461, false); 
  headerView.setUint32(40, buffer.byteLength, true); 
  const wavBlob = new Blob([wavHeader, buffer], { type: 'audio/wav' });
  return URL.createObjectURL(wavBlob);
};

export default function App() {
  // --- STATE WARFARE ---
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Session Management
  const [sessions, setSessions] = useState([
    { id: 'init', title: 'Tactical Briefing', messages: [], timestamp: Date.now() }
  ]);
  const [currentSessionId, setCurrentSessionId] = useState('init');
  const [projects, setProjects] = useState([]); // Uploaded "Projects"

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [model, setModel] = useState('Gemini 2.5');
  const [showModelMenu, setShowModelMenu] = useState(false);
  
  // Features
  const [selectedFile, setSelectedFile] = useState(null);
  const [audioPlaying, setAudioPlaying] = useState(null); 
  const [isSearchEnabled, setIsSearchEnabled] = useState(false); 
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showTools, setShowTools] = useState(false);
  
  // Editing & Settings
  const [imageToEdit, setImageToEdit] = useState(null); 
  const [showSettings, setShowSettings] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [systemInstruction, setSystemInstruction] = useState('');
  
  // Refs
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const audioRef = useRef(new Audio());
  const recognitionRef = useRef(null);

  const apiKey = ""; 

  // Derived State
  const currentSession = sessions.find(s => s.id === currentSessionId) || sessions[0];
  const messages = currentSession.messages;

  // --- SCROLL & RESIZE ---
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isGeneratingImage, imageToEdit]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  // --- SESSION LOGIC ---
  const createNewSession = () => {
    // Save current session title if it's new and has messages
    if (messages.length > 0 && currentSession.title === 'New Chat') {
      const firstMsg = messages[0].content.substring(0, 30) + '...';
      updateSession(currentSessionId, { title: firstMsg });
    }

    const newId = `session-${Date.now()}`;
    const newSession = {
      id: newId,
      title: 'New Chat',
      messages: [],
      timestamp: Date.now()
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newId);
    setInput('');
    setSelectedFile(null);
    setImageToEdit(null);
    if (window.innerWidth < 768) setSidebarOpen(false); // Auto close on mobile
  };

  const updateSession = (id, updates) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteSession = (e, id) => {
    e.stopPropagation();
    const newSessions = sessions.filter(s => s.id !== id);
    if (newSessions.length === 0) {
      // Always keep one
      setSessions([{ id: 'init', title: 'New Chat', messages: [], timestamp: Date.now() }]);
      setCurrentSessionId('init');
    } else {
      setSessions(newSessions);
      if (currentSessionId === id) setCurrentSessionId(newSessions[0].id);
    }
  };

  const loadSession = (id) => {
    setCurrentSessionId(id);
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  // --- HANDLERS ---
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Logic to add to "Projects" if it's a significant file
    const isProjectWorthy = file.name.endsWith('.js') || file.name.endsWith('.py') || file.name.endsWith('.pdf') || file.name.endsWith('.md');
    
    const reader = new FileReader();
    
    // Generic file loading
    const loadHandler = (type, content, preview) => {
      const fileData = {
        type,
        file,
        content,
        preview,
        base64: content?.split(',')[1] || preview?.split(',')[1],
        mimeType: file.type,
        name: file.name
      };

      setSelectedFile(fileData);

      if (isProjectWorthy) {
        setProjects(prev => {
          // Prevent duplicates
          if (prev.find(p => p.name === file.name)) return prev;
          return [{ id: `proj-${Date.now()}`, name: file.name, type: file.type }, ...prev];
        });
      }
    };

    if (file.type.startsWith('image/')) {
      reader.onloadend = () => loadHandler('image', null, reader.result);
      reader.readAsDataURL(file);
    } else {
      reader.onloadend = () => loadHandler('text', reader.result, null);
      reader.readAsText(file);
    }
  };

  const handleToolSelect = (tool) => {
    setShowTools(false);
    if (input.trim() || selectedFile) {
      handleSend(tool.prefix + (input.trim() ? input : ""));
    } else {
      setInput(tool.prefix);
      textareaRef.current?.focus();
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert("Voice input unavailable.");
        return;
      }
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => setInput(Array.from(event.results).map(r => r[0].transcript).join(''));
      recognition.onend = () => setIsListening(false);
      recognitionRef.current = recognition;
      recognition.start();
    }
  };

  // --- API CALLS (Simplified for clarity, same logic as before) ---
  const callImageEdit = async (prompt, imageBase64, mimeType) => {
    try {
      setIsGeneratingImage(true);
      const payload = {
        contents: [{ parts: [{ text: prompt }, { inlineData: { mimeType: mimeType || 'image/png', data: imageBase64 } }] }],
        generationConfig: { responseModalities: ['TEXT', 'IMAGE'] }
      };
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await response.json();
      setIsGeneratingImage(false);
      const outputBase64 = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
      if (outputBase64) return { type: 'image', content: `Edited image: "${prompt}"`, imageData: `data:image/png;base64,${outputBase64}` };
      throw new Error("No image returned");
    } catch (error) { setIsGeneratingImage(false); return { type: 'text', content: "Failed to edit image." }; }
  };

  const callGeminiTTS = async (text, messageId) => {
    if (audioPlaying === messageId) { audioRef.current.pause(); setAudioPlaying(null); return; }
    try {
      setAudioPlaying(messageId); 
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } } } }) });
      const data = await response.json();
      const pcmData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (pcmData) { audioRef.current.src = pcmToWav(pcmData); audioRef.current.play(); audioRef.current.onended = () => setAudioPlaying(null); }
    } catch (e) { setAudioPlaying(null); }
  };

  const callImagen = async (prompt) => {
    try {
      setIsGeneratingImage(true);
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1 } }) });
      const data = await response.json();
      setIsGeneratingImage(false);
      if (data.predictions?.[0]?.bytesBase64Encoded) return { type: 'image', content: `Generated: "${prompt}"`, imageData: `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}` };
      throw new Error("No image");
    } catch (e) { setIsGeneratingImage(false); return { type: 'text', content: "Failed to generate image." }; }
  };

  const callGemini = async (newPrompt, history, fileData, useSearch) => {
    try {
      const formattedHistory = history.filter(msg => msg.type !== 'image').map(msg => ({ role: msg.role === 'user' ? 'user' : 'model', parts: msg.fileData?.type === 'image' ? [{ text: msg.content }, { inlineData: { mimeType: msg.fileData.mimeType, data: msg.fileData.base64 } }] : [{ text: msg.content }] }));
      let currentParts = [];
      if (fileData?.type === 'text') currentParts.push({ text: `\n\n[FILE: ${fileData.name}]\n${fileData.content}\n[END FILE]\n\n${newPrompt}` });
      else if (fileData?.type === 'image') currentParts.push({ text: newPrompt }, { inlineData: { mimeType: fileData.mimeType, data: fileData.base64 } });
      else currentParts.push({ text: newPrompt });

      const payload = { contents: [...formattedHistory, { role: 'user', parts: currentParts }] };
      if (systemInstruction.trim()) payload.systemInstruction = { parts: [{ text: systemInstruction }] };
      if (useSearch) payload.tools = [{ google_search: {} }];

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await response.json();
      return { 
        type: 'text', 
        content: data.candidates?.[0]?.content?.parts?.[0]?.text || "No response.", 
        sources: data.candidates?.[0]?.groundingMetadata?.groundingAttributions?.filter(a => a.web?.uri && a.web?.title).map(a => ({ title: a.web.title, uri: a.web.uri })) || []
      };
    } catch (e) { return { type: 'text', content: "Connection Error." }; }
  };

  const handleSend = async (manualText = null, mode = 'chat') => {
    const textToSend = manualText || input;
    const fileToSend = !manualText ? selectedFile : null;
    if (!textToSend.trim() && !fileToSend && !imageToEdit) return;

    let operationMode = mode;
    if (imageToEdit) operationMode = 'edit_image';

    const userMessage = { id: Date.now(), role: 'user', content: textToSend, fileData: fileToSend, isEditRequest: !!imageToEdit };
    
    // Optimistic Update
    const updatedMessages = [...messages, userMessage];
    updateSession(currentSessionId, { messages: updatedMessages });
    
    // Update Title if it's the first message
    if (messages.length === 0) updateSession(currentSessionId, { title: textToSend.substring(0, 25) + (textToSend.length > 25 ? '...' : '') });

    setInput('');
    setSelectedFile(null);
    setImageToEdit(null); 
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    // AI Processing
    let responseMessage = { id: Date.now() + 1, role: 'assistant', content: '', isStreaming: true };
    
    if (operationMode === 'image') {
      const result = await callImagen(textToSend);
      responseMessage = { ...responseMessage, content: result.content, generatedImage: result.imageData, type: 'image', isStreaming: false };
      updateSession(currentSessionId, { messages: [...updatedMessages, responseMessage] });
    } else if (operationMode === 'edit_image') {
      const result = await callImageEdit(textToSend, imageToEdit.url.split(',')[1], 'image/png');
      responseMessage = { ...responseMessage, content: result.content, generatedImage: result.imageData, type: 'image', isStreaming: false };
      updateSession(currentSessionId, { messages: [...updatedMessages, responseMessage] });
    } else {
      setIsTyping(true);
      // Placeholder for streaming
      updateSession(currentSessionId, { messages: [...updatedMessages, responseMessage] });
      
      const result = await callGemini(textToSend, messages, fileToSend, isSearchEnabled);
      
      // Simulate Streaming
      let currentText = "";
      const words = result.content.split(" ");
      let wordIndex = 0;
      
      const interval = setInterval(() => {
        if (wordIndex < words.length) {
          currentText += (wordIndex > 0 ? " " : "") + words[wordIndex];
          updateSession(currentSessionId, { 
            messages: [...updatedMessages, { ...responseMessage, content: currentText, sources: result.sources }] 
          });
          wordIndex++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
          updateSession(currentSessionId, { 
            messages: [...updatedMessages, { ...responseMessage, content: currentText, sources: result.sources, isStreaming: false }] 
          });
        }
      }, 30);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const startEditingImage = (imageUrl) => {
    setImageToEdit({ url: imageUrl });
    setInput("Make it look like a sketch");
    textareaRef.current?.focus();
  };

  return (
    <div className="flex h-screen bg-[#111111] text-gray-100 font-sans overflow-hidden">
      
      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#1e1e1e] border border-gray-700/50 rounded-2xl w-full max-w-lg p-6 shadow-2xl transform transition-all scale-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-3 text-white">
                <Settings size={22} className="text-purple-500" /> 
                System Protocols
              </h2>
              <button onClick={() => setShowSettings(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">System Instructions</label>
                <textarea 
                  value={systemInstruction}
                  onChange={(e) => setSystemInstruction(e.target.value)}
                  placeholder="Define the AI's persona, constraints, and operational parameters..."
                  className="w-full h-40 bg-[#111111] border border-gray-700 rounded-xl p-4 text-sm text-gray-200 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none resize-none transition-all"
                />
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button onClick={() => setShowSettings(false)} className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-purple-900/20">
                Execute Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*, .txt, .md, .js, .py, .json, .csv, .html, .pdf" />

      {/* Sidebar Toggle Mobile */}
      {!sidebarOpen && (
        <div className="fixed top-3 left-3 z-50 md:hidden">
          <button onClick={() => setSidebarOpen(true)} className="p-2.5 bg-[#1e1e1e] rounded-xl border border-gray-700/50 shadow-xl text-gray-300">
             <Menu size={20} />
          </button>
        </div>
      )}

      {/* --- SIDEBAR COMMAND CENTER --- */}
      <div 
        className={`
          fixed inset-y-0 left-0 z-40 bg-[#0a0a0a] border-r border-gray-800/50
          transition-all duration-300 ease-in-out flex flex-col
          ${sidebarOpen ? 'w-[280px] translate-x-0' : 'w-0 -translate-x-full opacity-0 overflow-hidden'} 
          md:relative md:translate-x-0 md:opacity-100
          ${!sidebarOpen && 'md:w-0 md:border-none'}
        `}
      >
        {/* Sidebar Header */}
        <div className="p-3 pb-0">
          <div className="flex items-center justify-between mb-4 px-1">
            <button 
              onClick={() => setSidebarOpen(false)} 
              className="p-2 hover:bg-[#1e1e1e] rounded-lg text-gray-500 hover:text-white transition-colors"
            >
              <PanelLeftClose size={18} />
            </button>
            <span className="text-xs font-bold text-gray-600 tracking-widest uppercase">Command Center</span>
          </div>

          <button 
            onClick={createNewSession} 
            className="flex items-center justify-between w-full px-4 py-3 bg-white text-black hover:bg-gray-200 rounded-xl transition-all shadow-lg shadow-white/5 group"
          >
            <div className="flex items-center gap-3">
              <Plus size={18} />
              <span className="text-sm font-bold">New Operation</span>
            </div>
            <Edit2 size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-600" />
          </button>
        </div>

        {/* Sidebar Scroll Area */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
          
          {/* Projects Section */}
          {projects.length > 0 && (
            <div>
              <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2 mb-2 flex items-center gap-2">
                <Folder size={10} /> Active Projects
              </h3>
              <div className="space-y-0.5">
                {projects.map((proj) => (
                  <div key={proj.id} className="group flex items-center gap-2 w-full px-2 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors cursor-pointer">
                    <FileCode size={14} className="text-blue-500" />
                    <span className="truncate flex-1">{proj.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* History Section */}
          <div>
            <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2 mb-2">History Log</h3>
            <div className="space-y-0.5">
              {sessions.map((session) => (
                <div 
                  key={session.id} 
                  className={`
                    group relative flex items-center gap-3 w-full px-2 py-2.5 text-sm rounded-lg transition-all cursor-pointer
                    ${currentSessionId === session.id ? 'bg-[#1e1e1e] text-white' : 'text-gray-400 hover:bg-[#151515] hover:text-gray-200'}
                  `}
                  onClick={() => loadSession(session.id)}
                >
                  <MessageSquare size={14} className={currentSessionId === session.id ? 'text-purple-500' : 'text-gray-600'} />
                  <span className="truncate flex-1 pr-6">{session.title}</span>
                  
                  {/* Delete Action (Visible on Hover) */}
                  <button 
                    onClick={(e) => deleteSession(e, session.id)}
                    className="absolute right-2 opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Footer / User Profile */}
        <div className="p-3 mt-auto border-t border-gray-800/50 bg-[#0a0a0a]">
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-3 w-full px-2 py-2.5 hover:bg-[#1e1e1e] rounded-xl transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white shadow-lg">
                OP
              </div>
              <div className="flex-1 text-left overflow-hidden">
                <div className="font-semibold text-sm text-gray-200 truncate">Operator</div>
                <div className="text-[10px] text-gray-500 font-medium">Pro Access</div>
              </div>
              <Settings size={16} className="text-gray-500 group-hover:text-white transition-colors" />
            </button>

            {/* User Popover Menu */}
            {showProfileMenu && (
              <div className="absolute bottom-full left-0 w-full mb-2 bg-[#1e1e1e] border border-gray-700/50 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-2">
                <button onClick={() => setShowSettings(true)} className="flex items-center gap-3 w-full px-4 py-3 hover:bg-[#2a2a2a] text-sm text-gray-300 hover:text-white transition-colors">
                  <Settings size={16} /> Preferences
                </button>
                <div className="h-px bg-gray-700/50 mx-2"></div>
                <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-[#2a2a2a] text-sm text-red-400 hover:text-red-300 transition-colors">
                  <LogOut size={16} /> Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- MAIN INTERFACE --- */}
      <div className="flex-1 flex flex-col h-full relative min-w-0 bg-[#111111]">
        
        {/* Top Navigation */}
        <header className="h-16 flex items-center justify-between px-4 md:px-6 sticky top-0 bg-[#111111]/80 backdrop-blur-md z-30 border-b border-gray-800/30">
          <div className="flex items-center gap-3">
             {!sidebarOpen && (
               <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors md:block hidden">
                 <PanelLeftOpen size={20} />
               </button>
             )}
            <div className="relative">
              <button 
                onClick={() => setShowModelMenu(!showModelMenu)} 
                className="flex items-center gap-2 text-sm font-semibold text-gray-200 bg-[#1e1e1e] hover:bg-[#2a2a2a] pl-3 pr-2 py-1.5 rounded-lg transition-all border border-gray-700/50"
              >
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{model}</span>
                <ChevronDown size={14} className="text-gray-500" />
              </button>
              
              {showModelMenu && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-[#1e1e1e] border border-gray-700/50 rounded-xl shadow-2xl z-50 animate-in fade-in zoom-in-95">
                   <div className="p-2">
                     <div className="text-[10px] font-bold text-gray-500 uppercase px-2 mb-1">Select Model</div>
                     {['Gemini 2.5', 'Gemini Ultra', 'Dev Mode'].map((m) => (
                       <div 
                         key={m}
                         className={`p-2 hover:bg-[#2a2a2a] rounded-lg cursor-pointer flex items-center gap-3 ${model === m ? 'bg-[#2a2a2a]' : ''}`} 
                         onClick={() => { setModel(m); setShowModelMenu(false); }}
                       >
                          <Cpu size={16} className={model === m ? 'text-purple-400' : 'text-gray-500'}/>
                          <span className="text-sm font-medium text-gray-200">{m}</span>
                       </div>
                     ))}
                   </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             {systemInstruction && (
               <div className="hidden md:flex items-center gap-1.5 text-[10px] font-bold uppercase bg-purple-500/10 text-purple-400 px-3 py-1 rounded-full border border-purple-500/20">
                 <Layout size={10} /> Custom Protocols Active
               </div>
             )}
          </div>
        </header>

        {/* Chat Stream */}
        <main className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center px-4 animate-in fade-in duration-500">
              <div className="mb-8 p-5 bg-gradient-to-br from-gray-800 to-black rounded-2xl shadow-2xl shadow-purple-900/10 border border-gray-700/50">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" alt="Logo" className="w-10 h-10 invert opacity-80" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">System Online</h2>
              <p className="text-gray-500 mb-8 text-sm">Awaiting instructions, Operator.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                {[
                  { t: "System Check", d: "Run full diagnostic on React code" },
                  { t: "Visual Generation", d: "Render futuristic HUD interface" },
                  { t: "Data Analysis", d: "Parse CSV and extract trends" },
                  { t: "Protocol Override", d: "Bypass standard restrictions" }
                ].map((item, idx) => (
                  <button key={idx} onClick={() => handleSend(`${item.t}: ${item.d}`)} className="text-left p-4 bg-[#1e1e1e]/50 hover:bg-[#1e1e1e] border border-gray-700/30 hover:border-gray-600 rounded-xl transition-all group">
                    <div className="font-semibold text-sm text-gray-200 mb-0.5 group-hover:text-purple-400 transition-colors">{item.t}</div>
                    <div className="text-xs text-gray-500">{item.d}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col pb-6">
              {messages.map((msg) => (
                <div key={msg.id} className={`w-full border-b border-gray-800/30 hover:bg-[#151515] transition-colors`}>
                  <div className="max-w-3xl mx-auto py-8 px-4 md:px-6 flex gap-6">
                    <div className="flex-shrink-0 flex flex-col relative items-end pt-1">{msg.role === 'user' ? USER_AVATAR : SYSTEM_AVATAR}</div>
                    <div className="relative flex-1 overflow-hidden min-w-0">
                      <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        {msg.role === 'user' ? 'Operator' : 'System'}
                        {msg.role === 'assistant' && <span className="text-[10px] bg-green-500/10 text-green-500 px-1.5 py-0.5 rounded border border-green-500/20">{model}</span>}
                      </div>
                      
                      {/* Asset Previews */}
                      {msg.fileData && msg.fileData.type === 'image' && (
                        <div className="mb-4"><img src={msg.fileData.preview} alt="Upload" className="max-w-[300px] rounded-lg border border-gray-700 shadow-lg" /></div>
                      )}
                      {msg.fileData && msg.fileData.type === 'text' && (
                         <div className="mb-4 flex items-center gap-3 p-3 bg-[#1e1e1e] border border-gray-700 rounded-lg w-fit">
                            <div className="p-2 bg-gray-800 rounded text-blue-400"><FileCode size={18}/></div>
                            <div>
                                <div className="text-sm font-bold text-gray-200">{msg.fileData.name}</div>
                                <div className="text-[10px] text-gray-500 uppercase tracking-wide">Context Loaded</div>
                            </div>
                         </div>
                      )}
                      
                      {/* Generative Assets */}
                      {msg.generatedImage && (
                        <div className="mb-4 relative group inline-block">
                            <img src={msg.generatedImage} alt="Gen Art" className="max-w-md rounded-lg border border-gray-700 shadow-2xl" />
                            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => startEditingImage(msg.generatedImage)} className="bg-black/80 text-white p-2 rounded-lg backdrop-blur hover:bg-black transition-colors border border-white/10" title="Edit"><Brush size={16} /></button>
                            </div>
                        </div>
                      )}

                      <div className="prose prose-invert prose-p:leading-7 prose-p:text-gray-300 prose-headings:text-gray-100 max-w-none text-[15px]">
                        {msg.content}
                      </div>

                      {/* Sources & Actions */}
                      {msg.sources && msg.sources.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-gray-800 flex flex-wrap gap-2">
                          {msg.sources.map((source, i) => (
                            <a key={i} href={source.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs bg-[#1e1e1e] hover:bg-[#2a2a2a] text-blue-400 px-2.5 py-1.5 rounded-full transition-colors border border-gray-700/50">
                              <Globe size={10} /> {source.title}
                            </a>
                          ))}
                        </div>
                      )}
                      
                      {msg.role === 'assistant' && !msg.isStreaming && (
                        <div className="flex items-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button onClick={() => callGeminiTTS(msg.content, msg.id)} className={`p-1.5 rounded-md hover:bg-[#2a2a2a] transition-colors ${audioPlaying === msg.id ? 'text-green-400' : 'text-gray-500'}`}><Volume2 size={16}/></button>
                           <button onClick={() => navigator.clipboard.writeText(msg.content)} className="p-1.5 rounded-md hover:bg-[#2a2a2a] text-gray-500 hover:text-white transition-colors"><Copy size={16}/></button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {(isTyping || isGeneratingImage) && (
                 <div className="w-full">
                    <div className="max-w-3xl mx-auto py-6 px-4 md:px-6 flex gap-6">
                       <div className="flex-shrink-0">{SYSTEM_AVATAR}</div>
                       <div className="mt-2 flex items-center gap-2">
                          <Loader2 size={18} className="animate-spin text-purple-500" />
                          <span className="text-xs font-mono text-purple-400 animate-pulse">{isGeneratingImage ? 'RENDERING_VISUALS...' : 'PROCESSING_DATA...'}</span>
                       </div>
                    </div>
                 </div>
              )}
              <div ref={messagesEndRef} className="h-4" />
            </div>
          )}
        </main>

        {/* Input Dock */}
        <div className="w-full pb-6 pt-2 px-4 bg-[#111111]">
          <div className="max-w-3xl mx-auto relative z-20">
             
             {/* Staged Files */}
             {(selectedFile || imageToEdit) && (
               <div className="absolute bottom-full left-0 mb-3 animate-in slide-in-from-bottom-2">
                  <div className="relative group bg-[#1e1e1e] p-2 rounded-xl border border-gray-700 shadow-xl">
                    {imageToEdit || (selectedFile && selectedFile.type === 'image') ? (
                        <img src={imageToEdit ? imageToEdit.url : selectedFile.preview} alt="Staged" className="h-20 w-20 object-cover rounded-lg" />
                    ) : (
                        <div className="h-20 w-20 bg-[#2a2a2a] rounded-lg flex flex-col items-center justify-center text-center p-1">
                            <FileCode size={24} className="text-blue-500 mb-1"/>
                            <span className="text-[9px] text-gray-400 w-full truncate">{selectedFile?.name}</span>
                        </div>
                    )}
                    <button onClick={() => { setSelectedFile(null); setImageToEdit(null); }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 transition-colors"><X size={12} /></button>
                  </div>
               </div>
             )}

             {messages.length === 0 && !selectedFile && !imageToEdit && (
                <div className="flex justify-center gap-3 mb-6">
                    <button onClick={() => handleSend("Create a photorealistic image of a cyberpunk city", 'image')} className="flex items-center gap-2 px-4 py-2 bg-[#1e1e1e] border border-gray-700/50 rounded-full text-xs font-medium text-gray-300 hover:bg-[#2a2a2a] hover:text-white transition-all shadow-sm"><Palette size={14} className="text-pink-500"/> Generate Visual</button>
                    <button onClick={() => { setIsSearchEnabled(true); handleSend("Latest breakthroughs in AI agents"); }} className="flex items-center gap-2 px-4 py-2 bg-[#1e1e1e] border border-gray-700/50 rounded-full text-xs font-medium text-gray-300 hover:bg-[#2a2a2a] hover:text-white transition-all shadow-sm"><Globe size={14} className="text-blue-500"/> Deep Search</button>
                </div>
             )}
            
            <div className={`
              relative flex items-end w-full p-3 bg-[#1e1e1e] rounded-2xl border transition-all duration-300 shadow-2xl
              ${imageToEdit ? 'border-blue-500/50 ring-1 ring-blue-500/20' : 'border-gray-700/50 focus-within:border-gray-500'}
              ${isListening ? 'border-red-500 ring-1 ring-red-500/20' : ''}
            `}>
              
              {/* Magic Tools Trigger */}
              <div className="relative self-end mb-1 mr-2">
                <button 
                  onClick={() => setShowTools(!showTools)} 
                  className={`p-2 rounded-lg transition-all duration-200 ${showTools ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/50' : 'text-gray-400 hover:bg-[#333] hover:text-purple-400'}`} 
                  disabled={!!imageToEdit}
                >
                  <Sparkles size={18} />
                </button>
                
                {showTools && (
                  <div className="absolute bottom-full mb-4 left-0 w-72 bg-[#1e1e1e] border border-gray-700 rounded-xl shadow-2xl p-2 z-50 animate-in slide-in-from-bottom-4 fade-in">
                    <div className="text-[10px] font-bold text-gray-500 uppercase px-2 py-1 mb-1">Command Protocols</div>
                    {MAGIC_TOOLS.map((tool) => (
                      <button key={tool.id} onClick={() => handleToolSelect(tool)} className="w-full text-left flex items-center gap-3 px-3 py-2.5 hover:bg-[#2a2a2a] rounded-lg transition-colors group">
                        <div className={`p-1.5 rounded-md bg-[#111] ${tool.color}`}><tool.icon size={14} /></div>
                        <span className="text-sm font-medium text-gray-300 group-hover:text-white">{tool.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Utility Buttons */}
              <div className="flex items-center gap-1 self-end mb-1 mr-2 border-r border-gray-700/50 pr-2">
                 <button onClick={() => fileInputRef.current?.click()} className="p-2 text-gray-400 hover:text-white hover:bg-[#333] rounded-lg transition-colors" title="Upload Asset" disabled={!!imageToEdit}><Paperclip size={18} /></button>
                 <button onClick={() => setIsSearchEnabled(!isSearchEnabled)} className={`p-2 rounded-lg transition-colors ${isSearchEnabled ? 'bg-blue-500/20 text-blue-400' : 'text-gray-400 hover:bg-[#333] hover:text-white'}`} title="Web Access" disabled={!!imageToEdit}><Globe size={18} /></button>
              </div>
              
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isListening ? "Receiving audio input..." : (imageToEdit ? "Direct visual modification..." : (selectedFile ? "Analyze this asset..." : "Enter command..."))}
                className="w-full max-h-[200px] py-3 bg-transparent border-0 focus:ring-0 resize-none text-gray-200 placeholder-gray-500 text-[15px] leading-relaxed"
                rows={1}
                style={{ minHeight: '48px' }}
              />

              <div className="self-end mb-1 ml-2 pl-2 border-l border-gray-700/50">
                {!input.trim() && !selectedFile && !imageToEdit ? (
                  <button 
                      onClick={toggleListening}
                      className={`p-2 rounded-xl transition-all duration-300 ${isListening ? 'bg-red-500 text-white shadow-lg shadow-red-900/50 animate-pulse' : 'bg-[#2a2a2a] text-gray-400 hover:bg-[#333] hover:text-white'}`}
                  >
                      {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                  </button>
                ) : (
                  <button onClick={() => handleSend()} className="p-2 bg-white text-black hover:bg-gray-200 rounded-xl transition-all shadow-lg hover:scale-105 active:scale-95"><Send size={18} /></button>
                )}
              </div>
            </div>
            
            <div className="text-center mt-3"><p className="text-[10px] text-gray-600 font-mono">META_MASTERS // GEMINI_CORE_V2.5 // SECURE_CONN</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}