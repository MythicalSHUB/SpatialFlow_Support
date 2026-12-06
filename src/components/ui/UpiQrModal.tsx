import { useState, useEffect } from 'react';
import { Copy, Check, X, Smartphone, ArrowUpRight } from 'lucide-react';
import { SPATIALFLOW_CONFIG } from '../../data/projectDetails';
import { UpiLogo } from './PaymentBrandIcons';
import { trackEvent } from '../../lib/analytics';

interface UpiQrModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UpiQrModal({ isOpen, onClose }: UpiQrModalProps) {
  const [copied, setCopied] = useState(false);
  const upi = SPATIALFLOW_CONFIG.links.upi;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(upi.id);
      setCopied(true);
      trackEvent('upi_id_copied', { id: upi.id });
      setTimeout(() => setCopied(false), 2500);
    } catch (_) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDeepLink = () => {
    trackEvent('upi_deep_link_clicked', { uri: upi.uri });
  };

  const encodedUpiUrl = encodeURIComponent(upi.uri);
  const qrSvgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=12&format=svg&data=${encodedUpiUrl}`;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121212]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="upi-modal-title"
    >
      <div 
        data-no-ad="true"
        className="relative w-full max-w-md bg-[#F4F2ED] border-2 border-[#121212] p-6 sm:p-7 brutal-shadow text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close UPI Modal"
          className="absolute top-5 right-5 w-8 h-8 bg-[#121212] text-[#D4FF00] flex items-center justify-center hover:bg-[#292929] transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-14 h-11 bg-white border-2 border-[#121212] flex items-center justify-center shrink-0 px-1.5">
            <UpiLogo className="w-11 h-6 text-[#121212]" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#00A859] uppercase tracking-wider">
              Instant UPI Transfer
            </span>
            <h3 id="upi-modal-title" className="font-display text-2xl font-extrabold text-[#121212] leading-tight">
              Scan QR Code
            </h3>
          </div>
        </div>

        {/* QR Code Container */}
        <div className="flex flex-col items-center justify-center bg-white border-2 border-[#121212] p-5 mb-5 mx-auto max-w-[260px] brutal-shadow-sm">
          <img
            src={qrSvgUrl}
            alt="SpatialFlow UPI QR Code"
            className="w-52 h-52 object-contain"
            loading="eager"
          />
          <div className="mt-2 text-center">
            <span className="text-xs font-bold text-[#121212]">
              GPay · PhonePe · Paytm · BHIM
            </span>
          </div>
        </div>

        {/* UPI ID Copy Field */}
        <div className="mb-5">
          <div className="flex items-center gap-2 bg-[#EAE7DF] border-2 border-[#121212] p-2">
            <code className="text-xs font-mono font-bold text-[#121212] flex-1 truncate px-1">
              {upi.id}
            </code>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D4FF00] border border-[#121212] text-[#121212] text-xs font-bold hover:bg-[#c5ed00] transition-colors cursor-pointer"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <a
          href={upi.uri}
          onClick={handleDeepLink}
          className="flex items-center justify-center gap-2 w-full py-3.5 px-5 bg-[#00A859] hover:bg-[#008f4c] text-white border-2 border-[#121212] text-sm font-bold brutal-shadow-sm transition-colors cursor-pointer"
        >
          <Smartphone size={16} />
          <span>Open in UPI App</span>
          <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}
