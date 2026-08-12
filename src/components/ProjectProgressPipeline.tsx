import React from 'react';
import { ProjectStage, ProjectData } from '../types';
import { 
  Check, 
  Sparkles, 
  FileText, 
  Layout, 
  Palette, 
  Dna, 
  Box, 
  Layers, 
  Package, 
  Calculator, 
  TrendingDown, 
  ShoppingBag, 
  Scale, 
  CheckCircle, 
  Presentation, 
  HardHat,
  BarChart3,
  ChevronRight
} from 'lucide-react';

interface PipelineProps {
  project: ProjectData;
  activeStage: ProjectStage;
  onSelectStage: (stage: ProjectStage) => void;
}

interface StageConfig {
  id: ProjectStage;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  stepIndex: number;
}

const STAGES: StageConfig[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview', icon: BarChart3, stepIndex: 0 },
  { id: 'brief', label: 'Brief IQ', shortLabel: 'Brief', icon: FileText, stepIndex: 1 },
  { id: 'space', label: 'Space IQ', shortLabel: 'Space', icon: Layout, stepIndex: 2 },
  { id: 'concept', label: 'Concept IQ', shortLabel: 'Concept', icon: Palette, stepIndex: 3 },
  { id: 'dna', label: 'Design DNA', shortLabel: 'DNA', icon: Dna, stepIndex: 4 },
  { id: 'design', label: 'Design Canvas', shortLabel: 'Design', icon: Sparkles, stepIndex: 5 },
  { id: 'model', label: '3D Assets', shortLabel: '3D', icon: Box, stepIndex: 6 },
  { id: 'materials', label: 'Materials', shortLabel: 'Materials', icon: Layers, stepIndex: 7 },
  { id: 'products', label: 'Products', shortLabel: 'Products', icon: Package, stepIndex: 8 },
  { id: 'boq', label: 'BOQ', shortLabel: 'BOQ', icon: Calculator, stepIndex: 9 },
  { id: 'cost', label: 'Cost IQ', shortLabel: 'Cost', icon: Calculator, stepIndex: 10 },
  { id: 've', label: 'Value Eng.', shortLabel: 'Value Eng', icon: TrendingDown, stepIndex: 11 },
  { id: 'procurement', label: 'Procurement', shortLabel: 'Procure', icon: ShoppingBag, stepIndex: 12 },
  { id: 'negotiation', label: 'Negotiation', shortLabel: 'Negotiate', icon: Scale, stepIndex: 13 },
  { id: 'approval', label: 'Approvals', shortLabel: 'Approve', icon: CheckCircle, stepIndex: 14 },
  { id: 'presentation', label: 'Presentation', shortLabel: 'Present', icon: Presentation, stepIndex: 15 },
  { id: 'execution', label: 'Execution', shortLabel: 'Execute', icon: HardHat, stepIndex: 16 },
];

export const ProjectProgressPipeline: React.FC<PipelineProps> = ({
  project,
  activeStage,
  onSelectStage,
}) => {
  // Determine completed stages based on progress or current stage index
  const currentStageObj = STAGES.find((s) => s.id === activeStage) || STAGES[0];

  return (
    <div className="bg-white border-b border-slate-200 px-4 py-2.5 shadow-sm overflow-x-auto no-scrollbar">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between min-w-[1100px]">
        
        {/* Stage Buttons Chain */}
        <div className="flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto no-scrollbar py-1">
          {STAGES.map((stg) => {
            const Icon = stg.icon;
            const isActive = activeStage === stg.id;
            const isCompleted = stg.stepIndex < currentStageObj.stepIndex || (stg.stepIndex === 1 && project.brief.confirmed);

            return (
              <React.Fragment key={stg.id}>
                <button
                  onClick={() => onSelectStage(stg.id)}
                  className={`group relative flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#003D40] text-white shadow-sm border border-[#003D40] ring-1 ring-[#003D40]/30'
                      : isCompleted
                      ? 'bg-[#003D40]/10 text-[#003D40] hover:bg-[#003D40]/20 border border-[#003D40]/20'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 border border-slate-200'
                  }`}
                >
                  {isCompleted ? (
                    <span className="w-4 h-4 rounded-full bg-[#003D40]/20 text-[#003D40] flex items-center justify-center font-bold text-[10px]">
                      ✓
                    </span>
                  ) : isActive ? (
                    <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  ) : (
                    <Icon className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  )}

                  <span className="text-[11px] font-medium tracking-tight">
                    {stg.shortLabel}
                  </span>
                </button>

                {stg.stepIndex < STAGES.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-slate-300 flex-shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Right Stage Summary Metric */}
        <div className="hidden xl:flex items-center space-x-3 pl-4 border-l border-slate-200">
          <div className="text-right">
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
              Project Progress
            </div>
            <div className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
              <span>{project.progressPct}% Complete</span>
              <span className="text-[10px] text-[#003D40] bg-[#003D40]/10 px-1.5 py-0.2 rounded border border-[#003D40]/20 font-medium">
                ₹{(project.currentEstimate / 100000).toFixed(1)}L / ₹{(project.budget / 100000).toFixed(1)}L
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
