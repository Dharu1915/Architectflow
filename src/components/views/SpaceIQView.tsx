import React, { useState } from 'react';
import { ProjectData, RoomSpace } from '../../types';
import { 
  Layout, 
  Sparkles, 
  Upload, 
  Maximize2, 
  DoorClosed, 
  AppWindow, 
  Zap, 
  Archive, 
  ArrowRight,
  CheckCircle2,
  Box,
  Layers
} from 'lucide-react';

interface SpaceIQViewProps {
  project: ProjectData;
  onSelectSpace: (spaceId: string) => void;
  onProceedToConcept: () => void;
}

export const SpaceIQView: React.FC<SpaceIQViewProps> = ({
  project,
  onSelectSpace,
  onProceedToConcept,
}) => {
  const [selectedSpace, setSelectedSpace] = useState<RoomSpace>(
    project.spaces[0] || {
      id: 'master-bedroom',
      name: 'Master Bedroom',
      areaSqFt: 220,
      doors: 1,
      windows: 2,
      storagePotential: 'High',
      aiRecommendation: "6' wardrobe + dressing zone & floating side tables",
      furnitureZones: ['King Bed Zone', 'Wardrobe Corridor'],
      electricalPoints: 12,
      xPct: 10,
      yPct: 10,
      wPct: 40,
      hPct: 42,
    }
  );

  const [hoveredSpace, setHoveredSpace] = useState<RoomSpace | null>(null);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Stage Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Stage 02: Space IQ</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 font-sans mt-0.5">
            AI Floor Plan & Spatial Analysis
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            AI auto-detects rooms, circulation corridors, door/window counts, storage potentials, and electrical points from CAD or PDF files.
          </p>
        </div>

        <button
          onClick={onProceedToConcept}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
        >
          <span>Review AI Space Plan & Concepts →</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Grid: Left Interactive Floor Plan Canvas, Right Room Spatial Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Floor Plan Visual Overlay */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <Layout className="w-4 h-4 text-[#003D40]" />
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Interactive CAD Floor Plan Scan (1,850 sq.ft)
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/70 border border-slate-200 text-[#003D40] text-xs font-semibold flex items-center space-x-1.5 transition-all">
                <Upload className="w-3.5 h-3.5 text-[#003D40]" />
                <span>Upload PDF / CAD</span>
                <input type="file" className="hidden" accept=".pdf,.cad,.dwg,.png,.jpg" />
              </label>
            </div>
          </div>

          {/* Interactive Graphic Floorplan Representation */}
          <div className="relative w-full aspect-[16/10] bg-slate-100 border border-slate-200 rounded-xl overflow-hidden flex items-center justify-center p-4">
            
            {/* Grid Lines Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#CBD5E1_1px,transparent_1px),linear-gradient(to_bottom,#CBD5E1_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 pointer-events-none" />

            {/* Render Rooms Overlays */}
            {project.spaces.map((sp) => {
              const isSelected = selectedSpace.id === sp.id;
              const isHovered = hoveredSpace?.id === sp.id;

              return (
                <div
                  key={sp.id}
                  onClick={() => {
                    setSelectedSpace(sp);
                    onSelectSpace(sp.id);
                  }}
                  onMouseEnter={() => setHoveredSpace(sp)}
                  onMouseLeave={() => setHoveredSpace(null)}
                  style={{
                    left: `${sp.xPct}%`,
                    top: `${sp.yPct}%`,
                    width: `${sp.wPct}%`,
                    height: `${sp.hPct}%`,
                  }}
                  className={`absolute rounded-xl border-2 transition-all cursor-pointer p-3 flex flex-col justify-between backdrop-blur-xs ${
                    isSelected
                      ? 'bg-[#003D40]/15 border-[#003D40] ring-4 ring-[#003D40]/20 z-20 shadow-lg'
                      : isHovered
                      ? 'bg-[#003D40]/10 border-[#003D40]/60 z-10'
                      : 'bg-white/90 border-slate-300 hover:border-[#003D40]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 drop-shadow-xs">
                      {sp.name}
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-[#003D40] text-white">
                      {sp.areaSqFt} sq.ft
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-600 line-clamp-2 bg-slate-50 p-1.5 rounded border border-slate-200">
                    <span className="font-semibold text-[#003D40]">AI: </span>
                    {sp.aiRecommendation}
                  </div>

                  {/* Room status badge */}
                  <div className="flex items-center space-x-2 text-[9px] font-medium text-[#003D40]">
                    <span>⚡ {sp.electricalPoints} pts</span>
                    <span>🚪 {sp.doors} d / 🪟 {sp.windows} w</span>
                  </div>
                </div>
              );
            })}

            {/* Compass Rose Accent */}
            <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-lg border border-slate-200 text-[10px] font-bold text-[#003D40] flex items-center space-x-1 shadow-sm">
              <span>NORTH ⬆</span>
            </div>

          </div>

          <div className="text-xs text-slate-500 flex items-center justify-between pt-1">
            <span>Hover or click any room block on the layout to inspect detailed spatial metrics.</span>
            <span className="font-semibold text-[#003D40]">4 Rooms Detected</span>
          </div>

        </div>

        {/* Right Col: Selected Room Spatial Inspector */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <div className="text-[10px] text-[#003D40] font-bold uppercase tracking-wider">
                ROOM SPATIAL METRICS
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                {selectedSpace.name}
              </h3>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20">
              {selectedSpace.areaSqFt} sq.ft
            </span>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] flex items-center justify-center">
                <DoorClosed className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400">DOORS</div>
                <div className="text-sm font-bold text-slate-900">{selectedSpace.doors} Door</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] flex items-center justify-center">
                <AppWindow className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400">WINDOWS</div>
                <div className="text-sm font-bold text-slate-900">{selectedSpace.windows} Windows</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] flex items-center justify-center">
                <Archive className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400">STORAGE</div>
                <div className="text-sm font-bold text-[#003D40]">{selectedSpace.storagePotential} Potential</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-[#003D40]/10 text-[#003D40] flex items-center justify-center">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400">ELECTRICAL</div>
                <div className="text-sm font-bold text-slate-900">{selectedSpace.electricalPoints} Points</div>
              </div>
            </div>
          </div>

          {/* AI Furniture Zone Suggestions */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="text-[10px] font-bold text-[#003D40] uppercase tracking-wider flex items-center space-x-1.5">
              <Box className="w-3.5 h-3.5 text-[#003D40]" />
              <span>DETECTED FURNITURE ZONES</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedSpace.furnitureZones.map((z, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2.5 py-1 rounded-lg bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 font-medium"
                >
                  {z}
                </span>
              ))}
            </div>
          </div>

          {/* AI Recommendation Card */}
          <div className="p-4 rounded-xl bg-[#003D40]/5 border border-[#003D40]/20 space-y-1.5">
            <div className="text-[10px] font-bold text-[#003D40] uppercase tracking-wider flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-[#003D40]" />
              <span>AI Spatial Layout Recommendation</span>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed font-medium">
              "{selectedSpace.aiRecommendation}"
            </p>
          </div>

          <button
            onClick={onProceedToConcept}
            className="w-full py-3 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center space-x-2"
          >
            <span>Generate Design Concepts for {selectedSpace.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </div>

      </div>

    </div>
  );
};
