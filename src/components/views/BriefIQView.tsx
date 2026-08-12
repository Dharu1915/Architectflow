import React, { useState } from 'react';
import { ProjectData } from '../../types';
import { 
  Sparkles, 
  Send, 
  CheckCircle2, 
  Edit2, 
  Building2, 
  User, 
  MapPin, 
  DollarSign, 
  Palette, 
  Check, 
  RefreshCw,
  ArrowRight,
  Bot
} from 'lucide-react';

interface BriefIQViewProps {
  project: ProjectData;
  onUpdateBrief: (updatedBrief: ProjectData['brief']) => void;
  onConfirmBrief: () => void;
}

export const BriefIQView: React.FC<BriefIQViewProps> = ({
  project,
  onUpdateBrief,
  onConfirmBrief,
}) => {
  const [messages, setMessages] = useState<Array<{ sender: 'architect' | 'ai'; text: string; timestamp: string }>>([
    {
      sender: 'architect',
      text: "It's a 3BHK apartment in Chennai for a couple with two children. They want a contemporary luxury interior with warm neutral colours, smoked wood veneers, and extensive storage.",
      timestamp: '10:14 AM',
    },
    {
      sender: 'ai',
      text: "Understood! I have structured the client requirements, spatial budget, and design language parameters in your live brief panel on the right.",
      timestamp: '10:14 AM',
    },
  ]);

  const [inputMsg, setInputMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);

  const [briefState, setBriefState] = useState(project.brief);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || loading) return;

    const userText = inputMsg;
    setInputMsg('');
    setMessages((prev) => [
      ...prev,
      { sender: 'architect', text: userText, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userPrompt: userText }),
      });
      const json = await res.json();

      if (json.success && json.data) {
        const d = json.data;
        const newBrief = {
          ...briefState,
          projectType: d.projectType || briefState.projectType,
          area: d.area || briefState.area,
          location: d.location || briefState.location,
          clientProfile: d.clientProfile || briefState.clientProfile,
          designStyle: d.designStyle || briefState.designStyle,
          colorPalette: d.colorPalette || briefState.colorPalette,
          keyRequirements: d.keyRequirements || briefState.keyRequirements,
          aiAnalysis: d.aiAnalysis || briefState.aiAnalysis,
        };
        setBriefState(newBrief);
        onUpdateBrief(newBrief);

        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: `Updated structured brief with: "${userText}". I have adjusted the parameters and verified material budget estimates.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Stage 01: Brief IQ</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 font-sans mt-0.5">
            Client Brief & Intelligence Structuring
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Express the client requirements in natural language or voice. ArQonZ extracts structured design parameters automatically.
          </p>
        </div>

        {briefState.confirmed ? (
          <div className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-[#003D40]" />
            <span>Brief Confirmed ✓</span>
          </div>
        ) : (
          <button
            onClick={() => {
              const confirmedBrief = { ...briefState, confirmed: true };
              setBriefState(confirmedBrief);
              onUpdateBrief(confirmedBrief);
              onConfirmBrief();
            }}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all"
          >
            <span>Confirm Brief →</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Split Screen Layout: Left AI Conversation, Right Live Structured Brief */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT: AI Conversation Workspace */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between h-[580px] shadow-sm">
          
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-lg bg-[#003D40]/10 text-[#003D40] flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Brief IQ Conversation
              </span>
            </div>
            <span className="text-[10px] text-slate-400">AI Active</span>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto space-y-3 my-4 pr-2 no-scrollbar">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.sender === 'architect' ? 'items-end' : 'items-start'
                }`}
              >
                <div className="text-[10px] text-slate-400 mb-1 px-1">
                  {m.sender === 'architect' ? 'Dharani (Architect)' : 'ArQonZ Brief IQ'} • {m.timestamp}
                </div>
                <div
                  className={`p-3.5 rounded-2xl max-w-[88%] text-xs leading-relaxed ${
                    m.sender === 'architect'
                      ? 'bg-[#003D40] text-white rounded-tr-none'
                      : 'bg-slate-100 text-slate-800 border border-slate-200 rounded-tl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center space-x-2 text-xs text-[#003D40] p-2 bg-slate-100 rounded-xl w-fit">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Structuring design parameters...</span>
              </div>
            )}
          </div>

          {/* Quick Preset Prompt Chips */}
          <div className="pt-2 pb-2 flex flex-wrap gap-1.5 border-t border-slate-100">
            <button
              onClick={() => setInputMsg('Client wants a child-friendly soft corner furniture layout with budget capped at ₹35L.')}
              className="text-[10px] bg-slate-100 hover:bg-slate-200/70 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200 transition-all"
            >
              + Add child-friendly requirement
            </button>
            <button
              onClick={() => setInputMsg('Include acoustic wood wall slat paneling for the home office study zone.')}
              className="text-[10px] bg-slate-100 hover:bg-slate-200/70 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200 transition-all"
            >
              + Home office acoustic paneling
            </button>
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className="relative mt-1">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Describe requirements or changes in natural language..."
              className="w-full pl-4 pr-12 py-3 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#003D40]"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#003D40] hover:bg-[#002B2D] text-white font-bold transition-all disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>

        {/* RIGHT: Live Structured Brief Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5 h-[580px] overflow-y-auto no-scrollbar">
          
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-[#003D40]" />
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Live Structured Project Brief
              </span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20">
              AI Detected ✓
            </span>
          </div>

          {/* Structured Fields Grid */}
          <div className="grid grid-cols-2 gap-3">
            
            {/* Field: Project Type */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 relative group">
              <div className="flex items-center justify-between text-[10px] text-[#003D40] font-semibold mb-1">
                <span>PROJECT TYPE</span>
                <span className="text-[9px] text-slate-400">AI detected</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{briefState.projectType}</div>
            </div>

            {/* Field: Area */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 relative group">
              <div className="flex items-center justify-between text-[10px] text-[#003D40] font-semibold mb-1">
                <span>TOTAL AREA</span>
                <span className="text-[9px] text-slate-400">AI detected</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{briefState.area}</div>
            </div>

            {/* Field: Location */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 relative group">
              <div className="flex items-center justify-between text-[10px] text-[#003D40] font-semibold mb-1">
                <span>LOCATION</span>
                <span className="text-[9px] text-slate-400">AI detected</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{briefState.location}</div>
            </div>

            {/* Field: Client Profile */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 relative group">
              <div className="flex items-center justify-between text-[10px] text-[#003D40] font-semibold mb-1">
                <span>CLIENT PROFILE</span>
                <span className="text-[9px] text-slate-400">AI detected</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{briefState.clientProfile}</div>
            </div>

            {/* Field: Style */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 relative group">
              <div className="flex items-center justify-between text-[10px] text-[#003D40] font-semibold mb-1">
                <span>DESIGN STYLE</span>
                <span className="text-[9px] text-slate-400">AI detected</span>
              </div>
              <div className="text-sm font-bold text-[#003D40]">{briefState.designStyle}</div>
            </div>

            {/* Field: Budget */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 relative group">
              <div className="flex items-center justify-between text-[10px] text-[#003D40] font-semibold mb-1">
                <span>TARGET BUDGET</span>
                <span className="text-[9px] text-slate-400">AI detected</span>
              </div>
              <div className="text-sm font-bold text-[#003D40]">
                ₹{(project.budget / 100000).toFixed(1)} Lakhs
              </div>
            </div>

          </div>

          {/* Color Palette Array */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-[#003D40] font-semibold mb-2">
              COLOR PALETTE DIRECTION
            </div>
            <div className="flex flex-wrap gap-2">
              {briefState.colorPalette.map((col, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2.5 py-1 rounded-lg bg-[#003D40]/10 text-[#003D40] font-medium border border-[#003D40]/20"
                >
                  {col}
                </span>
              ))}
            </div>
          </div>

          {/* Key Requirements */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-[#003D40] font-semibold mb-2">
              EXTRACTED KEY REQUIREMENTS
            </div>
            <ul className="space-y-1.5">
              {briefState.keyRequirements.map((req, idx) => (
                <li key={idx} className="text-xs text-slate-700 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#003D40] flex-shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Architectural Insights */}
          <div className="p-3.5 rounded-xl bg-[#003D40]/5 border border-[#003D40]/20">
            <div className="text-[10px] font-bold text-[#003D40] uppercase tracking-wider mb-1 flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-[#003D40]" />
              <span>AI Architectural Rationale</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed italic">
              "{briefState.aiAnalysis}"
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
