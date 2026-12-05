import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Bot, User, CheckSquare, Square, Trash2, GripVertical, 
  Settings, MessageSquare, ListFilter, Sparkles, RefreshCw, 
  ToggleLeft, ToggleRight, Key, Check, Plus, PanelLeftClose, 
  PanelLeftOpen, PanelRightClose, PanelRightOpen, PlusCircle, 
  ChevronRight, ShieldCheck, Cpu, Database, Edit3, Folder, Tag, 
  Clock, Globe, Layout, Search, Image as ImageIcon, Code as CodeIcon, Video, Volume2
} from 'lucide-react';

export default function App() {
  const [sessions, setSessions] = useState([
    {
      id: 'session-1',
      title: 'New Conversation',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messages: [
        {
          id: 'msg-1',
          sender: 'assistant',
          text: "Hey! How can I help you today? Tell me what you're aiming to do, and I'll jump in.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ],
      contextItems: [
        {
          id: 'msg-1',
          sender: 'assistant',
          text: "Hey! How can I help you today? Tell me what you're aiming to do, and I'll jump in.",
          enabled: true,
          order: 0
        }
      ]
    }
  ]);
  
  const [activeSessionId, setActiveSessionId] = useState('session-1');
  
  // Global Context State
  const [globalContextEnabled, setGlobalContextEnabled] = useState(true);
  const [globalGroups, setGlobalGroups] = useState([
    {
      id: 'group-1',
      name: 'Personal',
      isOpen: true,
      blocks: [
        {
          id: 'block-1',
          title: 'User Preferences',
          content: 'Prefers concise, clear technical outputs without unnecessary fluff.',
          enabled: true,
          createdAt: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
          editedAt: null
        }
      ]
    },
    {
      id: 'group-2',
      name: 'Facts Dates',
      isOpen: true,
      blocks: [
        {
          id: 'block-2',
          title: 'Current Date Context',
          content: 'Today is September 2026. Keep references anchored to current 2026 data.',
          enabled: true,
          createdAt: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
          editedAt: null
        }
      ]
    },
    {
      id: 'group-3',
      name: 'Work',
      isOpen: false,
      blocks: [
        {
          id: 'block-3',
          title: 'Active Tech Stack',
          content: 'React, Tailwind CSS, Vite, Gemini 3 Flash API.',
          enabled: false,
          createdAt: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
          editedAt: null
        }
      ]
    }
  ]);
  
  // UI Panels State
  const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(true);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('context'); // 'context', 'global', 'history'
  
  // Editing global block modal / inline state
  const [editingBlock, setEditingBlock] = useState(null); // { groupId, blockId, title, content }
  const [newGroupName, setNewGroupName] = useState('');
  const [showNewGroupInput, setShowNewGroupInput] = useState(false);
  
  const [inputTextA, setInputTextA] = useState('');
  const [inputTextB, setInputTextB] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [draggedItemIndex, setDraggedItemIndex] = useState(null);
  
  const messagesEndRef = useRef(null);

  const currentSession = sessions.find(s => s.id === activeSessionId) || sessions[0];
  const messages = currentSession.messages;
  const contextItems = currentSession.contextItems;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const updateCurrentSession = (updater) => {
    setSessions(prev => prev.map(session => {
      if (session.id === activeSessionId) {
        return typeof updater === 'function' ? updater(session) : { ...session, ...updater };
      }
      return session;
    }));
  };

  const createNewSession = () => {
    const newId = 'session-' + Date.now();
    const initialMsg = {
      id: 'msg-' + Date.now(),
      sender: 'assistant',
      text: "New session started. Select messages to curate your prompt.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    const newSession = {
      id: newId,
      title: `Chat ${sessions.length + 1}`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messages: [initialMsg],
      contextItems: [
        {
          id: initialMsg.id,
          sender: 'assistant',
          text: initialMsg.text,
          enabled: true,
          order: 0
        }
      ]
    };

    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newId);
  };

  const deleteSession = (e, sessionId) => {
    e.stopPropagation();
    if (sessions.length <= 1) return;
    const updated = sessions.filter(s => s.id !== sessionId);
    setSessions(updated);
    if (activeSessionId === sessionId) {
      setActiveSessionId(updated[0].id);
    }
  };

  const toggleGlobalBlock = (groupId, blockId) => {
    setGlobalGroups(prev => prev.map(group => {
      if (group.id === groupId) {
        return {
          ...group,
          blocks: group.blocks.map(block => 
            block.id === blockId ? { ...block, enabled: !block.enabled } : block
          )
        };
      }
      return group;
    }));
  };

  const toggleGroupOpen = (groupId) => {
    setGlobalGroups(prev => prev.map(group => 
      group.id === groupId ? { ...group, isOpen: !group.isOpen } : group
    ));
  };

  const saveEditedBlock = () => {
    if (!editingBlock) return;
    const timestamp = new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' });

    setGlobalGroups(prev => prev.map(group => {
      if (group.id === editingBlock.groupId) {
        return {
          ...group,
          blocks: group.blocks.map(block => {
            if (block.id === editingBlock.blockId) {
              return {
                ...block,
                title: editingBlock.title,
                content: editingBlock.content,
                editedAt: timestamp
              };
            }
            return block;
          })
        };
      }
      return group;
    }));
    setEditingBlock(null);
  };

  const addBlockToGroup = (groupId) => {
    const timestamp = new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' });
    const newBlock = {
      id: 'block-' + Date.now(),
      title: 'New Context Block',
      content: 'Enter detailed directives here...',
      enabled: true,
      createdAt: timestamp,
      editedAt: null
    };

    setGlobalGroups(prev => prev.map(group => {
      if (group.id === groupId) {
        return {
          ...group,
          isOpen: true,
          blocks: [...group.blocks, newBlock]
        };
      }
      return group;
    }));
    setEditingBlock({
      groupId,
      blockId: newBlock.id,
      title: newBlock.title,
      content: newBlock.content
    });
  };

  const deleteGlobalBlock = (groupId, blockId) => {
    setGlobalGroups(prev => prev.map(group => {
      if (group.id === groupId) {
        return {
          ...group,
          blocks: group.blocks.filter(b => b.id !== blockId)
        };
      }
      return group;
    }));
  };

  const addGlobalGroup = (e) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;
    const newGroup = {
      id: 'group-' + Date.now(),
      name: newGroupName.trim(),
      isOpen: true,
      blocks: []
    };
    setGlobalGroups(prev => [...prev, newGroup]);
    setNewGroupName('');
    setShowNewGroupInput(false);
  };

  const handleSendMessage = async (e, agentLabel = 'A') => {
    e.preventDefault();
    const textToSend = agentLabel === 'A' ? inputTextA : inputTextB;
    if (!textToSend.trim() || isLoading) return;

    const userMsgId = 'msg-' + Date.now();
    const newUserMsg = {
      id: userMsgId,
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newContextItem = {
      id: userMsgId,
      sender: 'user',
      text: newUserMsg.text,
      enabled: false,
      order: contextItems.length
    };

    updateCurrentSession(session => {
      const updatedMessages = [...session.messages, newUserMsg];
      const updatedContext = [...session.contextItems, newContextItem];
      let title = session.title;
      if (session.messages.length === 1 && session.messages[0].sender === 'assistant') {
        title = textToSend.trim().slice(0, 24) + (textToSend.trim().length > 24 ? '...' : '');
      }
      return {
        ...session,
        title,
        messages: updatedMessages,
        contextItems: updatedContext
      };
    });

    if (agentLabel === 'A') setInputTextA('');
    else setInputTextB('');

    setIsLoading(true);

    try {
      let systemInstructions = "You are a professional, precise AI assistant.";
      if (globalContextEnabled) {
        const activeGlobalBlocks = [];
        globalGroups.forEach(group => {
          group.blocks.forEach(block => {
            if (block.enabled) {
              activeGlobalBlocks.push(`[${group.name} - ${block.title}]: ${block.content}`);
            }
          });
        });
        if (activeGlobalBlocks.length > 0) {
          systemInstructions += "\n\nGlobal User Context & Directives:\n" + activeGlobalBlocks.join("\n");
        }
      }

      const activeContext = [...contextItems, newContextItem]
        .filter(item => item.enabled)
        .sort((a, b) => a.order - b.order);

      let contents = [];
      if (activeContext.length > 0) {
        contents = activeContext.map(item => ({
          role: item.sender === 'user' ? 'user' : 'model',
          parts: [{ text: item.text }]
        }));
      } else {
        contents = [{ role: 'user', parts: [{ text: textToSend }] }];
      }

      const payload = {
        contents: contents,
        systemInstruction: {
          parts: [{ text: systemInstructions }]
        }
      };

      const aiApiKey = apiKey.trim();
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${aiApiKey}`;

      let response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];
      const replyText = candidate?.content?.parts?.[0]?.text || "No response generated.";

      const aiMsgId = 'msg-' + (Date.now() + 1);
      const newAiMsg = {
        id: aiMsgId,
        sender: 'assistant',
        text: `[Agent ${agentLabel}] ${replyText}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      updateCurrentSession(session => ({
        ...session,
        messages: [...session.messages, newAiMsg],
        contextItems: [
          ...session.contextItems,
          { id: aiMsgId, sender: 'assistant', text: newAiMsg.text, enabled: false, order: session.contextItems.length }
        ]
      }));

    } catch (err) {
      const errorMsgId = 'msg-' + (Date.now() + 1);
      const errorMsg = {
        id: errorMsgId,
        sender: 'assistant',
        text: `Error communicating with Gemini API: ${err.message}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      updateCurrentSession(session => ({
        ...session,
        messages: [...session.messages, errorMsg],
        contextItems: [
          ...session.contextItems,
          { id: errorMsgId, sender: 'assistant', text: errorMsg.text, enabled: false, order: session.contextItems.length }
        ]
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMessageSelection = (msgId) => {
    updateCurrentSession(session => ({
      ...session,
      contextItems: session.contextItems.map(item => 
        item.id === msgId ? { ...item, enabled: !item.enabled } : item
      )
    }));
  };

  const handleSelectAllContext = (enableState) => {
    updateCurrentSession(session => ({
      ...session,
      contextItems: session.contextItems.map(item => ({ ...item, enabled: enableState }))
    }));
  };

  const handleRemoveContextItem = (id) => {
    updateCurrentSession(session => ({
      ...session,
      contextItems: session.contextItems.filter(item => item.id !== id)
    }));
  };

  const handleDragStart = (e, index) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === targetIndex) return;

    updateCurrentSession(session => {
      const updated = [...session.contextItems];
      const [movedItem] = updated.splice(draggedItemIndex, 1);
      updated.splice(targetIndex, 0, movedItem);
      const reordered = updated.map((item, idx) => ({ ...item, order: idx }));
      return { ...session, contextItems: reordered };
    });
    setDraggedItemIndex(null);
  };

  const activeGlobalCount = globalGroups.reduce((acc, g) => acc + g.blocks.filter(b => b.enabled).length, 0);
  const totalGlobalBlocks = globalGroups.reduce((acc, g) => acc + g.blocks.length, 0);

  return (
    <div className="flex h-screen w-full bg-[#070709] text-zinc-100 font-sans overflow-hidden antialiased">
      
      {/* Left Sidebar */}
      <div className={`flex flex-col border-r border-zinc-800/60 bg-[#0b0b0e] transition-all duration-300 ease-in-out z-20 ${
        isLeftSidebarOpen ? 'w-64' : 'w-0 overflow-hidden border-none'
      }`}>
        <div className="p-3 border-b border-zinc-800/60 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300">U</div>
            <span className="text-xs font-semibold tracking-wide text-zinc-200">Ubiquitous</span>
          </div>
          <button
            onClick={createNewSession}
            className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition"
            title="New chat"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-2 border-b border-zinc-800/40 text-[11px] text-zinc-400 font-medium space-y-0.5">
          <div className="flex items-center space-x-2 px-2 py-1.5 rounded hover:bg-zinc-900 cursor-pointer">
            <Search className="w-3.5 h-3.5 text-zinc-500" />
            <span>Search</span>
          </div>
          <div onClick={createNewSession} className="flex items-center space-x-2 px-2 py-1.5 rounded hover:bg-zinc-900 cursor-pointer">
            <PlusCircle className="w-3.5 h-3.5 text-zinc-500" />
            <span>New chat</span>
          </div>
          <div className="flex items-center space-x-2 px-2 py-1.5 rounded hover:bg-zinc-900 cursor-pointer">
            <Globe className="w-3.5 h-3.5 text-zinc-500" />
            <span>Context</span>
          </div>
          <div className="flex items-center space-x-2 px-2 py-1.5 rounded hover:bg-zinc-900 cursor-pointer">
            <Volume2 className="w-3.5 h-3.5 text-zinc-500" />
            <span>Voice</span>
          </div>
          <div className="flex items-center space-x-2 px-2 py-1.5 rounded hover:bg-zinc-900 cursor-pointer">
            <Folder className="w-3.5 h-3.5 text-zinc-500" />
            <span>Library</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-2 py-1 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Recent Sessions</div>
          {sessions.map(session => {
            const isActive = session.id === activeSessionId;
            return (
              <div
                key={session.id}
                onClick={() => setActiveSessionId(session.id)}
                className={`group flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition ${
                  isActive ? 'bg-zinc-800/80 text-zinc-100 font-medium' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-300'
                }`}
              >
                <div className="flex items-center space-x-2 min-w-0 flex-1">
                  <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 text-zinc-500" />
                  <span className="truncate">{session.title}</span>
                </div>
                {sessions.length > 1 && (
                  <button
                    onClick={(e) => deleteSession(e, session.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-zinc-500 hover:text-red-400 transition"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-3 border-t border-zinc-800/60 flex items-center justify-between">
          <div 
            onClick={() => setShowApiKeyModal(true)}
            className="flex items-center space-x-2 cursor-pointer text-xs text-zinc-400 hover:text-zinc-200"
          >
            <div className="w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300">R</div>
            <span className="truncate max-w-[120px]">API Key Config</span>
          </div>
          <Settings className="w-3.5 h-3.5 text-zinc-500 cursor-pointer hover:text-zinc-300" onClick={() => setShowApiKeyModal(true)} />
        </div>
      </div>

      {/* Main Split Chat Workspace */}
      <div className="flex-1 flex flex-col h-full bg-[#070709] min-w-0 relative">
        
        {/* Top Header Bar */}
        <div className="h-12 border-b border-zinc-800/60 px-4 flex items-center justify-between bg-[#070709]">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsLeftSidebarOpen(!isLeftSidebarOpen)}
              className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition"
            >
              {isLeftSidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
            <div className="flex items-center space-x-2 bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1 text-xs text-zinc-300">
              <Cpu className="w-3.5 h-3.5 text-zinc-400" />
              <span>GPT-5 Nano</span>
            </div>
            <span className="text-xs text-zinc-500">Context</span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1 text-xs text-zinc-300">
              <Cpu className="w-3.5 h-3.5 text-zinc-400" />
              <span>GPT-5 Nano</span>
            </div>
            <span className="text-xs text-zinc-500">Context</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsRightPanelOpen(!isRightPanelOpen)}
              className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition"
            >
              {isRightPanelOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Dual Split Agent Panels */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Agent A Feed & Input */}
          <div className="flex-1 flex flex-col border-r border-zinc-800/60 bg-[#09090c] relative">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => {
                const isSelected = contextItems.some(item => item.id === msg.id && item.enabled);
                const isInContext = contextItems.some(item => item.id === msg.id);

                return (
                  <div 
                    key={'a-' + msg.id} 
                    className={`group flex flex-col p-3 rounded-lg border transition ${
                      msg.sender === 'user' 
                        ? 'bg-zinc-900/60 border-zinc-800 ml-auto max-w-[90%]' 
                        : 'bg-[#101015] border-zinc-800/80 mr-auto max-w-[90%]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-semibold text-zinc-400">
                        {msg.sender === 'user' ? 'You' : 'Agent A'}
                      </span>
                      <span className="text-[9px] text-zinc-600">{msg.timestamp}</span>
                    </div>

                    <div className="text-xs text-zinc-200 leading-relaxed whitespace-pre-wrap">
                      {msg.text}
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-800/40 text-[10px] text-zinc-500">
                      <div className="flex items-center space-x-3">
                        <span className="hover:text-zinc-300 cursor-pointer">Copy</span>
                        <span className="hover:text-zinc-300 cursor-pointer">Audio</span>
                        <span className="hover:text-zinc-300 cursor-pointer">Share</span>
                      </div>
                      <button
                        onClick={() => {
                          if (!isInContext) {
                            updateCurrentSession(session => ({
                              ...session,
                              contextItems: [...session.contextItems, { id: msg.id, sender: msg.sender, text: msg.text, enabled: true, order: session.contextItems.length }]
                            }));
                          } else {
                            toggleMessageSelection(msg.id);
                          }
                        }}
                        className={`flex items-center space-x-1 px-2 py-0.5 rounded transition ${
                          isSelected ? 'bg-zinc-700 text-zinc-100 font-medium' : 'bg-zinc-800/80 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <CheckSquare className="w-3 h-3" />
                        <span>{isSelected ? 'Saved to Context' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Agent A */}
            <div className="p-3 border-t border-zinc-800/60 bg-[#070709]">
              <form onSubmit={(e) => handleSendMessage(e, 'A')} className="flex flex-col bg-[#121217] border border-zinc-800 rounded-xl p-2.5 space-y-2">
                <input
                  type="text"
                  value={inputTextA}
                  onChange={(e) => setInputTextA(e.target.value)}
                  placeholder="Message Agent A... attach images, files or paste a link"
                  className="bg-transparent text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
                />
                <div className="flex items-center justify-between pt-1 border-t border-zinc-800/60">
                  <div className="flex items-center space-x-2 text-zinc-500">
                    <Plus className="w-4 h-4 cursor-pointer hover:text-zinc-300" />
                  </div>
                  <div className="flex items-center space-x-2 text-zinc-500">
                    <Volume2 className="w-4 h-4 cursor-pointer hover:text-zinc-300" />
                    <button type="submit" className="bg-zinc-800 p-1.5 rounded-full hover:bg-zinc-700 transition">
                      <Send className="w-3.5 h-3.5 text-zinc-100" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Agent B Feed & Input */}
          <div className="flex-1 flex flex-col bg-[#09090c] relative">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => {
                const isSelected = contextItems.some(item => item.id === msg.id && item.enabled);
                const isInContext = contextItems.some(item => item.id === msg.id);

                return (
                  <div 
                    key={'b-' + msg.id} 
                    className={`group flex flex-col p-3 rounded-lg border transition ${
                      msg.sender === 'user' 
                        ? 'bg-zinc-900/60 border-zinc-800 ml-auto max-w-[90%]' 
                        : 'bg-[#101015] border-zinc-800/80 mr-auto max-w-[90%]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-semibold text-zinc-400">
                        {msg.sender === 'user' ? 'You' : 'Agent B'}
                      </span>
                      <span className="text-[9px] text-zinc-600">{msg.timestamp}</span>
                    </div>

                    <div className="text-xs text-zinc-200 leading-relaxed whitespace-pre-wrap">
                      {msg.text}
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-800/40 text-[10px] text-zinc-500">
                      <div className="flex items-center space-x-3">
                        <span className="hover:text-zinc-300 cursor-pointer">Copy</span>
                        <span className="hover:text-zinc-300 cursor-pointer">Audio</span>
                        <span className="hover:text-zinc-300 cursor-pointer">Share</span>
                      </div>
                      <button
                        onClick={() => {
                          if (!isInContext) {
                            updateCurrentSession(session => ({
                              ...session,
                              contextItems: [...session.contextItems, { id: msg.id, sender: msg.sender, text: msg.text, enabled: true, order: session.contextItems.length }]
                            }));
                          } else {
                            toggleMessageSelection(msg.id);
                          }
                        }}
                        className={`flex items-center space-x-1 px-2 py-0.5 rounded transition ${
                          isSelected ? 'bg-zinc-700 text-zinc-100 font-medium' : 'bg-zinc-800/80 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <CheckSquare className="w-3 h-3" />
                        <span>{isSelected ? 'Saved to Context' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input Agent B */}
            <div className="p-3 border-t border-zinc-800/60 bg-[#070709]">
              <form onSubmit={(e) => handleSendMessage(e, 'B')} className="flex flex-col bg-[#121217] border border-zinc-800 rounded-xl p-2.5 space-y-2">
                <input
                  type="text"
                  value={inputTextB}
                  onChange={(e) => setInputTextB(e.target.value)}
                  placeholder="Message Agent B... attach images, files or paste a link"
                  className="bg-transparent text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
                />
                <div className="flex items-center justify-between pt-1 border-t border-zinc-800/60">
                  <div className="flex items-center space-x-2 text-zinc-500">
                    <Plus className="w-4 h-4 cursor-pointer hover:text-zinc-300" />
                  </div>
                  <div className="flex items-center space-x-2 text-zinc-500">
                    <Volume2 className="w-4 h-4 cursor-pointer hover:text-zinc-300" />
                    <button type="submit" className="bg-zinc-800 p-1.5 rounded-full hover:bg-zinc-700 transition">
                      <Send className="w-3.5 h-3.5 text-zinc-100" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>

      {/* Right Pinned Context Panel */}
      <div className={`flex flex-col border-l border-zinc-800/60 bg-[#0b0b0e] transition-all duration-300 ease-in-out z-20 ${
        isRightPanelOpen ? 'w-80 sm:w-96' : 'w-0 overflow-hidden border-none'
      }`}>
        
        <div className="p-3 border-b border-zinc-800/60 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Database className="w-4 h-4 text-zinc-300" />
            <span className="text-xs font-semibold text-zinc-200">Pinned context</span>
          </div>
          <button onClick={() => setIsRightPanelOpen(false)} className="text-zinc-500 hover:text-zinc-300 text-xs">✕</button>
        </div>

        {/* Filter Pills / Tabs */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800/40 text-[11px]">
          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => setActiveTab('context')}
              className={`px-2.5 py-1 rounded font-medium transition ${activeTab === 'context' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:bg-zinc-900'}`}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab('global')}
              className={`px-2.5 py-1 rounded font-medium transition ${activeTab === 'global' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:bg-zinc-900'}`}
            >
              Global Context
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-2.5 py-1 rounded font-medium transition ${activeTab === 'history' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:bg-zinc-900'}`}
            >
              History
            </button>
          </div>
          <span className="text-[10px] text-zinc-500">
            {activeTab === 'global' ? `${activeGlobalCount} blocks` : `${contextItems.filter(i => i.enabled).length} active`}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          
          {/* TAB 1: CONTEXT ITEMS */}
          {activeTab === 'context' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between bg-zinc-900/60 p-2 rounded border border-zinc-800">
                <span className="text-[11px] text-zinc-400">Chat Prompt Payload</span>
                <div className="flex space-x-1">
                  <button onClick={() => handleSelectAllContext(true)} className="text-[10px] px-2 py-0.5 bg-zinc-800 rounded text-zinc-300">Select All</button>
                  <button onClick={() => handleSelectAllContext(false)} className="text-[10px] px-2 py-0.5 bg-zinc-800 rounded text-zinc-300">Clear</button>
                </div>
              </div>

              {contextItems.length === 0 ? (
                <div className="text-center py-10 text-zinc-600 text-xs">No saved messages yet. Click "Save" on any chat message.</div>
              ) : (
                <div className="space-y-2">
                  {contextItems.map((item, index) => (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={(e) => handleDrop(e, index)}
                      className={`p-2.5 rounded-lg border transition ${
                        item.enabled ? 'bg-zinc-900 border-zinc-700' : 'bg-zinc-950/40 border-zinc-800 opacity-50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2">
                          <GripVertical className="w-3.5 h-3.5 text-zinc-600 cursor-grab" />
                          <button onClick={() => toggleMessageSelection(item.id)} className="text-zinc-200">
                            {item.enabled ? <CheckSquare className="w-3.5 h-3.5 text-zinc-100" /> : <Square className="w-3.5 h-3.5 text-zinc-600" />}
                          </button>
                          <span className="text-[10px] font-semibold text-zinc-400 uppercase">
                            {item.sender === 'user' ? 'User' : 'Agent'} #{index + 1}
                          </span>
                        </div>
                        <button onClick={() => handleRemoveContextItem(item.id)} className="text-zinc-600 hover:text-red-400">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-[11px] text-zinc-300 line-clamp-2 pl-6">{item.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: GLOBAL CONTEXT GROUPS & BLOCKS */}
          {activeTab === 'global' && (
            <div className="space-y-3">
              <div className="bg-zinc-900 p-2.5 rounded-lg border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Globe className="w-4 h-4 text-zinc-300" />
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-200">Global Context Directives</h4>
                      <p className="text-[10px] text-zinc-400">Persistent across sessions</p>
                    </div>
                  </div>
                  <button onClick={() => setGlobalContextEnabled(!globalContextEnabled)} className="text-zinc-200">
                    {globalContextEnabled ? <ToggleRight className="w-6 h-6 text-zinc-200" /> : <ToggleLeft className="w-6 h-6 text-zinc-600" />}
                  </button>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-zinc-800">
                  <span className="text-[10px] text-zinc-500">{activeGlobalCount} of {totalGlobalBlocks} active</span>
                  <button
                    onClick={() => setShowNewGroupInput(!showNewGroupInput)}
                    className="text-[10px] px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded font-medium"
                  >
                    + New Group
                  </button>
                </div>
                {showNewGroupInput && (
                  <form onSubmit={addGlobalGroup} className="flex space-x-1 pt-1">
                    <input
                      type="text"
                      value={newGroupName}
                      onChange={(e) => setNewGroupName(e.target.value)}
                      placeholder="Group name (e.g. Legal)..."
                      className="flex-1 bg-[#070709] border border-zinc-800 rounded px-2 py-1 text-[11px] text-zinc-200 focus:outline-none"
                    />
                    <button type="submit" className="px-2 py-1 bg-zinc-100 text-zinc-950 rounded text-[11px] font-medium">Add</button>
                  </form>
                )}
              </div>

              {globalGroups.map(group => (
                <div key={group.id} className="bg-zinc-900/40 border border-zinc-800 rounded-lg overflow-hidden">
                  <div 
                    onClick={() => toggleGroupOpen(group.id)}
                    className="flex items-center justify-between p-2.5 bg-zinc-900 cursor-pointer hover:bg-zinc-850"
                  >
                    <div className="flex items-center space-x-2">
                      <Folder className="w-3.5 h-3.5 text-zinc-400" />
                      <span className="text-xs font-semibold text-zinc-200">{group.name}</span>
                      <span className="text-[10px] text-zinc-500 bg-zinc-800 px-1.5 py-0.2 rounded">{group.blocks.length}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); addBlockToGroup(group.id); }}
                        className="text-[10px] text-zinc-400 hover:text-zinc-200 px-1 py-0.5 rounded bg-zinc-800 flex items-center space-x-1"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Block</span>
                      </button>
                      <span className="text-zinc-500 text-xs">{group.isOpen ? '▼' : '▶'}</span>
                    </div>
                  </div>

                  {group.isOpen && (
                    <div className="p-2 space-y-2 border-t border-zinc-800/60">
                      {group.blocks.map(block => (
                        <div key={block.id} className={`p-2 rounded-lg border transition ${block.enabled && globalContextEnabled ? 'bg-zinc-900 border-zinc-700' : 'bg-zinc-950/40 border-zinc-800 opacity-60'}`}>
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center space-x-2">
                              <button onClick={() => toggleGlobalBlock(group.id, block.id)}>
                                {block.enabled ? <ToggleRight className="w-4 h-4 text-zinc-200" /> : <ToggleLeft className="w-4 h-4 text-zinc-600" />}
                              </button>
                              <span className="text-xs font-medium text-zinc-200">{block.title}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <button onClick={() => setEditingBlock({ groupId: group.id, blockId: block.id, title: block.title, content: block.content })} className="p-1 text-zinc-500 hover:text-zinc-200">
                                <Edit3 className="w-3 h-3" />
                              </button>
                              <button onClick={() => deleteGlobalBlock(group.id, block.id)} className="p-1 text-zinc-500 hover:text-red-400">
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <p className="text-[11px] text-zinc-300 mb-1.5 pl-6">{block.content}</p>
                          <div className="flex items-center justify-between pl-6 text-[9px] text-zinc-500 pt-1 border-t border-zinc-800/50">
                            <span className="flex items-center space-x-1"><Clock className="w-2.5 h-2.5" /><span>Created: {block.createdAt}</span></span>
                            {block.editedAt && <span className="text-amber-500 font-medium">Edited: {block.editedAt}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: FULL HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-2">
              <div className="text-[10px] text-zinc-400 bg-zinc-900/60 p-2 rounded border border-zinc-800">
                Chronological transcript of current conversation.
              </div>
              {messages.map((msg) => (
                <div key={'hist-' + msg.id} className="p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800 space-y-1">
                  <div className="flex items-center justify-between text-[9px] text-zinc-500">
                    <span className="uppercase font-bold">{msg.sender}</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-zinc-300">{msg.text}</p>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Compile Blocks Button */}
        <div className="p-3 border-t border-zinc-800/60 bg-[#0b0b0e]">
          <button className="w-full bg-zinc-100 hover:bg-white text-zinc-950 py-2.5 rounded-lg font-medium text-xs transition shadow-sm">
            Compile blocks
          </button>
        </div>

      </div>

      {/* Edit Global Block Modal */}
      {editingBlock && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-[#121217] border border-zinc-800 rounded-xl p-5 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-xs uppercase tracking-wider text-zinc-200">Edit Global Context Block</h3>
              <button onClick={() => setEditingBlock(null)} className="text-zinc-500 hover:text-zinc-300">✕</button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Title</label>
                <input
                  type="text"
                  value={editingBlock.title}
                  onChange={(e) => setEditingBlock({ ...editingBlock, title: e.target.value })}
                  className="w-full bg-[#070709] border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-100 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Directives</label>
                <textarea
                  rows={4}
                  value={editingBlock.content}
                  onChange={(e) => setEditingBlock({ ...editingBlock, content: e.target.value })}
                  className="w-full bg-[#070709] border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-100 focus:outline-none resize-none"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <button onClick={() => setEditingBlock(null)} className="px-3 py-1.5 rounded bg-zinc-800 text-zinc-300 text-xs">Cancel</button>
              <button onClick={saveEditedBlock} className="px-3 py-1.5 rounded bg-zinc-100 text-zinc-950 text-xs font-medium">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* API Key Modal */}
      {showApiKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-[#121217] border border-zinc-800 rounded-xl p-5 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-xs uppercase tracking-wider text-zinc-200">API Key Configuration</h3>
              <button onClick={() => setShowApiKeyModal(false)} className="text-zinc-500 hover:text-zinc-300">✕</button>
            </div>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full bg-[#070709] border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-100 focus:outline-none"
            />
            <div className="flex justify-end">
              <button onClick={() => setShowApiKeyModal(false)} className="px-3.5 py-1.5 rounded bg-zinc-100 text-zinc-950 text-xs font-medium">Save & Close</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}