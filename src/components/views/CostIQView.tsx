import React from 'react';
import { ProjectData } from '../../types';
import { 
  Calculator, 
  Sparkles, 
  TrendingDown, 
  AlertTriangle, 
  ArrowRight, 
  DollarSign, 
  PieChart, 
  BarChart3 
} from 'lucide-react';

interface CostIQViewProps {
  project: ProjectData;
  onNavigateStage: (stage: any) => void;
}

export const CostIQView: React.FC<CostIQViewProps> = ({
  project,
  onNavigateStage,
}) => {
  const budget = project.budget; // e.g. 3,500,000
  const currentEstimate = project.currentEstimate; // e.g. 3,420,000
  const isOverBudget = currentEstimate > budget;
  const diff = Math.abs(currentEstimate - budget);

  const breakdown = [
    { trade: 'Civil & Drywall', pct: 14, amount: 480000 },
    { trade: 'Flooring & Tiling', pct: 18, amount: 620000 },
    { trade: 'Modular Kitchen & Pantry', pct: 20, amount: 680000 },
    { trade: 'Wardrobes & Millwork', pct: 22, amount: 750000 },
    { trade: 'Loose Furniture', pct: 12, amount: 410000 },
    { trade: 'Architectural Lighting', pct: 8, amount: 270000 },
    { trade: 'Electrical & Plumbing', pct: 6, amount: 210000 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Stage Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            <span>Stage 10: Cost IQ Dashboard</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans mt-0.5">
            Visual Budget & Trade Breakdown
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time financial tracking connecting design specifications to trade allocations and risk management.
          </p>
        </div>

        <button
          onClick={() => onNavigateStage('ve')}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
        >
          <span>Explore Value Engineering →</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Budget Dashboard Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Target Budget */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
          <div className="text-xs font-bold text-[#003D40] uppercase tracking-wider">TARGET BUDGET</div>
          <div className="text-3xl font-black text-slate-900">
            ₹{budget.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-500">Client Approved Limit</p>
        </div>

        {/* Card 2: Current Estimate */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
          <div className="text-xs font-bold text-[#003D40] uppercase tracking-wider">CURRENT ESTIMATE</div>
          <div className="text-3xl font-black text-[#003D40]">
            ₹{currentEstimate.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-500">Traceable to BOQ Line Items</p>
        </div>

        {/* Card 3: Variance Status */}
        <div className={`p-6 rounded-2xl border shadow-sm space-y-2 ${
          isOverBudget ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'
        }`}>
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            {isOverBudget ? 'OVER BUDGET RISK' : 'UNDER BUDGET VARIANCE'}
          </div>
          <div className={`text-3xl font-black ${isOverBudget ? 'text-amber-700' : 'text-emerald-700'}`}>
            {isOverBudget ? `+₹${diff.toLocaleString('en-IN')}` : `-₹${diff.toLocaleString('en-IN')}`}
          </div>
          <p className="text-[11px] text-slate-600">
            {isOverBudget ? 'Requires Value Engineering' : 'Within Financial Parameters ✓'}
          </p>
        </div>

      </div>

      {/* Trade Allocation & AI Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Trade Allocation Bars */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <PieChart className="w-4 h-4 text-[#003D40]" />
              <span>Budget Allocation by Construction Trade</span>
            </h3>
            <span className="text-xs text-[#003D40] font-bold">100% Allocated</span>
          </div>

          <div className="space-y-3">
            {breakdown.map((t, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-800 font-semibold">{t.trade}</span>
                  <span className="text-[#003D40] font-bold">₹{t.amount.toLocaleString('en-IN')} ({t.pct}%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-[#003D40] rounded-full"
                    style={{ width: `${t.pct * 3}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: AI Cost Recommendations */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="pb-3 border-b border-slate-100 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#003D40]" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              AI Potential Savings
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-800">
                <span>Flooring Alternative</span>
                <span className="text-[#003D40]">₹72,000 Saving</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Switch imported travertine to high-durability porcelain slab.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-800">
                <span>Lighting Optimization</span>
                <span className="text-[#003D40]">₹45,000 Saving</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Standardize track profile driver channels to regional manufacturer.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-800">
                <span>Supplier B E-Negotiation</span>
                <span className="text-[#003D40]">₹68,400 Saving</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Consolidate millwork order to single verified depot.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#003D40]/5 border border-[#003D40]/20 text-center">
            <div className="text-[10px] font-bold text-[#003D40] uppercase">TOTAL AI SAVINGS</div>
            <div className="text-2xl font-black text-[#003D40] my-1">₹1,85,400</div>
            <button
              onClick={() => onNavigateStage('ve')}
              className="mt-2 w-full py-2 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs transition-all shadow-md"
            >
              Apply Value Engineering
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
