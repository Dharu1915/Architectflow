import React, { useState } from 'react';
import { ProjectData } from '../types';
import { 
  Building2, 
  Sparkles, 
  Plus, 
  ChevronDown, 
  Bell, 
  Compass, 
  Briefcase, 
  CheckCircle2, 
  TrendingDown, 
  AlertTriangle,
  User
} from 'lucide-react';

interface HeaderProps {
  projects: ProjectData[];
  activeProject: ProjectData;
  onSelectProject: (projectId: string) => void;
  onOpenNewProjectModal: () => void;
  mode: 'workstation' | 'landing';
  onToggleMode: (mode: 'workstation' | 'landing') => void;
}

export const Header: React.FC<HeaderProps> = ({
  projects,
  activeProject,
  onSelectProject,
  onOpenNewProjectModal,
  mode,
  onToggleMode,
}) => {
  const [showProjectDropdown, setShowProjectDropdown] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white text-slate-900 border-b border-slate-200 shadow-sm">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Left Section: Logo & Workstation/Landing Mode Switcher */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => onToggleMode('landing')}>
            <div className="w-9 h-9 rounded-xl bg-[#003D40] flex items-center justify-center text-white shadow-md border border-[#003D40]">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-bold tracking-tight text-lg text-slate-900 font-sans">
                  ArQonZ
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20">
                  Design IQ OS
                </span>
              </div>
            </div>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="hidden md:flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              onClick={() => onToggleMode('workstation')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                mode === 'workstation'
                  ? 'bg-[#003D40] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Architect Workstation</span>
            </button>
            <button
              onClick={() => onToggleMode('landing')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                mode === 'landing'
                  ? 'bg-[#003D40] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Product Tour</span>
            </button>
          </div>
        </div>

        {/* Center / Right Section when in Workstation mode */}
        {mode === 'workstation' && (
          <div className="flex items-center space-x-4">
            
            {/* Active Project Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProjectDropdown(!showProjectDropdown)}
                className="flex items-center space-x-3 px-3.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200 hover:border-[#003D40]/50 text-left transition-all"
              >
                <div className="w-2 h-2 rounded-full bg-[#003D40] animate-pulse" />
                <div>
                  <div className="text-xs font-semibold text-slate-900 flex items-center space-x-1.5">
                    <span>{activeProject.name}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 font-medium">
                      {activeProject.areaSqFt} sq.ft
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 truncate max-w-[150px]">
                    {activeProject.subtitle}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {/* Project Dropdown Menu */}
              {showProjectDropdown && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-2xl py-2 z-50">
                  <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Select Project
                  </div>
                  {projects.map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => {
                        onSelectProject(proj.id);
                        setShowProjectDropdown(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 flex items-center justify-between hover:bg-slate-50 transition-colors ${
                        proj.id === activeProject.id ? 'bg-[#003D40]/5 border-l-2 border-[#003D40]' : ''
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold text-slate-900">{proj.name}</div>
                        <div className="text-[11px] text-slate-500">{proj.location} • {proj.progressPct}%</div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#003D40]/10 text-[#003D40] font-medium">
                        ₹{(proj.budget / 100000).toFixed(1)}L
                      </span>
                    </button>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-1 px-2">
                    <button
                      onClick={() => {
                        setShowProjectDropdown(false);
                        onOpenNewProjectModal();
                      }}
                      className="w-full flex items-center justify-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#003D40] hover:bg-[#002B2D] text-white transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>+ Create New Project</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Design DNA Active Badge */}
            {activeProject.designDna?.active && (
              <div className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 text-xs font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#003D40]" />
                <span>Design DNA Active</span>
              </div>
            )}

            {/* AQIQ AI Insights Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotificationMenu(!showNotificationMenu)}
                className="relative p-2 rounded-lg bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 transition-all"
                title="AI Project Insights (AQIQ)"
              >
                <Bell className="w-4 h-4 text-[#003D40]" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#003D40] text-[10px] font-bold text-white flex items-center justify-center border border-white">
                  {activeProject.insights?.length || 3}
                </span>
              </button>

              {/* Notification Menu */}
              {showNotificationMenu && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-2xl p-3 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
                    <div className="flex items-center space-x-1.5">
                      <Sparkles className="w-4 h-4 text-[#003D40]" />
                      <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                        AQIQ AI Insights
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400">Real-time</span>
                  </div>
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {activeProject.insights?.map((ins) => (
                      <div
                        key={ins.id}
                        className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#003D40]/40 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-900 flex items-center space-x-1">
                            {ins.type === 'warning' && <AlertTriangle className="w-3 h-3 text-amber-500 mr-1 inline" />}
                            {ins.type === 'savings' && <TrendingDown className="w-3 h-3 text-[#003D40] mr-1 inline" />}
                            <span>{ins.title}</span>
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                          {ins.description}
                        </p>
                        {ins.impactValue && (
                          <div className="mt-1.5 text-[10px] font-semibold text-[#003D40] bg-[#003D40]/10 px-2 py-0.5 rounded w-fit border border-[#003D40]/20">
                            {ins.impactValue}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Primary CTA: + New Project */}
            <button
              onClick={onOpenNewProjectModal}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>+ New Project</span>
            </button>

            {/* User Profile */}
            <div className="hidden sm:flex items-center space-x-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-[#003D40] text-white flex items-center justify-center font-bold text-xs">
                D
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-bold text-slate-900">Dharani</div>
                <div className="text-[10px] text-slate-500">Principal Architect</div>
              </div>
            </div>

          </div>
        )}

        {/* Right Section when in Landing page mode */}
        {mode === 'landing' && (
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onToggleMode('workstation')}
              className="px-4 py-2 rounded-lg bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs transition-all shadow-md"
            >
              Launch Architect Workstation
            </button>
          </div>
        )}

      </div>
    </header>
  );
};
