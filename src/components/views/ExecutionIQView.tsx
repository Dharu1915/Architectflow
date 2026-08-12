import React, { useState } from 'react';
import { ProjectData } from '../../types';
import { 
  HardHat, 
  Sparkles, 
  CheckCircle2, 
  Truck, 
  Clock, 
  ClipboardCheck, 
  ShieldCheck, 
  Building2,
  PackageCheck
} from 'lucide-react';

interface ExecutionIQViewProps {
  project: ProjectData;
  onNavigateStage: (stage: any) => void;
}

export const ExecutionIQView: React.FC<ExecutionIQViewProps> = ({
  project,
  onNavigateStage,
}) => {
  const milestones = [
    { title: 'Approved Design & BOQ', status: 'Completed ✓', date: '2026-08-08', active: false },
    { title: 'Work Package Decomposition', status: 'Completed ✓', date: '2026-08-09', active: false },
    { title: 'Material Dispatch & Supplier POs', status: 'In Progress ●', date: '2026-08-11', active: true },
    { title: 'Site Delivery & Quality Inspection', status: 'Upcoming', date: '2026-08-18', active: false },
    { title: 'Site Execution & Joinery Fitout', status: 'Upcoming', date: '2026-08-25', active: false },
    { title: 'Final Handover & Snagging Check', status: 'Upcoming', date: '2026-09-05', active: false },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Stage Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <HardHat className="w-4 h-4" />
            <span>Stage 17: Execution IQ</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans mt-0.5">
            Site Execution & Work Package Engine
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            ArQonZ does not stop at rendering. Design intelligence flows directly into contractor work packages, site deliveries, quality inspections, and handover.
          </p>
        </div>

        <div className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-[#003D40]" />
          <span>Execution Sync Active ✓</span>
        </div>
      </div>

      {/* Execution Workflow Journey Pipeline */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
        
        <div className="text-center space-y-1">
          <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">
            DESIGN TO BUILT EXECUTION PIPELINE
          </h2>
          <p className="text-xs text-slate-500">
            Connecting architectural design data directly to ground-level site operations.
          </p>
        </div>

        {/* Milestones Horizontal Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${
                m.active
                  ? 'bg-[#003D40]/10 border-[#003D40] ring-2 ring-[#003D40]/30 shadow-sm'
                  : m.status.includes('Completed')
                  ? 'bg-slate-50 border-slate-200'
                  : 'bg-slate-50/50 border-slate-200 opacity-60'
              }`}
            >
              <div className="text-[10px] font-bold text-[#003D40]">STAGE 0{idx + 1}</div>
              <h3 className="text-xs font-bold text-slate-900 leading-snug">{m.title}</h3>
              <div className="pt-2 border-t border-slate-200 text-[10px] font-semibold text-[#003D40]">
                {m.status}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Work Package Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-[#003D40] font-bold text-xs">
            <PackageCheck className="w-4 h-4" />
            <span>PACKAGE 01: CIVIL & FLOORING</span>
          </div>
          <p className="text-xs text-slate-600">
            Travertine slab tile laying in Master Suite & Living Room (220 sq.ft). Leveling compound approved.
          </p>
          <div className="text-[10px] font-semibold text-[#003D40] bg-[#003D40]/10 px-2.5 py-1 rounded w-fit border border-[#003D40]/20">
            Dispatch Status: Materials Delivered to Site
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-[#003D40] font-bold text-xs">
            <HardHat className="w-4 h-4" />
            <span>PACKAGE 02: JOINERY & VENEER</span>
          </div>
          <p className="text-xs text-slate-600">
            Fluted smoked walnut wardrobe + floating headboard fabrication by Precision Build Ltd.
          </p>
          <div className="text-[10px] font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded w-fit border border-amber-200">
            Dispatch Status: In Workshop Assembly (7 Days)
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-[#003D40] font-bold text-xs">
            <ClipboardCheck className="w-4 h-4" />
            <span>PACKAGE 03: MEP & LIGHTING</span>
          </div>
          <p className="text-xs text-slate-600">
            Magnetic track raceway installation + 3000K warm LED drivers & Klite brass pendants.
          </p>
          <div className="text-[10px] font-semibold text-[#003D40] bg-[#003D40]/10 px-2.5 py-1 rounded w-fit border border-[#003D40]/20">
            Dispatch Status: Electrical Wiring Complete
          </div>
        </div>

      </div>

    </div>
  );
};
