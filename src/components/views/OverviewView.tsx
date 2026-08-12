import React from 'react';
import { ProjectData, ProjectStage } from '../../types';
import { 
  Building2, 
  ArrowRight, 
  Sparkles, 
  AlertTriangle, 
  TrendingDown, 
  ShoppingBag, 
  CheckCircle2, 
  Clock, 
  DollarSign,
  Layers,
  ChevronRight
} from 'lucide-react';

interface OverviewViewProps {
  projects: ProjectData[];
  activeProject: ProjectData;
  onSelectProject: (id: string) => void;
  onNavigateStage: (stage: ProjectStage) => void;
  onOpenNewProject: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  projects,
  activeProject,
  onSelectProject,
  onNavigateStage,
  onOpenNewProject,
}) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Welcome Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Architect Operating Workspace</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-sans tracking-tight">
              Good morning, Dharani
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-xl">
              Your projects are moving forward. One intelligence layer connects your design intent, specifications, BOQ, and supplier procurement.
            </p>
          </div>
          <button
            onClick={onOpenNewProject}
            className="flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
          >
            <Building2 className="w-4 h-4" />
            <span>+ Start New Project</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Projects & AI Project Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Active Projects List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#003D40] uppercase tracking-wider flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-[#003D40]" />
              <span>Active Projects ({projects.length})</span>
            </h2>
            <span className="text-xs text-slate-500">All systems synced</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {projects.map((proj) => {
              const isSelected = proj.id === activeProject.id;
              return (
                <div
                  key={proj.id}
                  className={`p-5 rounded-2xl border transition-all relative group ${
                    isSelected
                      ? 'bg-white border-[#003D40] shadow-md ring-1 ring-[#003D40]/20'
                      : 'bg-white border-slate-200 hover:border-[#003D40]/40'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    
                    {/* Left Thumbnail + Info */}
                    <div className="flex items-start space-x-4">
                      <img
                        src={proj.thumbnail}
                        alt={proj.name}
                        className="w-20 h-20 rounded-xl object-cover border border-slate-200 shadow-sm flex-shrink-0"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#003D40] transition-colors">
                            {proj.name}
                          </h3>
                          {isSelected && (
                            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20">
                              Active Workspace
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {proj.subtitle} · {proj.areaSqFt} sq.ft · {proj.location}
                        </p>
                        
                        <div className="flex items-center space-x-4 mt-3">
                          <div className="text-xs">
                            <span className="text-slate-500">Budget: </span>
                            <span className="font-bold text-slate-900">₹{(proj.budget / 100000).toFixed(1)}L</span>
                          </div>
                          <div className="text-xs">
                            <span className="text-slate-500">Estimate: </span>
                            <span className="font-bold text-[#003D40]">₹{(proj.currentEstimate / 100000).toFixed(1)}L</span>
                          </div>
                          <div className="text-xs">
                            <span className="text-slate-500">Stage: </span>
                            <span className="font-semibold text-slate-800 capitalize">{proj.currentStage}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Action & Progress Meter */}
                    <div className="flex flex-col items-end justify-between self-stretch sm:self-auto min-w-[140px]">
                      <div className="w-full text-right mb-2">
                        <span className="text-xs font-extrabold text-[#003D40]">{proj.progressPct}%</span>
                        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
                          <div
                            className="h-full bg-[#003D40] rounded-full"
                            style={{ width: `${proj.progressPct}%` }}
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          onSelectProject(proj.id);
                          onNavigateStage(proj.currentStage);
                        }}
                        className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white text-xs font-bold transition-all shadow-sm w-full justify-center"
                      >
                        <span>Continue Workspace</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* Connected Pipeline Banner */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#003D40]/10 border border-[#003D40]/20 flex items-center justify-center text-[#003D40]">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  One Project → One Intelligence Layer → One Connected Workflow
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Eliminates switching between WhatsApp, AutoCAD, Excel, Pinterest, and quotation PDFs.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateStage('design')}
              className="text-xs font-bold text-[#003D40] hover:text-[#002B2D] flex items-center space-x-1 whitespace-nowrap"
            >
              <span>Open Design Canvas</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Col: AI Project Insights Panel */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#003D40] uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#003D40]" />
              <span>AI Project Insights (AQIQ)</span>
            </h2>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 font-medium">
              Live Feed
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
            
            {/* Insights list */}
            {activeProject.insights?.map((ins) => (
              <div
                key={ins.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#003D40]/40 transition-all space-y-2"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    {ins.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />}
                    {ins.type === 'savings' && <TrendingDown className="w-4 h-4 text-[#003D40] flex-shrink-0" />}
                    {ins.type === 'action' && <ShoppingBag className="w-4 h-4 text-blue-600 flex-shrink-0" />}
                    <h4 className="text-xs font-bold text-slate-900 leading-tight">
                      {ins.title}
                    </h4>
                  </div>
                </div>

                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {ins.description}
                </p>

                <div className="pt-1 flex items-center justify-between border-t border-slate-200/60">
                  <span className="text-[10px] font-bold text-[#003D40] bg-[#003D40]/10 px-2 py-0.5 rounded border border-[#003D40]/20">
                    {ins.impactValue}
                  </span>
                  {ins.stageTarget && (
                    <button
                      onClick={() => onNavigateStage(ins.stageTarget!)}
                      className="text-[11px] font-bold text-[#003D40] hover:text-[#002B2D] flex items-center space-x-1"
                    >
                      <span>{ins.ctaText || 'Take Action'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Total Potential Savings Highlight */}
            <div className="p-4 rounded-xl bg-[#003D40]/5 border border-[#003D40]/20 text-center">
              <div className="text-[11px] font-bold text-[#003D40] uppercase tracking-wider">
                Total Value Engineering Potential
              </div>
              <div className="text-2xl font-black text-[#003D40] my-1">
                ₹1,85,400
              </div>
              <p className="text-[10px] text-slate-500">
                Without altering design intent or materials class
              </p>
              <button
                onClick={() => onNavigateStage('ve')}
                className="mt-3 w-full py-2 rounded-lg bg-[#003D40] hover:bg-[#002B2D] text-white text-xs font-bold transition-all shadow-md"
              >
                Launch Value Engineering IQ
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
