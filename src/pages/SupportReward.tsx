import { useEffect, useState, MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Star,
  Smartphone,
  MousePointerClick,
  Lock,
} from 'lucide-react';
import { AdSlot } from '../components/ads/AdSlot';
import { trackEvent } from '../lib/analytics';
import { useAdClickGate } from '../lib/adClickVerification';

export function SupportReward() {
  const { adClicked, clickCount, triggerAdClick } = useAdClickGate();
  const [status, setStatus] = useState<'verifying' | 'completed'>('verifying');
  const [timeLeft, setTimeLeft] = useState(8);
  const [deepLinkStatus, setDeepLinkStatus] = useState<string | null>(null);

  useEffect(() => {
    trackEvent('reward_page_view', { status, adClicked });
  }, [status, adClicked]);

  useEffect(() => {
    let timer: number;
    if (status === 'verifying' && adClicked && timeLeft > 0) {
      timer = window.setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [status, adClicked, timeLeft]);

  const handleClaimReward = () => {
    if (!adClicked) return;
    trackEvent('reward_claimed', { clickCount });
    triggerAdClick('claim_reward_final');
    setStatus('completed');
  };

  const handleReturnToApp = (e: MouseEvent) => {
    e.preventDefault();
    trackEvent('return_to_app_click');
    setDeepLinkStatus('Returning to SpatialFlow...');

    try {
      window.close();
    } catch (_) {}

    const fallbackUrl = window.location.href;
    const packageIntent = `intent:#Intent;package=com.codetrio.spatialflow;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;S.browser_fallback_url=${encodeURIComponent(fallbackUrl)};end`;

    try {
      window.location.href = packageIntent;
    } catch (err) {
      console.warn('Launch intent error:', err);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-10 min-h-[70vh] flex flex-col justify-center">
      
      <div className="mb-4">
        <Link
          to="/"
          data-no-ad="true"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#121212] hover:underline"
        >
          <ArrowLeft size={14} />
          <span>BACK</span>
        </Link>
      </div>

      {status === 'verifying' && (
        <div className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#C65D63]">
                FREE BADGE · CLICK AD TO UNLOCK
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-black text-[#121212] uppercase leading-none">
                SUPPORTER BADGE
              </h1>
            </div>
            <div className="w-10 h-10 bg-[#121212] text-[#D4FF00] flex items-center justify-center shrink-0">
              <Award size={20} />
            </div>
          </div>

          <div className="p-3 bg-[#EAE7DF] border border-[#121212] mb-5 flex justify-center">
            <AdSlot variant="rectangle" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => triggerAdClick('reward_page_click_button')}
              className="inline-flex items-center justify-center gap-1.5 py-3 px-4 bg-[#D4FF00] hover:bg-[#c5ed00] text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <MousePointerClick size={14} />
              <span>1. CLICK SPONSOR AD ↗</span>
            </button>

            {!adClicked ? (
              <div className="inline-flex items-center justify-center gap-1.5 py-3 px-4 bg-[#EAE7DF] border-2 border-[#121212] text-[#5A5852] font-mono text-xs font-bold uppercase tracking-wider">
                <Lock size={13} />
                <span>CLICK AD FIRST</span>
              </div>
            ) : timeLeft > 0 ? (
              <div className="inline-flex items-center justify-center gap-1.5 py-3 px-4 bg-[#121212] text-[#D4FF00] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider">
                <span>UNLOCKING ({timeLeft}S)...</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleClaimReward}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-4 bg-[#121212] hover:bg-[#292929] text-[#D4FF00] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <CheckCircle2 size={14} />
                <span>2. CLAIM BADGE →</span>
              </button>
            )}
          </div>
        </div>
      )}

      {status === 'completed' && (
        <div className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-[#D4FF00] border border-[#121212] text-[#121212] flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#C65D63]">
                BADGE UNLOCKED
              </div>
              <h1 className="font-display text-3xl font-black text-[#121212] uppercase leading-none">
                SPATIALFLOW SUPPORTER
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              data-no-ad="true"
              onClick={handleReturnToApp}
              className="inline-flex items-center justify-center gap-1.5 py-3 px-4 bg-[#D4FF00] hover:bg-[#c5ed00] text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <Smartphone size={15} />
              <span>RETURN TO APP</span>
            </button>

            <a
              data-no-ad="true"
              href="https://github.com/MythicalShub/SpatialFlow"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-3 px-4 bg-[#121212] hover:bg-[#292929] text-[#D4FF00] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider"
            >
              <Star size={14} className="fill-[#D4FF00]" />
              <span>STAR ON GITHUB ↗</span>
            </a>
          </div>

          {deepLinkStatus && (
            <div className="mt-3 p-2.5 bg-[#EAE7DF] border border-[#121212] font-mono text-xs text-[#121212]">
              {deepLinkStatus}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
