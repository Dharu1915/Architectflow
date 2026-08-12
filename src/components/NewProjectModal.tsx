import React, { useState } from 'react';
import { 
  Sparkles, 
  Mic, 
  Upload, 
  FileCode, 
  PenTool, 
  X, 
  ArrowRight,
  Building2
} from 'lucide-react';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (projectData: {
    name: string;
    location: string;
    budget: number;
    pathway: 'ai' | 'floorplan' | 'sketch' | 'scratch';
    initialPrompt?: string;
  }) => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onCreateProject,
}) => {
  const [selectedPathway, setSelectedPathway] = useState<'ai' | 'floorplan' | 'sketch' | 'scratch'>('ai');
  const [projectName, setProjectName] = useState('');
  const [location, setLocation] = useState('Chennai, Tamil Nadu');
  const [budgetLakhs, setBudgetLakhs] = useState('35');
  const [initialPrompt, setInitialPrompt] = useState(
    '3BHK modern family apartment with warm neutrals, walnut wood finishes, low maintenance travertine flooring and ₹35L budget.'
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateProject({
      name: projectName || 'New Architectural Project',
      location: location || 'Chennai, India',
      budget: parseFloat(budgetLakhs || '35') * 100000,
      pathway: selectedPathway,
      initialPrompt,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl shadow-2xl text-slate-900 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#003D40] flex items-center justify-center shadow-md border border-[#003D40]">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 font-sans">
                Let's build your project.
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Start with whatever you already have. ArQonZ will structure the rest.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Pathway Options */}
          <div>
            <label className="block text-xs font-bold text-[#003D40] uppercase tracking-wider mb-3">
              Choose your starting point
            </label>
            <div className="grid grid-cols-2 gap-3">
              
              {/* Talk to AI */}
              <button
                type="button"
                onClick={() => setSelectedPathway('ai')}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  selectedPathway === 'ai'
                    ? 'bg-[#003D40]/5 border-[#003D40] ring-2 ring-[#003D40]/20'
                    : 'bg-slate-50 border-slate-200 hover:border-[#003D40]/40 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] flex items-center justify-center">
                    <Mic className="w-4 h-4" />
                  </div>
                  {selectedPathway === 'ai' && (
                    <span className="w-2 h-2 rounded-full bg-[#003D40] animate-pulse" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Talk to AI</div>
                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Voice or text conversation to express brief.
                  </div>
                </div>
              </button>

              {/* Upload Floor Plan */}
              <button
                type="button"
                onClick={() => setSelectedPathway('floorplan')}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  selectedPathway === 'floorplan'
                    ? 'bg-[#003D40]/5 border-[#003D40] ring-2 ring-[#003D40]/20'
                    : 'bg-slate-50 border-slate-200 hover:border-[#003D40]/40 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] flex items-center justify-center">
                    <Upload className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Upload Floor Plan</div>
                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    PDF / CAD / scanned layout image.
                  </div>
                </div>
              </button>

              {/* Upload Existing Design */}
              <button
                type="button"
                onClick={() => setSelectedPathway('sketch')}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  selectedPathway === 'sketch'
                    ? 'bg-[#003D40]/5 border-[#003D40] ring-2 ring-[#003D40]/20'
                    : 'bg-slate-50 border-slate-200 hover:border-[#003D40]/40 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] flex items-center justify-center">
                    <FileCode className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Upload Existing Design</div>
                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Sketch / render / 3D model file.
                  </div>
                </div>
              </button>

              {/* Start from Scratch */}
              <button
                type="button"
                onClick={() => setSelectedPathway('scratch')}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  selectedPathway === 'scratch'
                    ? 'bg-[#003D40]/5 border-[#003D40] ring-2 ring-[#003D40]/20'
                    : 'bg-slate-50 border-slate-200 hover:border-[#003D40]/40 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] flex items-center justify-center">
                    <PenTool className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Start from Scratch</div>
                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Manual step-by-step project setup.
                  </div>
                </div>
              </button>

            </div>
          </div>

          {/* Quick Details Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Project Name
              </label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. Oakridge Penthouse"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#003D40]"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Chennai"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#003D40]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Target Budget (₹ Lakhs)
              </label>
              <input
                type="number"
                value={budgetLakhs}
                onChange={(e) => setBudgetLakhs(e.target.value)}
                placeholder="35"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#003D40]"
              />
            </div>
          </div>

          {/* Initial Prompt Area if Talk to AI or Scratch */}
          {selectedPathway === 'ai' && (
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#003D40]" />
                <span>Tell Design IQ about the client brief</span>
              </label>
              <textarea
                value={initialPrompt}
                onChange={(e) => setInitialPrompt(e.target.value)}
                rows={3}
                placeholder="Describe client requirements, room count, style preference, budget..."
                className="w-full p-3 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#003D40] resize-none leading-relaxed"
              />
            </div>
          )}

          {/* Footer Submit Button */}
          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all"
            >
              <span>Initialize Workspace</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
