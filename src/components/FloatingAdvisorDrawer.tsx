import { MessageSquare, X } from 'lucide-react';
import HeroConversationCard, { CheckInState } from './HeroConversationCard';

interface Props {
  open: boolean;
  setOpen: (v: boolean) => void;
  state: CheckInState;
  onChange: (patch: Partial<CheckInState>) => void;
  onBudgetPreset: (val: number) => void;
  onTerrainFilter: (val: 'all' | 'flat' | 'hills') => void;
  onPathSwitch: (val: 'buy-first' | 'sell-first') => void;
  onHorizonSwitch: (val: 'spring-2027' | 'fall-2027' | 'horizon-2028') => void;
  submitted: boolean;
  onSubmitted: (v: boolean) => void;
}

export default function FloatingAdvisorDrawer({
  open,
  setOpen,
  state,
  onChange,
  onBudgetPreset,
  onTerrainFilter,
  onPathSwitch,
  onHorizonSwitch,
  submitted,
  onSubmitted,
}: Props) {
  const answeredCount = [state.budgetBand, state.terrain, state.timeline, state.topQuestion.trim()].filter(
    Boolean
  ).length;

  return (
    <>
      {/* Always-visible Floating Advisor Pill */}
      {!open && (
        <div className="fixed bottom-5 right-5 z-[90] flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group flex items-center gap-3 pl-2.5 pr-4 py-2.5 rounded-full bg-[#1A2729] text-white border-2 border-[#D4B272] shadow-[0_10px_30px_rgba(16,24,26,0.45)] hover:bg-[#223437] transition cursor-pointer"
          >
            <span className="relative w-9 h-9 rounded-full bg-[#24373A] border border-[#D4B272] flex items-center justify-center font-serif-editorial text-sm font-bold text-[#D4B272]">
              SC
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#58B09C] border-2 border-[#1A2729]" />
            </span>
            <div className="text-left leading-tight">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                {submitted ? 'Sent to Sean ✓' : 'Reply to Sean’s Questions'}
                <MessageSquare className="w-3.5 h-3.5 text-[#D4B272]" />
              </div>
              <div className="text-[10.5px] text-[#D4B272]">
                {submitted
                  ? 'Tap to ask another question'
                  : `${answeredCount}/4 answered · Takes 30s`}
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Floating Slide-Up Interactive Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-[95] bg-[#10181A]/60 backdrop-blur-xs flex items-end sm:items-center justify-end p-3 sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg relative animate-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#142022] border border-b-0 border-[#B89352]/50 rounded-t-xl px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D4B272]">
                <MessageSquare className="w-3.5 h-3.5" /> Direct Line to Sean Chen · 728 Newport Cir
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[#A5B4B6] hover:text-white p-1 cursor-pointer"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="[&>div]:rounded-t-none [&>div]:border-t-0">
              <HeroConversationCard
                state={state}
                onChange={onChange}
                onBudgetPreset={onBudgetPreset}
                onTerrainFilter={onTerrainFilter}
                onPathSwitch={onPathSwitch}
                onHorizonSwitch={onHorizonSwitch}
                submitted={submitted}
                onSubmitted={onSubmitted}
                compact
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
