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
        
        {/* Minimalist Clear Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider text-[#C65D63] mb-1">
              01 · Support SpatialFlow ({release.version})
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#121212] tracking-tight">
              Support Development
            </h1>
          </div>
          <p className="text-sm font-medium text-[#52504A]">
            Choose a direct payment card or click a sponsor ad for free support.
          </p>
        </div>

        {/* Free Support Card (Mandatory Ad-Click Gate — Volt-Lime #D4FF00 Accent) */}
        <div className="mb-8 border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow overflow-hidden">
          <div className="bg-[#D4FF00] border-b-2 border-[#121212] px-5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MousePointerClick size={16} className="text-[#121212]" />
              <span className="font-sans text-xs font-extrabold uppercase tracking-wide text-[#121212]">
                Free Support ($0) · Ad Click Required
              </span>
            </div>
            <span className="px-2.5 py-0.5 bg-[#121212] text-[#D4FF00] font-mono text-xs font-bold">
              {adClicked ? 'Verified (1/1)' : '0/1 Clicked'}
            </span>
          </div>

          <div className="p-5 sm:p-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#121212]">
                Unlock Free In-App Supporter Badge
              </h2>
              <p className="text-sm text-[#52504A] mt-0.5">
                Viewing alone pays $0. Click Step 1 to open the sponsor offer, then claim your badge.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => triggerAdClick('big_gate_card')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#D4FF00] hover:bg-[#c5ed00] text-[#121212] border-2 border-[#121212] font-sans text-sm font-bold brutal-shadow-sm cursor-pointer"
              >
                <MousePointerClick size={16} />
                <span>1. Click Sponsor Ad</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                type="button"
                disabled={!adClicked}
                onClick={() => {
                  if (!adClicked) return;
                  trackEvent('hero_badge_click', { verified: true });
                  navigate('/reward');
                }}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 border-2 border-[#121212] font-sans text-sm font-bold ${
                  adClicked
                    ? 'bg-[#121212] text-[#D4FF00] brutal-shadow-sm cursor-pointer'
                    : 'bg-[#EAE7DF] text-[#52504A] opacity-70 cursor-not-allowed'
                }`}
              >
                {adClicked ? <CheckCircle2 size={16} /> : <Lock size={15} />}
                <span>2. Claim Badge</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 BIG PAYMENT CARDS GRID (Authentic Brand Logos & Accent Colors) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          
          {/* CARD 01: PayPal (PayPal Blue #0070BA) */}
          <div
            data-no-ad="true"
            className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow flex flex-col justify-between overflow-hidden"
          >
            <div className="h-3 w-full bg-[#0070BA] border-b-2 border-[#121212]" />

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#0070BA] border-2 border-[#121212] brutal-shadow-sm flex items-center justify-center shrink-0">
                    <PayPalLogo className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-[#0070BA]/15 text-[#005EA6] font-sans text-xs font-bold rounded-xs mb-1">
                      Worldwide · Instant
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#121212]">
                      PayPal
                    </h2>
                  </div>
                </div>
                <span className="font-mono text-2xl font-bold text-[#0070BA]/40 select-none">
                  01
                </span>
              </div>

              <a
                data-no-ad="true"
                href={links.paypal}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('support_method_click', { method: 'paypal_direct' })}
                className="w-full py-3.5 px-5 bg-[#0070BA] hover:bg-[#005ea6] text-white border-2 border-[#121212] font-sans text-sm font-bold brutal-shadow-sm flex items-center justify-center gap-2.5 transition-colors"
              >
                <PayPalLogo className="w-5 h-5" />
                <span>Donate with PayPal</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* CARD 02: UPI & QR Code (UPI Green #00A859) */}
          <div
            data-no-ad="true"
            className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow flex flex-col justify-between overflow-hidden"
          >
            <div className="h-3 w-full bg-[#00A859] border-b-2 border-[#121212]" />

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-14 bg-white text-[#121212] border-2 border-[#121212] brutal-shadow-sm flex items-center justify-center shrink-0 px-2">
                    <UpiLogo className="w-12 h-7" />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-[#00A859]/15 text-[#007A40] font-sans text-xs font-bold rounded-xs mb-1">
                      India · 0% Fee
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#121212]">
                      UPI / QR Code
                    </h2>
                  </div>
                </div>
                <span className="font-mono text-2xl font-bold text-[#00A859]/40 select-none">
                  02
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  data-no-ad="true"
                  onClick={() => {
                    trackEvent('upi_modal_open', { source: 'upi_big_card' });
                    setUpiModalOpen(true);
                  }}
                  className="py-3.5 px-4 bg-[#00A859] hover:bg-[#008f4c] text-white border-2 border-[#121212] font-sans text-sm font-bold brutal-shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <QrCode size={16} />
                  <span>Scan QR</span>
                </button>

                <button
                  type="button"
                  data-no-ad="true"
                  onClick={handleCopyUpi}
                  className="py-3.5 px-4 bg-[#EAE7DF] hover:bg-[#D4FF00] text-[#121212] border-2 border-[#121212] font-sans text-sm font-bold brutal-shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {copiedUpi ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copiedUpi ? 'Copied' : 'Copy UPI ID'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* CARD 03: Ko-fi (Ko-fi Coral Red #FF5E5B) */}
          <div
            data-no-ad="true"
            className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow flex flex-col justify-between overflow-hidden"
          >
            <div className="h-3 w-full bg-[#FF5E5B] border-b-2 border-[#121212]" />

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#FF5E5B] border-2 border-[#121212] brutal-shadow-sm flex items-center justify-center shrink-0">
                    <KofiLogo className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-[#FF5E5B]/15 text-[#D13B38] font-sans text-xs font-bold rounded-xs mb-1">
                      Creator Tip Jar
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#121212]">
                      Ko-fi
                    </h2>
                  </div>
                </div>
                <span className="font-mono text-2xl font-bold text-[#FF5E5B]/40 select-none">
                  03
                </span>
              </div>

              <a
                data-no-ad="true"
                href={links.kofi}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('support_method_click', { method: 'kofi' })}
                className="w-full py-3.5 px-5 bg-[#FF5E5B] hover:bg-[#e84c49] text-white border-2 border-[#121212] font-sans text-sm font-bold brutal-shadow-sm flex items-center justify-center gap-2.5 transition-colors"
              >
                <KofiLogo className="w-5 h-5" />
                <span>Support on Ko-fi</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* CARD 04: GitHub Sponsors & Telegram (GitHub Pink #DB61A2 & Telegram Blue #229ED9) */}
          <div
            data-no-ad="true"
            className="border-2 border-[#121212] bg-[#F4F2ED] brutal-shadow flex flex-col justify-between overflow-hidden"
          >
            <div className="h-3 w-full bg-[#DB61A2] border-b-2 border-[#121212]" />

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#24292F] text-white border-2 border-[#121212] brutal-shadow-sm flex items-center justify-center shrink-0">
                    <GitHubLogo className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-[#DB61A2]/15 text-[#B5387A] font-sans text-xs font-bold rounded-xs mb-1">
                      Open Source · {release.version}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#121212]">
                      GitHub & Community
                    </h2>
                  </div>
                </div>
                <span className="font-mono text-2xl font-bold text-[#DB61A2]/40 select-none">
                  04
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  data-no-ad="true"
                  href={links.githubSponsors}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('support_method_click', { method: 'github_sponsors' })}
                  className="py-3.5 px-3 bg-[#DB61A2] hover:bg-[#c74d8e] text-white border-2 border-[#121212] font-sans text-sm font-bold brutal-shadow-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <GitHubLogo className="w-4 h-4" />
                  <span>Sponsor</span>
                </a>

                <a
                  data-no-ad="true"
                  href={links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('community_link_click', { destination: 'telegram' })}
                  className="py-3.5 px-3 bg-[#229ED9] hover:bg-[#1c8bc0] text-white border-2 border-[#121212] font-sans text-sm font-bold brutal-shadow-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <TelegramLogo className="w-4 h-4" />
                  <span>Telegram</span>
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
