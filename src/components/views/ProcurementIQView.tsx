import React, { useState } from 'react';
import { ProjectData } from '../../types';
import { 
  ShoppingBag, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Truck, 
  Send, 
  Layers, 
  Users,
  ShieldCheck,
  Scale
} from 'lucide-react';

interface ProcurementIQViewProps {
  project: ProjectData;
  onNavigateStage: (stage: any) => void;
}

export const ProcurementIQView: React.FC<ProcurementIQViewProps> = ({
  project,
  onNavigateStage,
}) => {
  const [rfqDispatched, setRfqDispatched] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Stage Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <ShoppingBag className="w-4 h-4" />
            <span>Stage 12: Procurement IQ</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans mt-0.5">
            Your project is ready to procure.
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            128 Items · ₹18.4L Estimated Procurement · 32 Products · 18 Materials · 12 Verified Suppliers
          </p>
        </div>

        <button
          onClick={() => onNavigateStage('negotiation')}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
        >
          <span>Open E-Negotiation Matrix →</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Procurement Workflow Pipeline visual */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
        
        <div className="text-center space-y-1">
          <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">
            CONNECTED PROCUREMENT PIPELINE
          </h2>
          <p className="text-xs text-slate-500">
            Dispatches automated RFQ package to verified manufacturers with guaranteed lead times.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-center">
          
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] font-bold text-xs flex items-center justify-center mx-auto">
              01
            </div>
            <div className="text-xs font-bold text-slate-900">ONE REQUEST</div>
            <div className="text-[10px] text-slate-500">Unified BOQ payload</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] font-bold text-xs flex items-center justify-center mx-auto">
              02
            </div>
            <div className="text-xs font-bold text-slate-900">12 SUPPLIERS</div>
            <div className="text-[10px] text-slate-500">Verified regional depots</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] font-bold text-xs flex items-center justify-center mx-auto">
              03
            </div>
            <div className="text-xs font-bold text-slate-900">COMPARE</div>
            <div className="text-[10px] text-slate-500">Price, warranty, lead time</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] font-bold text-xs flex items-center justify-center mx-auto">
              04
            </div>
            <div className="text-xs font-bold text-slate-900">NEGOTIATE</div>
            <div className="text-[10px] text-slate-500">AI best value scoring</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] font-bold text-xs flex items-center justify-center mx-auto">
              05
            </div>
            <div className="text-xs font-bold text-slate-900">EXECUTE</div>
            <div className="text-[10px] text-slate-500">Site work package</div>
          </div>

        </div>

        {/* Action Callout */}
        <div className="pt-2 text-center">
          <button
            onClick={() => setRfqDispatched(true)}
            className="px-8 py-3 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-extrabold text-xs transition-all shadow-md"
          >
            {rfqDispatched ? 'RFQ Dispatched to 12 Suppliers ✓' : 'Dispatch RFQ Package to 12 Verified Suppliers'}
          </button>
        </div>

      </div>

    </div>
  );
};
