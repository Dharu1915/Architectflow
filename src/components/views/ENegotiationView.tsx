import React, { useState } from 'react';
import { ProjectData, SupplierQuote } from '../../types';
import { 
  Scale, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Clock, 
  DollarSign,
  Award
} from 'lucide-react';

interface ENegotiationViewProps {
  project: ProjectData;
  onNavigateStage: (stage: any) => void;
}

export const ENegotiationView: React.FC<ENegotiationViewProps> = ({
  project,
  onNavigateStage,
}) => {
  const [selectedSupplierId, setSelectedSupplierId] = useState<string>('sup-b');
  const quotes = project.quotes;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <Scale className="w-4 h-4" />
            <span>Stage 13: E-Negotiation & Supplier Matrix</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 font-sans mt-0.5">
            Quotation Comparison & AI Value Scoring
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Multi-supplier bid analysis evaluating cost, lead times, warranties, payment terms, and delivery assurances.
          </p>
        </div>

        <button
          onClick={() => onNavigateStage('approval')}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs shadow-md transition-all flex-shrink-0"
        >
          <span>Submit for Client Approval →</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* AI Recommendation Highlight Box */}
      <div className="p-5 rounded-2xl bg-[#003D40]/10 border border-[#003D40]/20 shadow-sm space-y-2">
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-0.5 rounded bg-[#003D40] text-white font-black text-[10px] uppercase">
            BEST VALUE RECOMMENDATION
          </span>
          <h3 className="text-sm font-bold text-slate-900">
            Precision Build & Joinery Ltd (Supplier B)
          </h3>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed italic">
          "Supplier B costs ₹10,000 more than Supplier C, but delivers 11 days faster, provides a 7-year warranty (vs 2 years), includes free site installation, and requires only 20% advance payment post-inspection."
        </p>
      </div>

      {/* Quotation Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[#003D40] uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4 pl-6 w-48">PARAMETER</th>
                {quotes.map((q) => (
                  <th
                    key={q.supplierId}
                    className={`p-4 text-center ${
                      q.isBestValue ? 'bg-[#003D40]/5 text-[#003D40] border-x border-[#003D40]/20' : ''
                    }`}
                  >
                    <div className="flex items-center justify-center space-x-1">
                      <span>{q.supplierName}</span>
                      {q.isBestValue && (
                        <Award className="w-4 h-4 text-[#003D40]" />
                      )}
                    </div>
                    {q.isBestValue && (
                      <span className="text-[9px] font-bold text-[#003D40] uppercase mt-0.5 block">
                        ★ BEST VALUE
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-slate-800 font-medium">
              
              {/* Row: Total Price */}
              <tr className="hover:bg-slate-50">
                <td className="p-4 pl-6 text-[#003D40] font-bold">TOTAL BID PRICE</td>
                {quotes.map((q) => (
                  <td key={q.supplierId} className="p-4 text-center font-black text-sm text-slate-900">
                    ₹{q.totalQuoteAmount.toLocaleString('en-IN')}
                  </td>
                ))}
              </tr>

              {/* Row: Lead Time */}
              <tr className="hover:bg-slate-50">
                <td className="p-4 pl-6 text-[#003D40]">LEAD TIME</td>
                {quotes.map((q) => (
                  <td key={q.supplierId} className="p-4 text-center text-slate-700">
                    {q.leadTimeDays} Days
                  </td>
                ))}
              </tr>

              {/* Row: Warranty */}
              <tr className="hover:bg-slate-50">
                <td className="p-4 pl-6 text-[#003D40]">WARRANTY</td>
                {quotes.map((q) => (
                  <td key={q.supplierId} className="p-4 text-center font-bold text-[#003D40]">
                    {q.warrantyYears} Years
                  </td>
                ))}
              </tr>

              {/* Row: MOQ */}
              <tr className="hover:bg-slate-50">
                <td className="p-4 pl-6 text-[#003D40]">MOQ</td>
                {quotes.map((q) => (
                  <td key={q.supplierId} className="p-4 text-center text-slate-700">
                    {q.moq}
                  </td>
                ))}
              </tr>

              {/* Row: Delivery */}
              <tr className="hover:bg-slate-50">
                <td className="p-4 pl-6 text-[#003D40]">DELIVERY TERMS</td>
                {quotes.map((q) => (
                  <td key={q.supplierId} className="p-4 text-center text-slate-700">
                    {q.deliveryTerms}
                  </td>
                ))}
              </tr>

              {/* Row: Payment Terms */}
              <tr className="hover:bg-slate-50">
                <td className="p-4 pl-6 text-[#003D40]">PAYMENT TERMS</td>
                {quotes.map((q) => (
                  <td key={q.supplierId} className="p-4 text-center text-slate-700">
                    {q.paymentTerms}
                  </td>
                ))}
              </tr>

              {/* Row: Action Buttons */}
              <tr>
                <td className="p-4 pl-6 font-bold text-[#003D40]">SELECT BID</td>
                {quotes.map((q) => (
                  <td key={q.supplierId} className="p-4 text-center">
                    <button
                      onClick={() => setSelectedSupplierId(q.supplierId)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        selectedSupplierId === q.supplierId
                          ? 'bg-[#003D40] text-white shadow-md'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
                      }`}
                    >
                      {selectedSupplierId === q.supplierId ? 'Selected Bid ✓' : 'Select Bid'}
                    </button>
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
