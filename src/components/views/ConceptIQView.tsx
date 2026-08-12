import React from 'react';
import { ProjectData, DesignConcept } from '../../types';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Palette, 
  Layers, 
  Lamp, 
  Check,
  Compass
} from 'lucide-react';

interface ConceptIQViewProps {
  project: ProjectData;
  onSelectConcept: (conceptId: string) => void;
  onProceedToDesignDNA: () => void;
}

export const ConceptIQView: React.FC<ConceptIQViewProps> = ({
  project,
  onSelectConcept,
  onProceedToDesignDNA,
}) => {
  const selectedConcept = project.concepts.find((c) => c.id === project.selectedConceptId) || project.concepts[0];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Stage 03: Concept IQ</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans mt-0.5">
            Choose your design direction.
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Design IQ synthesized 4 distinct architectural directions based on your client brief and space analysis.
          </p>
        </div>

        <button
          onClick={onProceedToDesignDNA}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
        >
          <span>Use Selected Direction & Set DNA →</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 4 Concept Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.concepts.map((concept, index) => {
          const isSelected = concept.id === project.selectedConceptId;

          return (
            <div
              key={concept.id}
              onClick={() => onSelectConcept(concept.id)}
              className={`group relative rounded-2xl border overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-white border-[#003D40] ring-2 ring-[#003D40]/30 shadow-md'
                  : 'bg-white border-slate-200 hover:border-[#003D40]/40'
              }`}
            >
              {/* Concept Hero Visual */}
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={concept.image}
                  alt={concept.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-black/20 to-transparent" />
                
                {/* Concept Number Badge */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white border border-white/20">
                  Concept 0{index + 1}
                </div>

                {/* Selection Checkbox Pill */}
                {isSelected && (
                  <div className="absolute top-3 right-3 bg-[#003D40] text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-md">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Selected Direction</span>
                  </div>
                )}

                {/* Title & Tagline overlay */}
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-xl font-bold text-white tracking-tight drop-shadow-md">
                    {concept.title}
                  </h3>
                  <p className="text-xs text-slate-200 mt-0.5 line-clamp-1">
                    {concept.tagline}
                  </p>
                </div>
              </div>

              {/* Card Details Body */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                
                <div className="space-y-3">
                  
                  {/* Color Palette Swatches */}
                  <div>
                    <div className="text-[10px] font-bold text-[#003D40] uppercase tracking-wider mb-1.5 flex items-center space-x-1">
                      <Palette className="w-3 h-3 text-[#003D40]" />
                      <span>COLOR PALETTE</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {concept.colorPalette.map((hex, i) => (
                        <div key={i} className="flex items-center space-x-1 bg-slate-100 px-2 py-1 rounded-lg border border-slate-200">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-inner"
                            style={{ backgroundColor: hex }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Materials Language */}
                  <div>
                    <div className="text-[10px] font-bold text-[#003D40] uppercase tracking-wider mb-1 flex items-center space-x-1">
                      <Layers className="w-3 h-3 text-[#003D40]" />
                      <span>MATERIALS LANGUAGE</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {concept.materials.map((m, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Furniture & Lighting */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                    <div>
                      <span className="font-semibold text-[#003D40] block text-[10px]">FURNITURE</span>
                      <span className="line-clamp-2">{concept.furnitureStyle}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#003D40] block text-[10px]">LIGHTING</span>
                      <span className="line-clamp-2">{concept.lightingStyle}</span>
                    </div>
                  </div>

                  {/* Design Rationale */}
                  <p className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    "{concept.designRationale}"
                  </p>

                </div>

                {/* Bottom CTA Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectConcept(concept.id);
                    onProceedToDesignDNA();
                  }}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all mt-4 flex items-center justify-center space-x-1.5 ${
                    isSelected
                      ? 'bg-[#003D40] text-white hover:bg-[#002B2D] shadow-md'
                      : 'bg-slate-100 text-slate-800 hover:bg-[#003D40] hover:text-white border border-slate-200'
                  }`}
                >
                  <span>{isSelected ? 'Use This Direction ✓' : 'Select This Direction'}</span>
                </button>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
