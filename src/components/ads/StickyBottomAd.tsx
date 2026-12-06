import { useState } from 'react';
import { X, ChevronUp, MousePointerClick } from 'lucide-react';
import { AdSlot } from './AdSlot';
import { trackEvent } from '../../lib/analytics';
import { triggerAndVerifySponsorAd } from '../../lib/adClickVerification';

export function StickyBottomAd() {
  const [minimized, setMinimized] = useState(false);

  return (
    <aside 
      aria-label="Sponsored Partner Banner"
      className="fixed bottom-0 inset-x-0 z-40 pointer-events-auto"
    >
      {minimized ? (
        <div className="flex justify-center pb-2">
          <button
            onClick={() => {
              setMinimized(false);
              trackEvent('sticky_ad_expanded');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#121212] text-[#D4FF00] border border-[#121212] text-[10px] font-mono font-bold uppercase tracking-wider cursor-pointer"
          >
            <MousePointerClick size={11} />
            <span>SPONSOR</span>
            <ChevronUp size={13} />
          </button>
        </div>
      ) : (
        <div className="w-full bg-[#F4F2ED]/95 backdrop-blur-md border-t border-[#121212] px-3 py-1.5 flex flex-col items-center">
          <div className="w-full max-w-3xl flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#121212] mb-0.5">
            <button
              type="button"
              onClick={() => {
                trackEvent('sticky_ad_smartlink_click');
                triggerAndVerifySponsorAd('sticky_bottom_bar');
              }}
              className="px-2 py-0.5 bg-[#D4FF00] border border-[#121212] text-[#121212] font-bold hover:bg-[#c5ed00] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <MousePointerClick size={11} />
              <span>CLICK SPONSOR AD ($0 SUPPORT) ↗</span>
            </button>

            <button
              onClick={() => {
                setMinimized(true);
                trackEvent('sticky_ad_minimized');
              }}
              aria-label="Hide Sponsor Banner"
              className="p-1 text-[#121212] hover:bg-[#EAE7DF] transition-colors cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          <div className="w-full flex justify-center overflow-hidden">
            <AdSlot variant="leaderboard" />
          </div>
        </div>
      )}
    </aside>
  );
}
