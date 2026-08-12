import React, { useState } from 'react';
import { ProjectData } from '../../types';
import { 
  CheckCircle2, 
  MessageSquare, 
  Sparkles, 
  ArrowRight, 
  Check, 
  Send,
  Building2,
  DollarSign,
  Layers,
  Package
} from 'lucide-react';

interface ClientApprovalViewProps {
  project: ProjectData;
  onNavigateStage: (stage: any) => void;
}

export const ClientApprovalView: React.FC<ClientApprovalViewProps> = ({
  project,
  onNavigateStage,
}) => {
  const [approvals, setApprovals] = useState(project.clientApprovals);
  const [commentText, setCommentText] = useState('');
  const [activeRoomId, setActiveRoomId] = useState('master-bedroom');

  const handleApproveRoom = (roomId: string) => {
    setApprovals((prev) =>
      prev.map((a) => (a.roomId === roomId ? { ...a, approved: true } : a))
    );
  };

  const handleApproveAll = () => {
    setApprovals((prev) => prev.map((a) => ({ ...a, approved: true })));
  };

  const currentRoomObj = approvals.find((a) => a.roomId === activeRoomId) || approvals[0];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#003D40] text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>Stage 14: Client Approval Portal</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans mt-0.5">
            Client Review & Sign-off Interface
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Simplified client-facing portal designed for transparent room-by-room design, budget, and material approvals.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleApproveAll}
            className="px-4 py-2.5 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-extrabold text-xs shadow-md transition-all"
          >
            Approve All Rooms ✓
          </button>

          <button
            onClick={() => onNavigateStage('presentation')}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 transition-all"
          >
            <span>View Executive Deck →</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Overview Metric Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
          <div className="text-[10px] text-[#003D40] font-bold uppercase">PROJECT NAME</div>
          <div className="text-sm font-bold text-slate-900 mt-0.5">{project.name}</div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
          <div className="text-[10px] text-[#003D40] font-bold uppercase">REVISED ESTIMATE</div>
          <div className="text-sm font-bold text-[#003D40] mt-0.5">₹{(project.currentEstimate / 100000).toFixed(1)} Lakhs</div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
          <div className="text-[10px] text-[#003D40] font-bold uppercase">SPECIFIED MATERIALS</div>
          <div className="text-sm font-bold text-slate-900 mt-0.5">18 Selected</div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
          <div className="text-[10px] text-[#003D40] font-bold uppercase">CURATED PRODUCTS</div>
          <div className="text-sm font-bold text-slate-900 mt-0.5">42 Items Specified</div>
        </div>
      </div>

      {/* Room Approval Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Room Cards */}
        <div className="lg:col-span-2 space-y-4">
          {approvals.map((app) => (
            <div
              key={app.roomId}
              onClick={() => setActiveRoomId(app.roomId)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                activeRoomId === app.roomId
                  ? 'bg-white border-[#003D40] ring-2 ring-[#003D40]/30 shadow-md'
                  : 'bg-white border-slate-200 hover:border-[#003D40]/40'
              }`}
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                
                <div className="flex items-center space-x-4">
                  <img
                    src={app.renderUrl}
                    alt={app.roomName}
                    className="w-20 h-20 rounded-xl object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{app.roomName}</h3>
                    <div className="text-xs text-slate-500 mt-1">
                      Estimated Cost: <span className="font-bold text-[#003D40]">₹{app.estimatedCost.toLocaleString('en-IN')}</span>
                    </div>
                    {app.latestComment && (
                      <p className="text-[11px] text-slate-600 italic mt-1 line-clamp-1">
                        "{app.latestComment}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {app.approved ? (
                    <span className="px-3 py-1 rounded-lg bg-[#003D40]/10 text-[#003D40] border border-[#003D40]/20 text-xs font-bold flex items-center space-x-1">
                      <Check className="w-3.5 h-3.5 text-[#003D40]" />
                      <span>Approved ✓</span>
                    </span>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleApproveRoom(app.roomId);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs transition-all shadow-md"
                    >
                      Approve Room
                    </button>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Right Col: Client Feedback & Comment Panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <div className="text-[10px] text-[#003D40] font-bold uppercase">CLIENT FEEDBACK THREAD</div>
            <h3 className="text-sm font-bold text-slate-900 mt-0.5">{currentRoomObj?.roomName}</h3>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <div className="font-bold text-slate-900 text-[11px] mb-1">Dharani (Architect)</div>
              "Attached the updated smoked walnut wardrobe render and boucle king bed Upholstery."
            </div>

            {currentRoomObj?.latestComment && (
              <div className="p-3 rounded-xl bg-[#003D40]/5 border border-[#003D40]/20 text-xs text-slate-900">
                <div className="font-bold text-[#003D40] text-[11px] mb-1">Client (Reviewer)</div>
                "{currentRoomObj.latestComment}"
              </div>
            )}
          </div>

          <div className="pt-2">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows={3}
              placeholder="Leave client comment or revision request..."
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#003D40] resize-none"
            />
            <button
              onClick={() => {
                if (!commentText.trim()) return;
                setApprovals((prev) =>
                  prev.map((a) =>
                    a.roomId === activeRoomId ? { ...a, latestComment: commentText } : a
                  )
                );
                setCommentText('');
              }}
              className="mt-2 w-full py-2 rounded-xl bg-[#003D40] hover:bg-[#002B2D] text-white font-bold text-xs transition-all shadow-md"
            >
              Post Comment
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
