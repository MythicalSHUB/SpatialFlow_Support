import { useId, useState, useEffect, useRef } from 'react';
import { recordVerifiedAdClick, triggerAndVerifySponsorAd } from '../../lib/adClickVerification';

export type AdsterraBannerType = 
  | '468x60' 
  | '160x300' 
  | '320x50' 
  | '728x90' 
  | '160x600' 
  | '300x250';

interface BannerConfig {
  key: string;
  width: number;
  height: number;
}

const BANNER_CONFIGS: Record<AdsterraBannerType, BannerConfig> = {
  '468x60': {
    key: '21f00c26a69b3722a31a26884c893694',
    width: 468,
    height: 60,
  },
  '160x300': {
    key: '57a6de8f90e344dba5de715e724149bc',
    width: 160,
    height: 300,
  },
  '320x50': {
    key: '57bb4d2b969b4c245597731edb2c607a',
    width: 320,
    height: 50,
  },
  '728x90': {
    key: '5443c39df5d0826041a06f70bd7b4589',
    width: 728,
    height: 90,
  },
  '160x600': {
    key: '628cfbc698c30c378d89fb43272eb5a4',
    width: 160,
    height: 600,
  },
  '300x250': {
    key: 'a189752476f51acc4369edade741ffac',
    width: 300,
    height: 250,
  },
};

export const ADSTERRA_SMARTLINK = 'https://www.profitableratecpmnetwork.com/y9cah0tqk?key=b559547a5a85b554c39795fb355a033f';

interface AdsterraBannerProps {
  type: AdsterraBannerType;
  className?: string;
  showBadge?: boolean;
}

export function AdsterraBanner({ type, className = '', showBadge = true }: AdsterraBannerProps) {
  const config = BANNER_CONFIGS[type];
  const uniqueId = useId();
  const [inView, setInView] = useState(false);
  const isHoveredRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleWindowBlur = () => {
      if (isHoveredRef.current) {
        recordVerifiedAdClick(`iframe_banner_${type}`);
      }
    };
    window.addEventListener('blur', handleWindowBlur);
    return () => window.removeEventListener('blur', handleWindowBlur);
  }, [type]);

  if (!config) return null;

  const srcDoc = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <style>
          * { box-sizing: border-box; }
          html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            background: transparent;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
          }
        </style>
      </head>
      <body>
        <script type="text/javascript">
          atOptions = {
            'key' : '${config.key}',
            'format' : 'iframe',
            'height' : ${config.height},
            'width' : ${config.width},
            'params' : {}
          };
        </script>
        <script type="text/javascript" src="https://www.highrevenueformat.com/${config.key}/invoke.js"></script>
      </body>
    </html>
  `;

  return (
    <div 
      ref={containerRef}
      onMouseEnter={() => { isHoveredRef.current = true; }}
      onMouseLeave={() => { isHoveredRef.current = false; }}
      onTouchStart={() => { isHoveredRef.current = true; }}
      className={`flex flex-col items-center justify-center my-1.5 ${className}`}
    >
      {showBadge && (
        <div
          className="flex items-center justify-between w-full max-w-full px-0.5 mb-1 text-[9px] font-mono uppercase tracking-wider text-[#5A5852]"
          style={{ maxWidth: `${config.width}px` }}
        >
          <span>SPONSOR</span>
          <button
            type="button"
            onClick={() => triggerAndVerifySponsorAd(`banner_header_${type}`)}
            className="text-[#121212] font-bold hover:underline cursor-pointer"
          >
            OPEN OFFER ↗
          </button>
        </div>
      )}

      <div 
        className="relative overflow-hidden bg-[#EAE7DF] border border-[#121212] flex items-center justify-center"
        style={{
          width: `${config.width}px`,
          height: `${config.height}px`,
          maxWidth: '100%',
        }}
      >
        {inView ? (
          <iframe
            id={`adsterra-frame-${uniqueId}`}
            title={`Adsterra Ad ${type}`}
            srcDoc={srcDoc}
            width={config.width}
            height={config.height}
            loading="lazy"
            style={{
              border: 'none',
              maxWidth: '100%',
              overflow: 'hidden',
            }}
            scrolling="no"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[10px] font-mono text-[#5A5852] uppercase">
            ...
          </div>
        )}
      </div>
    </div>
  );
}
