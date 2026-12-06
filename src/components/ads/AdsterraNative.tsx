import { useEffect, useRef } from 'react';
import { recordVerifiedAdClick, triggerAndVerifySponsorAd } from '../../lib/adClickVerification';

interface AdsterraNativeProps {
  className?: string;
}

export function AdsterraNative({ className = '' }: AdsterraNativeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const existingScript = containerRef.current.querySelector('script[src*="19ca1d833804d3fe9b15468aa153248d"]');
    if (existingScript) return;

    const script = document.createElement('script');
    script.src = 'https://pl31417542.profitableratecpmnetwork.com/19ca1d833804d3fe9b15468aa153248d/invoke.js';
    script.async = true;
    script.setAttribute('data-cfasync', 'false');

    containerRef.current.appendChild(script);

    return () => {
      try {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      } catch (_) {}
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onClick={() => recordVerifiedAdClick('native_ad_container')}
      className={`w-full max-w-3xl mx-auto my-3 ${className}`}
    >
      <div className="flex items-center justify-between px-0.5 mb-1 text-[9px] font-mono uppercase tracking-wider text-[#5A5852]">
        <span>SPONSORED</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerAndVerifySponsorAd('native_header_cta');
          }}
          className="text-[#121212] font-bold hover:underline cursor-pointer"
        >
          OPEN ↗
        </button>
      </div>

      <div className="min-h-[100px] w-full bg-[#EAE7DF] border border-[#121212] p-2.5 flex items-center justify-center overflow-hidden">
        <div id="container-19ca1d833804d3fe9b15468aa153248d" className="w-full flex justify-center items-center" />
      </div>
    </div>
  );
}
