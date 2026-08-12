import React, { useState } from 'react';
import { ProjectData, ValueEngineeringItem } from '../../types';
import { 
  TrendingDown, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Check, 
  ShieldCheck, 
  DollarSign,
  Layers,
  Zap
} from 'lucide-react';

interface ValueEngineeringViewProps {
  project: ProjectData;
  onApplyVEItem: (veItemId: string) => void;
  onNavigateStage: (stage: any) => void;
}

export const ValueEngineeringView: React.FC<ValueEngineeringViewProps> = ({
  project,
  onApplyVEItem,
  onNavigateStage,
}) => {
  const [veList, setVeList] = useState<ValueEngineeringItem[]>(project.veItems);

  const totalPotentialSavings = veList.reduce(
    (acc, item) => acc + (item.applied ? 0 : item.potentialSavings),
    0
  );

  const appliedSavings = veList.reduce(
    (acc, item) => acc + (item.applied ? item.potentialSavings : 0),
    0
  );

  const handleApply = (id: string) => {
    setVeList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, applied: true } : item))
    );
    onApplyVEItem(id);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Stage Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <TrendingDown className="w-4 h-4" />
            <span>Stage 11: Value Engineering IQ</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans mt-0.5">
            Reduce cost without destroying design intent.
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            AI matches high-similarity alternate materials and products with zero compromise on visual language or durability.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="text-[10px] text-[#003D40] font-bold uppercase">SAVINGS APPLIED</div>
            <div className="text-xl font-black text-[#003D40]">
              ₹{appliedSavings.toLocaleString('en-IN')}
            </div>
          </div>

          <button
            onClick={() => onNavigateStage('procurement')}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
          >
            <span>Proceed to Procurement →</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Summary Box */}
      <div className="p-5 rounded-2xl bg-[#003D40]/10 border border-[#003D40]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#003D40] text-white flex items-center justify-center font-bold">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              AI Total Potential Savings: ₹{totalPotentialSavings.toLocaleString('en-IN')} Remaining
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              3 alternative specifications detected with &gt;92% visual similarity rating.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            veList.forEach((item) => handleApply(item.id));
          }}
          className="px-4 py-2 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs transition-all shadow-md whitespace-nowrap"
        >
          Apply All Alternatives (Save ₹{totalPotentialSavings.toLocaleString('en-IN')})
        </button>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="space-y-4">
        {veList.map((ve) => (
          <div
            key={ve.id}
            className={`p-6 rounded-2xl border transition-all shadow-sm ${
              ve.applied
                ? 'bg-white border-[#003D40] ring-1 ring-[#003D40]/30'
                : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6">
              
              {/* Left Box: Current Specified Material */}
              <div className="flex-1 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">
                  CURRENT SPECIFICATION
                </div>
                <h4 className="text-base font-bold text-slate-900">{ve.currentName}</h4>
                <p className="text-xs text-slate-500">{ve.currentSpec}</p>
                <div className="text-sm font-bold text-amber-700 pt-1">
                  ₹{ve.currentPrice} / {ve.unit}
                </div>
              </div>

              {/* Center Divider: VS Badge */}
              <div className="flex items-center justify-center">
                <div className="w-9 h-9 rounded-full bg-[#003D40]/10 text-[#003D40] font-bold text-xs flex items-center justify-center border border-[#003D40]/20">
                  VS
                </div>
              </div>

              {/* Right Box: Proposed High-Value Alternative */}
              <div className="flex-1 p-4 rounded-xl bg-[#003D40]/5 border border-[#003D40]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#003D40] uppercase tracking-wider">
                    RECOMMENDED AI ALTERNATIVE
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20">
                    {ve.visualSimilarityPct}% Similarity
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-900">{ve.alternativeName}</h4>
                <p className="text-xs text-slate-600">{ve.alternativeSpec}</p>
                <div className="text-sm font-bold text-[#003D40] pt-1">
                  ₹{ve.alternativePrice} / {ve.unit}
                </div>
              </div>

              {/* Summary Stats & Action */}
              <div className="lg:w-64 flex flex-col justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <div className="text-[10px] text-[#003D40] font-bold uppercase">ESTIMATED SAVINGS</div>
                  <div className="text-xl font-black text-[#003D40] my-0.5">
                    ₹{ve.potentialSavings.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1 italic leading-tight">
                    "{ve.rationale}"
                  </div>
                </div>

                <button
                  onClick={() => handleApply(ve.id)}
                  disabled={ve.applied}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all mt-3 flex items-center justify-center space-x-1.5 ${
                    ve.applied
                      ? 'bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/30 cursor-default'
                      : 'bg-[#003D40] hover:bg-[#002B2D] text-white shadow-md'
                  }`}
                >
                  {ve.applied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Alternative Applied ✓</span>
                    </>
                  ) : (
                    <span>Apply Alternative</span>
                  )}
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
