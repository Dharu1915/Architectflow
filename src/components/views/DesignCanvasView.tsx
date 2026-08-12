import React, { useState } from 'react';
import { ProjectData, HotspotItem, DesignVersion } from '../../types';
import { 
  Sparkles, 
  Send, 
  RotateCcw, 
  Save, 
  Layers, 
  CheckCircle2, 
  ShoppingBag, 
  Tag, 
  Clock, 
  Truck, 
  ChevronRight, 
  Eye, 
  Maximize2,
  Sliders,
  DollarSign,
  Building2,
  Check
} from 'lucide-react';

interface DesignCanvasViewProps {
  project: ProjectData;
  onUpdateHotspot: (roomId: string, updatedHotspot: HotspotItem) => void;
  onAddHotspotToBOQ: (hotspot: HotspotItem) => void;
  onNavigateStage: (stage: any) => void;
}

export const DesignCanvasView: React.FC<DesignCanvasViewProps> = ({
  project,
  onUpdateHotspot,
  onAddHotspotToBOQ,
  onNavigateStage,
}) => {
  const [activeRoomId, setActiveRoomId] = useState(project.activeRoom || 'master-bedroom');
  const hotspots = project.hotspotsByRoom[activeRoomId] || [];

  const [selectedHotspot, setSelectedHotspot] = useState<HotspotItem | null>(
    hotspots[0] || null
  );

  const [aiCommand, setAiCommand] = useState('');
  const [commandLoading, setCommandLoading] = useState(false);
  const [commandLog, setCommandLog] = useState<string | null>(null);

  const [compareMode, setCompareMode] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);

  const roomNamesMap: Record<string, string> = {
    'master-bedroom': 'Master Bedroom',
    'living-room': 'Living Room',
    'kitchen': 'Kitchen & Utility',
    'home-office': 'Home Office / Study',
  };

  const currentRenderUrl =
    project.roomsRenderMap[activeRoomId] ||
    'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80';

  const previousRenderUrl =
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80';

  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiCommand.trim() || commandLoading) return;

    setCommandLoading(true);
    const cmdText = aiCommand;
    setAiCommand('');

    try {
      const res = await fetch('/api/gemini/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: cmdText, currentDNA: project.designDna }),
      });
      const json = await res.json();

      if (json.success && json.data) {
        setCommandLog(json.data.statusSummary);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCommandLoading(false);
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      
      {/* Top Canvas Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="text-xs font-bold text-slate-900 flex items-center space-x-2">
            <span className="text-[#003D40] font-extrabold">{project.name}</span>
            <span className="text-slate-400">/</span>
            <span className="text-slate-700">{roomNamesMap[activeRoomId] || 'Master Bedroom'}</span>
          </div>

          <span className="hidden md:inline-block text-[10px] px-2 py-0.5 rounded bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 font-bold">
            Concept: Japandi Luxury
          </span>

          <span className="hidden lg:inline-flex items-center space-x-1 text-[10px] px-2 py-0.5 rounded bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 font-bold">
            <CheckCircle2 className="w-3 h-3 text-[#003D40]" />
            <span>Design DNA ✓</span>
          </span>
        </div>

        {/* Version Switcher / Compare Toggle */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCompareMode(!compareMode)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 border ${
              compareMode
                ? 'bg-[#003D40] text-white border-[#003D40] shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70 border-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{compareMode ? 'Exit Compare' : 'Compare Versions'}</span>
          </button>

          <span className="text-xs text-[#003D40] font-bold px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200">
            v3 (Final)
          </span>
        </div>
      </div>

      {/* Main 3-Column Layout: Left Rooms, Center Canvas, Right Hotspot/Property Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* LEFT COLUMN: Rooms Navigation (2 cols) */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-3 space-y-2 shadow-sm">
          <div className="text-[10px] font-bold text-[#003D40] uppercase tracking-wider px-2 py-1">
            PROJECT ROOMS
          </div>

          <div className="space-y-1">
            {[
              { id: 'master-bedroom', name: 'Master Bedroom', count: 4 },
              { id: 'living-room', name: 'Living Room', count: 2 },
              { id: 'kitchen', name: 'Kitchen & Utility', count: 0 },
              { id: 'home-office', name: 'Home Office', count: 0 },
            ].map((rm) => {
              const isActive = activeRoomId === rm.id;
              return (
                <button
                  key={rm.id}
                  onClick={() => {
                    setActiveRoomId(rm.id);
                    const newHs = project.hotspotsByRoom[rm.id] || [];
                    setSelectedHotspot(newHs[0] || null);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-between ${
                    isActive
                      ? 'bg-[#003D40] text-white shadow-sm'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="truncate">{rm.name}</span>
                  {rm.count > 0 && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                        isActive ? 'bg-white/20 text-white' : 'bg-[#003D40]/10 text-[#003D40]'
                      }`}
                    >
                      {rm.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 px-1 space-y-2">
            <div className="text-[10px] font-bold text-[#003D40] uppercase">
              ROOM SPEC SUMMARY
            </div>
            <div className="text-[11px] text-slate-600 space-y-1">
              <div>Total Sq.Ft: <span className="text-slate-900 font-bold">220 sq.ft</span></div>
              <div>Cove LED: <span className="text-slate-900 font-bold">3000K Warm</span></div>
              <div>Hotspots: <span className="text-[#003D40] font-bold">{hotspots.length} detected</span></div>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: Interactive Design Canvas with Hotspots (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          
          <div className="relative w-full aspect-[16/10] bg-slate-900 border border-slate-200 rounded-2xl overflow-hidden shadow-sm group">
            
            {!compareMode ? (
              // Standard View with Interactive Hotspots
              <div className="relative w-full h-full">
                <img
                  src={currentRenderUrl}
                  alt={activeRoomId}
                  className="w-full h-full object-cover transition-all duration-300"
                />

                {/* Hotspots Overlays */}
                {hotspots.map((hs) => {
                  const isSelected = selectedHotspot?.id === hs.id;
                  return (
                    <div
                      key={hs.id}
                      onClick={() => setSelectedHotspot(hs)}
                      style={{ left: `${hs.xPct}%`, top: `${hs.yPct}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 transition-all ${
                        isSelected ? 'scale-125' : 'hover:scale-110'
                      }`}
                    >
                      {/* Pulse Ring */}
                      <span className="absolute -inset-2 rounded-full bg-[#003D40]/30 animate-ping" />

                      {/* Main Hotspot Dot */}
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-[10px] shadow-2xl border-2 transition-all ${
                          isSelected
                            ? 'bg-[#003D40] text-white border-white ring-4 ring-[#003D40]/30'
                            : 'bg-white/90 text-[#003D40] border-[#003D40] hover:bg-[#003D40] hover:text-white'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>

                      {/* Floating Tooltip Label */}
                      <div
                        className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 whitespace-nowrap px-2.5 py-1 rounded-md text-[10px] font-bold shadow-xl border backdrop-blur-md transition-all ${
                          isSelected
                            ? 'bg-[#003D40] text-white border-[#003D40] opacity-100 scale-100'
                            : 'bg-white/95 text-slate-800 border-slate-200 opacity-0 group-hover:opacity-100 scale-95'
                        }`}
                      >
                        {hs.label} • ₹{hs.price.toLocaleString('en-IN')}
                      </div>
                    </div>
                  );
                })}

                {/* Signature Interaction Badge Overlay */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 text-[11px] font-bold text-[#003D40] flex items-center space-x-1.5 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#003D40]" />
                  <span>Design → Data: Click any hotspot to inspect specification & BOQ status</span>
                </div>

              </div>
            ) : (
              // Before / After Compare Slider Mode
              <div className="relative w-full h-full select-none overflow-hidden">
                {/* Background "Before" image */}
                <img
                  src={previousRenderUrl}
                  alt="Version 1 Before"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Foreground "After" image clipped */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPos}%` }}
                >
                  <img
                    src={currentRenderUrl}
                    alt="Version 3 Current"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ width: '100%', maxWidth: 'none' }}
                  />
                </div>

                {/* Slider Handle Divider */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-[#003D40] cursor-ew-resize z-30"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#003D40] text-white flex items-center justify-center font-bold text-xs shadow-xl border-2 border-white">
                    ↔
                  </div>
                </div>

                {/* Slider Range Input */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
                />

                <div className="absolute top-3 left-3 bg-white/90 px-2.5 py-1 rounded text-[10px] font-bold text-slate-900 border border-slate-200 shadow-xs">
                  v3 (Current Design)
                </div>
                <div className="absolute top-3 right-3 bg-white/90 px-2.5 py-1 rounded text-[10px] font-bold text-[#003D40] border border-slate-200 shadow-xs">
                  v1 (Initial Concept)
                </div>
              </div>
            )}

          </div>

          {/* Floating AI Command Bar */}
          <div className="bg-white border border-slate-200 p-3 rounded-2xl shadow-sm space-y-2">
            
            {commandLog && (
              <div className="p-2.5 rounded-xl bg-[#003D40]/10 border border-[#003D40]/20 text-xs text-[#003D40] flex items-center justify-between font-medium">
                <span>{commandLog}</span>
                <button onClick={() => setCommandLog(null)} className="text-[10px] text-[#003D40] underline font-bold">Dismiss</button>
              </div>
            )}

            <form onSubmit={handleCommandSubmit} className="relative flex items-center space-x-2">
              <div className="relative flex-1">
                <Sparkles className="w-4 h-4 text-[#003D40] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={aiCommand}
                  onChange={(e) => setAiCommand(e.target.value)}
                  placeholder="e.g. Change wardrobe to smoked walnut and add recessed 3000K LEDs..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#003D40]"
                />
              </div>

              <button
                type="submit"
                disabled={commandLoading}
                className="px-4 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all whitespace-nowrap flex items-center space-x-1"
              >
                <span>{commandLoading ? 'Applying...' : 'Apply Command'}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 px-1">
              <span>Quick: "Replace tile with travertine" · "Increase storage volume"</span>
              <div className="flex items-center space-x-3 text-[#003D40] font-semibold">
                <button className="hover:underline flex items-center space-x-1">
                  <RotateCcw className="w-3 h-3" />
                  <span>Undo</span>
                </button>
                <button className="hover:underline flex items-center space-x-1">
                  <Save className="w-3 h-3" />
                  <span>Save Version</span>
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: Selected Hotspot / Product Properties Inspector (3 cols) */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <div className="text-[10px] text-[#003D40] font-bold uppercase tracking-wider">
                HOTSPOT SPECIFICATION
              </div>
              <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                {selectedHotspot?.label || 'Select any hotspot'}
              </h3>
            </div>
            {selectedHotspot && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20">
                {selectedHotspot.category}
              </span>
            )}
          </div>

          {selectedHotspot ? (
            <div className="space-y-4">
              
              {/* Product Thumbnail */}
              {selectedHotspot.imageUrl && (
                <div className="w-full h-32 rounded-xl overflow-hidden border border-slate-200">
                  <img
                    src={selectedHotspot.imageUrl}
                    alt={selectedHotspot.productName}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Product Title & Brand */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {selectedHotspot.productName}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Brand: <span className="font-semibold text-slate-800">{selectedHotspot.brand}</span>
                </p>
              </div>

              {/* Price & Unit */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">UNIT PRICE</div>
                  <div className="text-lg font-black text-[#003D40]">
                    ₹{selectedHotspot.price.toLocaleString('en-IN')}{' '}
                    <span className="text-xs text-slate-500 font-normal">/ {selectedHotspot.unit}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-400 uppercase">STOCK</div>
                  <div className="text-xs font-bold text-slate-800">{selectedHotspot.stockStatus}</div>
                </div>
              </div>

              {/* Spec & Supplier Details */}
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[#003D40] font-semibold block text-[10px]">SPECIFICATION</span>
                  <span className="text-slate-700">{selectedHotspot.spec}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="text-[#003D40] font-semibold block text-[10px]">SUPPLIER</span>
                    <span className="text-slate-900 font-medium truncate block">{selectedHotspot.supplier}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="text-[#003D40] font-semibold block text-[10px]">LEAD TIME</span>
                    <span className="text-slate-900 font-medium">{selectedHotspot.leadTimeDays} Days</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => {
                    onAddHotspotToBOQ(selectedHotspot);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{selectedHotspot.boqStatus === 'Added to BOQ' ? 'In BOQ ✓' : 'Add to BOQ & Spec'}</span>
                </button>

                <button
                  onClick={() => onNavigateStage('materials')}
                  className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 transition-all flex items-center justify-center space-x-1"
                >
                  <span>Compare Verified Suppliers</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-400">
              Click any glowing hotspot on the render canvas to view material specifications, price, supplier, and BOQ status.
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
