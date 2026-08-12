import React from 'react';
import { ProjectData } from '../../types';
import { 
  Dna, 
  Sparkles, 
  CheckCircle2, 
  Palette, 
  Layers, 
  Lamp, 
  Box, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface DesignDNAViewProps {
  project: ProjectData;
  onProceedToCanvas: () => void;
}

export const DesignDNAView: React.FC<DesignDNAViewProps> = ({
  project,
  onProceedToCanvas,
}) => {
  const dna = project.designDna;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Dna className="w-4 h-4" />
            <span>Stage 04: Project Design DNA</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans mt-0.5">
            Project Design DNA Rules Engine
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            This Design DNA acts as the intelligence guardrail for every generated room, material specification, product choice, and BOQ line item.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 text-xs font-bold shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-[#003D40]" />
            <span>Design DNA Active ✓</span>
          </div>

          <button
            onClick={onProceedToCanvas}
            className="flex items-center space-x-2 px-5 py-2 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all"
          >
            <span>Open Design Canvas →</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main DNA Cards Container */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-8">
        
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#003D40] flex items-center justify-center text-white font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                ACTIVE DESIGN DNA SPECIFICATION
              </h2>
              <span className="text-xs text-slate-500">
                Enforcing design consistency across 4 rooms & 128 project items
              </span>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20">
            Japandi & Warm Luxury Blend
          </span>
        </div>

        {/* 5 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Pillar 1: Colours */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
              <Palette className="w-4 h-4" />
              <span>COLOUR PALETTE</span>
            </div>
            <div className="space-y-2">
              {dna.colors.map((c, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span
                      className="w-4 h-4 rounded-full border border-slate-300"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-xs font-semibold text-slate-800">{c.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#003D40] font-bold">{c.hex}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pillar 2: Materials */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>APPROVED MATERIALS</span>
            </div>
            <div className="space-y-2">
              {dna.materials.map((m, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-xs font-semibold text-slate-800">{m}</span>
                  <span className="text-[10px] text-[#003D40] font-bold bg-[#003D40]/10 px-2 py-0.5 rounded border border-[#003D40]/20">
                    Verified
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pillar 3: Furniture Language */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
              <Box className="w-4 h-4" />
              <span>FURNITURE LANGUAGE</span>
            </div>
            <p className="text-xs font-medium text-slate-800 leading-relaxed p-3 rounded-lg bg-white border border-slate-200">
              {dna.furnitureStyle}
            </p>
            <div className="text-[11px] text-slate-500 italic">
              Softened corners reduce visual noise and comply with child safety guidelines.
            </div>
          </div>

          {/* Pillar 4: Lighting Temperature */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
              <Lamp className="w-4 h-4" />
              <span>LIGHTING SPECIFICATION</span>
            </div>
            <p className="text-xs font-medium text-[#003D40] leading-relaxed p-3 rounded-lg bg-white border border-slate-200">
              {dna.lightingTemp}
            </p>
            <div className="text-[11px] text-slate-500 italic">
              Indirect architectural cove illumination paired with satin brass accent spotlights.
            </div>
          </div>

          {/* Pillar 5: Architectural Forms */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>FORM LANGUAGE</span>
            </div>
            <p className="text-xs font-medium text-slate-800 leading-relaxed p-3 rounded-lg bg-white border border-slate-200">
              {dna.forms}
            </p>
            <div className="text-[11px] text-slate-500 italic">
              Vertical fluted fluting details add structural depth without increasing floor space footprint.
            </div>
          </div>

          {/* Pillar 6: Guardrail Guarantee Card */}
          <div className="p-5 rounded-2xl bg-[#003D40]/5 border border-[#003D40]/20 space-y-3 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-bold text-[#003D40] uppercase tracking-wider mb-1">
                DESIGN INTEGRITY GUARANTEE
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                Every render respects this DNA.
              </h4>
              <p className="text-xs text-slate-600 mt-1">
                When you or AI modify items in the Design Canvas or Value Engineering, Design IQ prevents aesthetic conflicts.
              </p>
            </div>
            <button
              onClick={onProceedToCanvas}
              className="w-full py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white text-xs font-bold transition-all shadow-md"
            >
              Proceed to Design Canvas
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
