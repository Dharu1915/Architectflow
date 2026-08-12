import React, { useState } from 'react';
import { ProjectData, BOQItem } from '../../types';
import { 
  Calculator, 
  Sparkles, 
  Download, 
  Edit3, 
  Eye, 
  Trash2, 
  Plus, 
  TrendingDown, 
  ArrowRight,
  ExternalLink,
  Check
} from 'lucide-react';

interface BOQIQViewProps {
  project: ProjectData;
  onUpdateBOQItem: (updatedItem: BOQItem) => void;
  onNavigateStage: (stage: any) => void;
}

export const BOQIQView: React.FC<BOQIQViewProps> = ({
  project,
  onUpdateBOQItem,
  onNavigateStage,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQty, setEditQty] = useState<number>(1);

  const totalBOQAmount = project.boqItems.reduce((acc, curr) => acc + curr.amount, 0);

  // Group by Room
  const groupedRooms: Record<string, BOQItem[]> = {};
  project.boqItems.forEach((item) => {
    if (!groupedRooms[item.roomName]) {
      groupedRooms[item.roomName] = [];
    }
    groupedRooms[item.roomName].push(item);
  });

  const handleSaveQty = (item: BOQItem) => {
    const newAmount = editQty * item.unitRate;
    onUpdateBOQItem({
      ...item,
      quantity: editQty,
      amount: newAmount,
    });
    setEditingId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Stage Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            <span>Stage 09: BOQ IQ</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 font-sans mt-0.5">
            Auto-Generated Bill of Quantities (BOQ)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Every line item is directly traceable to Design Canvas → Specification → Unit Rate → Cost.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="text-[10px] text-[#003D40] font-bold uppercase">TOTAL BOQ ESTIMATE</div>
            <div className="text-xl font-black text-[#003D40]">
              ₹{totalBOQAmount.toLocaleString('en-IN')}
            </div>
          </div>

          <button
            onClick={() => onNavigateStage('ve')}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
          >
            <span>Run Value Engineering →</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* BOQ Tables Grouped by Room */}
      <div className="space-y-6">
        {Object.entries(groupedRooms).map(([roomName, items]) => {
          const roomSubtotal = items.reduce((a, b) => a + b.amount, 0);

          return (
            <div
              key={roomName}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            >
              {/* Room Header */}
              <div className="bg-slate-50 px-6 py-3.5 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#003D40]" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    {roomName}
                  </h2>
                </div>
                <span className="text-xs font-bold text-[#003D40] bg-[#003D40]/10 px-3 py-1 rounded-lg border border-[#003D40]/20">
                  Room Subtotal: ₹{roomSubtotal.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-[#003D40] uppercase text-[10px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="p-3.5 pl-6">ITEM / SPECIFICATION</th>
                      <th className="p-3.5">CATEGORY</th>
                      <th className="p-3.5">QTY</th>
                      <th className="p-3.5">UNIT</th>
                      <th className="p-3.5">UNIT RATE (₹)</th>
                      <th className="p-3.5">AMOUNT (₹)</th>
                      <th className="p-3.5">SUPPLIER</th>
                      <th className="p-3.5 pr-6 text-right">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {items.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        
                        <td className="p-3.5 pl-6">
                          <div className="font-bold text-slate-900">{item.item}</div>
                          <div className="text-[11px] text-slate-500">{item.specification}</div>
                        </td>

                        <td className="p-3.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                            {item.category}
                          </span>
                        </td>

                        <td className="p-3.5">
                          {editingId === item.id ? (
                            <div className="flex items-center space-x-1">
                              <input
                                type="number"
                                value={editQty}
                                onChange={(e) => setEditQty(Number(e.target.value))}
                                className="w-16 px-2 py-1 rounded bg-white border border-[#003D40] text-xs text-slate-900"
                              />
                              <button
                                onClick={() => handleSaveQty(item)}
                                className="p-1 rounded bg-[#003D40] text-white font-bold"
                              >
                                ✓
                              </button>
                            </div>
                          ) : (
                            <span className="font-bold text-slate-900">{item.quantity}</span>
                          )}
                        </td>

                        <td className="p-3.5 text-slate-600">{item.unit}</td>

                        <td className="p-3.5 font-medium">₹{item.unitRate.toLocaleString('en-IN')}</td>

                        <td className="p-3.5 font-bold text-[#003D40]">
                          ₹{item.amount.toLocaleString('en-IN')}
                        </td>

                        <td className="p-3.5 text-slate-600">{item.supplier}</td>

                        <td className="p-3.5 pr-6 text-right space-x-2">
                          <button
                            onClick={() => {
                              setEditingId(item.id);
                              setEditQty(item.quantity);
                            }}
                            className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] font-semibold border border-slate-200"
                          >
                            Edit Qty
                          </button>
                          <button
                            onClick={() => onNavigateStage('design')}
                            className="px-2.5 py-1 rounded bg-slate-100 hover:bg-[#003D40] hover:text-white text-slate-800 text-[10px] font-semibold border border-slate-200 transition-colors"
                          >
                            Trace to Render
                          </button>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
