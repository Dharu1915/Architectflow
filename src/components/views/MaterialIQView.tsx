import React, { useState } from 'react';
import { ProjectData, MaterialItem } from '../../types';
import { MOCK_MATERIALS } from '../../data/mockData';
import { 
  Layers, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ShoppingBag, 
  ArrowRight,
  Filter,
  Check
} from 'lucide-react';

interface MaterialIQViewProps {
  project: ProjectData;
  onNavigateStage: (stage: any) => void;
}

export const MaterialIQView: React.FC<MaterialIQViewProps> = ({
  project,
  onNavigateStage,
}) => {
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem>(MOCK_MATERIALS[0]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Stage 07: Material IQ Specification</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 font-sans mt-0.5">
            Verified Architectural Material Catalog & Suppliers
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Direct connections to verified regional suppliers, stock availability, lead times, and real sample dispatch.
          </p>
        </div>

        <button
          onClick={() => onNavigateStage('boq')}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
        >
          <span>View Auto-Generated BOQ →</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Grid: Left Material List, Right Detail Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Materials Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MOCK_MATERIALS.map((mat) => {
            const isSelected = mat.id === selectedMaterial.id;
            return (
              <div
                key={mat.id}
                onClick={() => setSelectedMaterial(mat)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-3 ${
                  isSelected
                    ? 'bg-white border-[#003D40] ring-2 ring-[#003D40]/30 shadow-md'
                    : 'bg-white border-slate-200 hover:border-[#003D40]/40'
                }`}
              >
                <div className="h-40 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src={mat.imageUrl}
                    alt={mat.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <span className="text-[10px] font-bold text-[#003D40] uppercase tracking-wider">
                    {mat.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-0.5 leading-snug">
                    {mat.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Brand: <span className="font-semibold text-slate-800">{mat.brand}</span>
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-black text-[#003D40]">₹{mat.pricePerSqFt} / sq.ft</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 font-semibold">
                    {mat.availability}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Col: Contextual Material Detail Inspector */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          
          <div className="pb-3 border-b border-slate-100">
            <span className="text-[10px] text-[#003D40] font-bold uppercase tracking-wider">
              SELECTED MATERIAL SPECIFICATION
            </span>
            <h2 className="text-xl font-black text-slate-900 mt-0.5">
              {selectedMaterial.name}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Category: <span className="font-semibold text-slate-800">{selectedMaterial.category}</span>
            </p>
          </div>

          <div className="space-y-3 text-xs">
            
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <span className="text-[#003D40] font-semibold">UNIT RATE</span>
              <span className="text-base font-black text-[#003D40]">₹{selectedMaterial.pricePerSqFt} / sq.ft</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[#003D40] font-semibold">BRAND</span>
                <span className="text-slate-900 font-bold">{selectedMaterial.brand}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#003D40] font-semibold">FINISH</span>
                <span className="text-slate-900 font-bold">{selectedMaterial.finish}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#003D40] font-semibold">SLAB / TILE SIZE</span>
                <span className="text-slate-900 font-bold">{selectedMaterial.dimensions}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[#003D40] font-semibold">VERIFIED SUPPLIER</span>
                <span className="text-slate-900 font-bold">{selectedMaterial.supplier}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#003D40] font-semibold">DEPOT LOCATION</span>
                <span className="text-slate-700">{selectedMaterial.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#003D40] font-semibold">LEAD TIME</span>
                <span className="text-[#003D40] font-bold">7–10 Days</span>
              </div>
            </div>

          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <button
              onClick={() => onNavigateStage('boq')}
              className="w-full py-3 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs transition-all shadow-md flex items-center justify-center space-x-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Project BOQ & Specs</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
