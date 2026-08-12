import React from 'react';
import { 
  Building2, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Calculator, 
  TrendingDown, 
  ShoppingBag, 
  HardHat, 
  Check, 
  Bot,
  Zap,
  ShieldCheck,
  Compass
} from 'lucide-react';

interface LandingPageViewProps {
  onLaunchApp: () => void;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({ onLaunchApp }) => {
  return (
    <div className="space-y-16 animate-in fade-in duration-300 py-4 max-w-[1400px] mx-auto px-4 text-slate-900">
      
      {/* 1. HERO SECTION */}
      <div className="text-center space-y-6 pt-8 pb-12 bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#003D40]/5 via-transparent to-transparent pointer-events-none" />

        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 text-xs font-bold uppercase tracking-widest shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#003D40]" />
          <span>The Construction AI Operating System</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black font-sans tracking-tight max-w-4xl mx-auto leading-tight text-slate-900">
          From Brief to Built.
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">
          One intelligent workspace for architects to design, price, specify, procure and execute construction projects.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onLaunchApp}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-extrabold text-sm shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
          >
            <span>Launch Architect Workstation</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Visual Pipeline Banner */}
        <div className="pt-8 max-w-3xl mx-auto">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-bold text-slate-700">
            <span>Brief</span>
            <span className="text-[#003D40]">→</span>
            <span>Space</span>
            <span className="text-[#003D40]">→</span>
            <span>Design DNA</span>
            <span className="text-[#003D40]">→</span>
            <span className="text-white bg-[#003D40] px-2.5 py-1 rounded-md">Products</span>
            <span className="text-[#003D40]">→</span>
            <span>BOQ</span>
            <span className="text-[#003D40]">→</span>
            <span>Procure</span>
            <span className="text-[#003D40]">→</span>
            <span>Execute</span>
          </div>
        </div>

      </div>

      {/* 2. PROBLEM SECTION */}
      <div className="space-y-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Your project shouldn't live in 12 different tools.
        </h2>
        <p className="text-sm text-slate-500 max-w-2xl mx-auto">
          Architects waste over 40% of their project time switching between disconnected applications.
        </p>

        {/* Disconnected Tool Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 max-w-4xl mx-auto pt-2">
          {['WhatsApp', 'Pinterest', 'AutoCAD', 'SketchUp', 'AI Generator', 'Excel', 'Supplier Calls', 'Quotation PDFs'].map((tool, i) => (
            <div key={i} className="p-3 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-400 line-through decoration-[#003D40]">
              {tool}
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-[#003D40]/5 border border-[#003D40]/20 max-w-3xl mx-auto text-center">
          <h3 className="text-lg font-bold text-[#003D40]">
            ArQonZ connects the workflow into One Intelligence Layer.
          </h3>
        </div>
      </div>

      {/* 3. CORE VALUE PROPOSITION PILLARS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#003D40]/10 text-[#003D40] flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Design with Real Products</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Click any furniture or material on generated renders to view live regional prices, verified suppliers, stock, and 1-click BOQ addition.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#003D40]/10 text-[#003D40] flex items-center justify-center font-bold">
            <TrendingDown className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Value Engineering IQ</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Automatically discover alternative materials that reduce budget overruns by 20–35% while retaining 92%+ visual similarity and design intent.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#003D40]/10 text-[#003D40] flex items-center justify-center font-bold">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">E-Negotiation & Procurement</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Dispatch unified RFQ packages directly to certified regional depots, compare side-by-side supplier matrices, and transition into site work packages.
          </p>
        </div>

      </div>

      {/* 4. FINAL CTA */}
      <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 text-center space-y-4 shadow-sm">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Ready to turn your next project into a connected workflow?
        </h2>
        <p className="text-sm text-slate-600 max-w-xl mx-auto">
          Join Dharani and principal architects taking projects from client brief to built execution.
        </p>

        <div className="pt-2">
          <button
            onClick={onLaunchApp}
            className="px-8 py-4 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-extrabold text-sm shadow-md transition-all"
          >
            Start with Design IQ Workspace
          </button>
        </div>
      </div>

    </div>
  );
};
