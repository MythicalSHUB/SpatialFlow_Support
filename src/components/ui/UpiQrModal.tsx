import { useState, useEffect } from 'react';
import { Copy, Check, X, Smartphone, QrCode, ArrowUpRight } from 'lucide-react';
import { SPATIALFLOW_CONFIG } from '../../data/projectDetails';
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
        className="relative w-full max-w-md bg-[#F4F2ED] border-2 border-[#121212] p-6 sm:p-8 brutal-shadow text-left"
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
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-11 h-11 bg-[#121212] text-[#D4FF00] flex items-center justify-center shrink-0">
            <QrCode size={20} />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C65D63] font-bold">
              02 · INSTANT ZERO-FEE TRANSFER
            </div>
            <h3 id="upi-modal-title" className="font-display text-3xl text-[#121212] leading-none">
              SCAN UPI QR CODE
            </h3>
          </div>
        </div>

        {/* QR Code Container */}
        <div className="flex flex-col items-center justify-center bg-white border border-[#121212] p-5 mb-6 mx-auto max-w-[260px] brutal-shadow-sm">
          <img
            src={qrSvgUrl}
            alt="SpatialFlow UPI QR Code"
            className="w-52 h-52 object-contain"
            loading="eager"
          />
          <div className="mt-2 text-center">
            <span className="text-[11px] font-mono font-bold text-[#121212] tracking-wider uppercase">
              GPay · PhonePe · Paytm · BHIM
            </span>
          </div>
        </div>

        {/* UPI ID Copy Field */}
        <div className="mb-5">
          <label className="block text-[10px] font-mono text-[#5A5852] uppercase tracking-widest mb-1.5">
            UPI ID (BENEFICIARY: {upi.name.toUpperCase()})
          </label>
          <div className="flex items-center gap-2 bg-[#EAE7DF] border border-[#121212] p-2">
            <code className="text-xs font-mono font-bold text-[#121212] flex-1 truncate px-1">
              {upi.id}
            </code>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D4FF00] border border-[#121212] text-[#121212] text-[10px] font-mono font-bold uppercase tracking-wider hover:bg-[#c5ed00] transition-colors cursor-pointer"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? 'COPIED' : 'COPY ID'}</span>
            </button>
          </div>
        </div>

        <a
          href={upi.uri}
          onClick={handleDeepLink}
          className="flex items-center justify-center gap-2 w-full py-3.5 px-5 bg-[#121212] text-[#D4FF00] hover:bg-[#252525] text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
        >
          <Smartphone size={15} />
          <span>OPEN IN UPI APP</span>
          <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}
