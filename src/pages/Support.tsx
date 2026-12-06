import { useState, useEffect, MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MousePointerClick,
  Lock,
  CheckCircle2,
  QrCode,
  ArrowUpRight,
  Copy,
  Check,
  Headphones,
} from 'lucide-react';
import { SPATIALFLOW_CONFIG } from '../data/projectDetails';
import { AdSlot } from '../components/ads/AdSlot';
import { AdsterraNative } from '../components/ads/AdsterraNative';
import { UpiQrModal } from '../components/ui/UpiQrModal';
import {
  PayPalLogo,
  UpiLogo,
  KofiLogo,
  GitHubLogo,
  TelegramLogo,
} from '../components/ui/PaymentBrandIcons';
import { trackEvent } from '../lib/analytics';
import { useGitHubRelease } from '../lib/useGitHubRelease';
import { useAdClickGate } from '../lib/adClickVerification';

export function Support() {
  const [upiModalOpen, setUpiModalOpen] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const navigate = useNavigate();
  const release = useGitHubRelease();
  const { adClicked, triggerAdClick } = useAdClickGate();
  const links = SPATIALFLOW_CONFIG.links;

  useEffect(() => {
    trackEvent('reward_page_view', { page: 'support_landing' });
  }, []);

  const handleCopyUpi = async (e: MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(links.upi.id);
      setCopiedUpi(true);
      trackEvent('upi_id_copied', { source: 'upi_big_card' });
      setTimeout(() => setCopiedUpi(false), 2500);
    } catch {
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2500);
    }
  };

  return (
    <div className="w-full flex flex-col bg-[#F4F2ED] text-[#121212]">
      
      {/* Top Sponsored Leaderboard */}
      <div className="w-full py-2 px-4 border-b border-[#DCD9D0] bg-[#EAE7DF]/60 flex justify-center">
        <AdSlot variant="leaderboard" />
      </div>

      <section className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-8 pb-12">
        
        {/* Top Row: Clean Editorial Header + Author ID Card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="shrink-0">
              <div className="font-display text-5xl sm:text-6xl font-black text-[#C65D63] leading-[0.85]">
                01
              </div>
              <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#C65D63] mt-1">
                SUPPORT
              </div>
            </div>

            <div>
              <h1 className="font-display text-4xl sm:text-6xl font-black text-[#121212] leading-[0.9] tracking-tight uppercase">
                SUPPORT SPATIALFLOW.
              </h1>
              <p className="font-mono text-xs text-[#5A5852] uppercase tracking-wider mt-1.5">
                SELECT A PAYMENT METHOD OR CLICK AN AD FOR FREE SUPPORT
              </p>
            </div>
          </div>

          {/* Compact Neo-Brutalist Author Card */}
          <div className="border-2 border-[#121212] bg-[#EAE7DF] brutal-shadow flex items-stretch shrink-0">
            <div className="w-14 bg-[#D4FF00] border-r-2 border-[#121212] flex items-center justify-center shrink-0">
              <div className="w-8 h-8 bg-[#121212] text-[#D4FF00] flex items-center justify-center">
                <Headphones size={16} />
              </div>
            </div>
            <div className="px-4 py-2.5 flex flex-col justify-center">
              <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#C65D63]">
                ID · SF-01 · {release.version}
              </div>
              <div className="font-display text-xl font-black text-[#121212] leading-tight">
                SHUBHAM KARANDE
              </div>
            </div>
          </div>
        </div>

        {/* BIG CARD 00: Mandatory Ad-Click Gate Card (Volt-Lime #D4FF00 Accent) */}
        <div className="mb-8 border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow overflow-hidden">
          <div className="bg-[#D4FF00] border-b-2 border-[#121212] px-5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MousePointerClick size={16} className="text-[#121212]" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#121212]">
                FREE SUPPORT ($0) · AD CLICK REQUIRED
              </span>
            </div>
            <span className="px-2 py-0.5 bg-[#121212] text-[#D4FF00] font-mono text-[10px] font-bold uppercase tracking-wider">
              {adClicked ? 'UNLOCKED (1/1)' : '0/1 CLICKED'}
            </span>
          </div>

          <div className="p-5 sm:p-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-black text-[#121212] uppercase leading-none">
                CLICK SPONSOR AD TO UNLOCK SUPPORTER BADGE
              </div>
              <div className="font-mono text-xs text-[#5A5852] mt-1">
                Viewing alone pays $0. Click Step 1 to open sponsor offer, then claim your badge.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => triggerAdClick('big_gate_card')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#D4FF00] hover:bg-[#c5ed00] text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm cursor-pointer"
              >
                <MousePointerClick size={15} />
                <span>1. CLICK SPONSOR AD ↗</span>
              </button>

              <button
                type="button"
                disabled={!adClicked}
                onClick={() => {
                  if (!adClicked) return;
                  trackEvent('hero_badge_click', { verified: true });
                  navigate('/reward');
                }}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider ${
                  adClicked
                    ? 'bg-[#121212] text-[#D4FF00] brutal-shadow-sm cursor-pointer'
                    : 'bg-[#EAE7DF] text-[#5A5852] opacity-70 cursor-not-allowed'
                }`}
              >
                {adClicked ? <CheckCircle2 size={15} /> : <Lock size={14} />}
                <span>2. CLAIM BADGE →</span>
              </button>
            </div>
          </div>
        </div>

        {/* BIG PAYMENT CARDS GRID (2x2 with Official Brand Icons & Brand Accent Colors) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          
          {/* BIG CARD 01: PAYPAL DIRECT (PayPal Blue #0070BA Accent) */}
          <div
            data-no-ad="true"
            className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow flex flex-col justify-between overflow-hidden"
          >
            {/* Top Brand Accent Bar */}
            <div className="h-2.5 w-full bg-[#0070BA] border-b-2 border-[#121212]" />

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#0070BA] text-white border-2 border-[#121212] brutal-shadow-sm flex items-center justify-center shrink-0">
                    <PayPalLogo className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-[#0070BA]/15 text-[#005EA6] border border-[#0070BA]/40 font-mono text-[10px] font-bold uppercase tracking-wider mb-1">
                      INTERNATIONAL · INSTANT
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-black text-[#121212] leading-none uppercase">
                      PAYPAL DIRECT
                    </h2>
                  </div>
                </div>

                <span className="font-display text-4xl font-black text-[#0070BA]/30 select-none">
                  01
                </span>
              </div>

              <div className="font-mono text-xs text-[#5A5852] bg-[#EAE7DF] border border-[#121212] px-3 py-2">
                paypal.me/ShubhamKarande787
              </div>

              <a
                data-no-ad="true"
                href={links.paypal}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('support_method_click', { method: 'paypal_direct' })}
                className="w-full py-3.5 px-5 bg-[#0070BA] hover:bg-[#005ea6] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm flex items-center justify-center gap-2 transition-colors"
              >
                <PayPalLogo className="w-4 h-4" />
                <span>PAY WITH PAYPAL</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* BIG CARD 02: UPI DIRECT & QR (UPI Emerald Green #00A859 Accent) */}
          <div
            data-no-ad="true"
            className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow flex flex-col justify-between overflow-hidden"
          >
            {/* Top Brand Accent Bar */}
            <div className="h-2.5 w-full bg-[#00A859] border-b-2 border-[#121212]" />

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#121212] text-white border-2 border-[#121212] brutal-shadow-sm flex items-center justify-center shrink-0">
                    <UpiLogo className="w-9 h-6" />
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-[#00A859]/15 text-[#007A40] border border-[#00A859]/40 font-mono text-[10px] font-bold uppercase tracking-wider mb-1">
                      INDIA UPI · 0% FEE
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-black text-[#121212] leading-none uppercase">
                      UPI & QR CODE
                    </h2>
                  </div>
                </div>

                <span className="font-display text-4xl font-black text-[#00A859]/30 select-none">
                  02
                </span>
              </div>

              <div className="font-mono text-xs text-[#121212] font-bold bg-[#EAE7DF] border border-[#121212] px-3 py-2 flex items-center justify-between">
                <span className="truncate">{links.upi.id}</span>
                <span className="text-[10px] text-[#007A40] uppercase ml-2 shrink-0">GPay · PhonePe</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  data-no-ad="true"
                  onClick={() => {
                    trackEvent('upi_modal_open', { source: 'upi_big_card' });
                    setUpiModalOpen(true);
                  }}
                  className="py-3.5 px-4 bg-[#00A859] hover:bg-[#008f4c] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <QrCode size={15} />
                  <span>SCAN QR</span>
                </button>

                <button
                  type="button"
                  data-no-ad="true"
                  onClick={handleCopyUpi}
                  className="py-3.5 px-4 bg-[#EAE7DF] hover:bg-[#D4FF00] text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {copiedUpi ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedUpi ? 'COPIED' : 'COPY ID'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* BIG CARD 03: KO-FI TIP JAR (Ko-fi Coral Red #FF5E5B Accent) */}
          <div
            data-no-ad="true"
            className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow flex flex-col justify-between overflow-hidden"
          >
            {/* Top Brand Accent Bar */}
            <div className="h-2.5 w-full bg-[#FF5E5B] border-b-2 border-[#121212]" />

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#FF5E5B] text-white border-2 border-[#121212] brutal-shadow-sm flex items-center justify-center shrink-0">
                    <KofiLogo className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-[#FF5E5B]/15 text-[#D13B38] border border-[#FF5E5B]/40 font-mono text-[10px] font-bold uppercase tracking-wider mb-1">
                      CREATOR TIP JAR
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-black text-[#121212] leading-none uppercase">
                      KO-FI COFFEE
                    </h2>
                  </div>
                </div>

                <span className="font-display text-4xl font-black text-[#FF5E5B]/30 select-none">
                  03
                </span>
              </div>

              <div className="font-mono text-xs text-[#5A5852] bg-[#EAE7DF] border border-[#121212] px-3 py-2">
                ko-fi.com/mythicalshub
              </div>

              <a
                data-no-ad="true"
                href={links.kofi}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('support_method_click', { method: 'kofi' })}
                className="w-full py-3.5 px-5 bg-[#FF5E5B] hover:bg-[#e84c49] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm flex items-center justify-center gap-2 transition-colors"
              >
                <KofiLogo className="w-4 h-4" />
                <span>TIP ON KO-FI</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* BIG CARD 04: GITHUB SPONSORS & COMMUNITY (GitHub Sponsors Pink #DB61A2 Accent) */}
          <div
            data-no-ad="true"
            className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow flex flex-col justify-between overflow-hidden"
          >
            {/* Top Brand Accent Bar */}
            <div className="h-2.5 w-full bg-[#DB61A2] border-b-2 border-[#121212]" />

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#24292F] text-[#DB61A2] border-2 border-[#121212] brutal-shadow-sm flex items-center justify-center shrink-0">
                    <GitHubLogo className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-[#DB61A2]/15 text-[#B5387A] border border-[#DB61A2]/40 font-mono text-[10px] font-bold uppercase tracking-wider mb-1">
                      OPEN SOURCE · {release.version}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-black text-[#121212] leading-none uppercase">
                      GITHUB SPONSORS
                    </h2>
                  </div>
                </div>

                <span className="font-display text-4xl font-black text-[#DB61A2]/30 select-none">
                  04
                </span>
              </div>

              <div className="font-mono text-xs text-[#5A5852] bg-[#EAE7DF] border border-[#121212] px-3 py-2 flex items-center justify-between">
                <span className="truncate">github.com/MythicalShub/SpatialFlow</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  data-no-ad="true"
                  href={links.githubSponsors}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('support_method_click', { method: 'github_sponsors' })}
                  className="py-3.5 px-3 bg-[#DB61A2] hover:bg-[#c74d8e] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm flex items-center justify-center gap-1.5 transition-colors"
                >
                  <GitHubLogo className="w-4 h-4" />
                  <span>SPONSOR</span>
                </a>

                <a
                  data-no-ad="true"
                  href={links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('community_link_click', { destination: 'telegram' })}
                  className="py-3.5 px-3 bg-[#229ED9] hover:bg-[#1c8bc0] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm flex items-center justify-center gap-1.5 transition-colors"
                >
                  <TelegramLogo className="w-4 h-4" />
                  <span>TELEGRAM</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Sponsor Units */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-6 border-t border-[#DCD9D0]">
          <div className="lg:col-span-5 flex justify-center">
            <AdSlot variant="rectangle" />
          </div>
          <div className="lg:col-span-7">
            <AdsterraNative />
          </div>
        </div>

      </section>

      <UpiQrModal
        isOpen={upiModalOpen}
        onClose={() => setUpiModalOpen(false)}
      />
    </div>
  );
}
