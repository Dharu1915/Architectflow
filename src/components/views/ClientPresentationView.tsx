import React, { useState } from 'react';
import { ProjectData } from '../../types';
import { 
  Presentation, 
  Sparkles, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Building2, 
  Dna, 
  Layout, 
  Calculator, 
  HardHat,
  ArrowRight
} from 'lucide-react';

interface ClientPresentationViewProps {
  project: ProjectData;
  onNavigateStage: (stage: any) => void;
}

export const ClientPresentationView: React.FC<ClientPresentationViewProps> = ({
  project,
  onNavigateStage,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: '01. Project Executive Overview',
      subtitle: project.name,
      content: `${project.subtitle} · ${project.areaSqFt} sq.ft · ${project.location}. Target Budget: ₹${(project.budget / 100000).toFixed(1)}L | Final Estimate: ₹${(project.currentEstimate / 100000).toFixed(1)}L`,
      image: project.thumbnail,
    },
    {
      title: '02. Design Direction & Concept',
      subtitle: 'Contemporary Warm Luxury',
      content: 'Sophisticated neutrals, smoked walnut veneers, honed travertine, and warm 3000K indirect cove lighting.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: '03. Project Design DNA Guardrails',
      subtitle: 'Active Design DNA Specification',
      content: 'Enforces material quality, color palette adherence, child-friendly rounded joinery, and acoustic insulation.',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: '04. Final BOQ & Procurement Schedule',
      subtitle: 'Verified Itemised Commercials',
      content: `Total BOQ Estimate: ₹${project.currentEstimate.toLocaleString('en-IN')}. All 128 items priced with certified regional suppliers.`,
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  const slide = slides[currentSlide];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Stage Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Presentation className="w-4 h-4" />
            <span>Stage 15: Client Presentation Deck</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans mt-0.5">
            Auto-Generated Architectural Presentation
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            11-section executive pitch deck compiled directly from project brief, 3D renders, Design DNA, BOQ, and supplier bids.
          </p>
        </div>

        <button
          onClick={() => onNavigateStage('execution')}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
        >
          <span>Move to Site Execution →</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Slide Presentation Canvas */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        
        <div className="relative w-full aspect-[16/9] max-h-[500px] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between p-8 text-white">
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />

          {/* Top Slide Header */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs font-bold text-[#003D40] uppercase tracking-widest bg-white/90 px-3 py-1 rounded-md">
              <Building2 className="w-4 h-4" />
              <span>ArQonZ Design IQ Presentation</span>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-sm">
              Slide {currentSlide + 1} of {slides.length}
            </span>
          </div>

          {/* Center Slide Content */}
          <div className="relative z-10 space-y-3 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
              {slide.title}
            </h2>
            <h3 className="text-base font-bold text-teal-300">
              {slide.subtitle}
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed font-medium">
              {slide.content}
            </p>
          </div>

          {/* Footer Logo */}
          <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10 text-xs text-slate-300">
            <span>Prepared for: Client Dharani</span>
            <span className="font-bold text-white">Design it. Price it. Procure it. Build it.</span>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 transition-all disabled:opacity-40 flex items-center space-x-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Slide</span>
          </button>

          <div className="flex items-center space-x-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentSlide === idx ? 'bg-[#003D40] w-8' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide((prev) => Math.min(slides.length - 1, prev + 1))}
            disabled={currentSlide === slides.length - 1}
            className="px-4 py-2 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white text-xs font-bold transition-all disabled:opacity-40 flex items-center space-x-1 shadow-md"
          >
            <span>Next Slide</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
