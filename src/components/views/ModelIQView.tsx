import React, { useState } from 'react';
import { ProjectData, Model3DAsset } from '../../types';
import { MOCK_3D_ASSETS } from '../../data/mockData';
import { 
  Box, 
  Sparkles, 
  Upload, 
  Plus, 
  Download, 
  Check, 
  Layers,
  ArrowRight
} from 'lucide-react';

interface ModelIQViewProps {
  project: ProjectData;
  onNavigateStage: (stage: any) => void;
}

export const ModelIQView: React.FC<ModelIQViewProps> = ({
  project,
  onNavigateStage,
}) => {
  const [assets, setAssets] = useState<Model3DAsset[]>(MOCK_3D_ASSETS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isGenerating, setIsGenerating] = useState(false);

  const categories = ['All', 'Sofa', 'Bed', 'Lighting', 'Cabinet', 'Chair', 'Architectural'];

  const handleGenerateAsset = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newAsset: Model3DAsset = {
        id: `3d-${Date.now()}`,
        name: 'Custom Sculptural Accent Armchair',
        category: 'Chair',
        thumbnailUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=80',
        format: 'GLTF',
        fileSize: '11.4 MB',
        sourceImage: 'AI Generation',
        priceEst: 34000,
      };
      setAssets((prev) => [newAsset, ...prev]);
      setIsGenerating(false);
    }, 1500);
  };

  const filteredAssets = selectedCategory === 'All'
    ? assets
    : assets.filter((a) => a.category === selectedCategory);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Stage Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Box className="w-4 h-4" />
            <span>Stage 06: Model IQ (3D Assets)</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 font-sans mt-0.5">
            2D Image to 3D BIM/CAD Asset Converter
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Convert photos or sketches into optimized 3D GLTF/USDZ assets ready for placement in CAD and Design IQ canvas.
          </p>
        </div>

        <button
          onClick={handleGenerateAsset}
          disabled={isGenerating}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0 disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isGenerating ? 'Converting Image to 3D...' : '+ Generate 3D Asset'}</span>
        </button>
      </div>

      {/* Category Filters */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#003D40] text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 3D Asset Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredAssets.map((asset) => (
          <div
            key={asset.id}
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#003D40]/40 transition-all space-y-3 group shadow-sm"
          >
            <div className="relative w-full h-44 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={asset.thumbnailUrl}
                alt={asset.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute top-2 left-2 bg-black/70 px-2 py-0.5 rounded text-[10px] font-bold text-white border border-white/20">
                {asset.format} • {asset.fileSize}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#003D40] transition-colors">
                {asset.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Category: <span className="font-semibold text-slate-800">{asset.category}</span>
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-bold text-[#003D40]">₹{asset.priceEst.toLocaleString('en-IN')}</span>
              <button
                onClick={() => onNavigateStage('design')}
                className="px-3 py-1 rounded-lg bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-[11px] transition-all"
              >
                Add to Canvas
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
