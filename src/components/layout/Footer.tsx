import { SPATIALFLOW_CONFIG } from '../../data/projectDetails';
import { useGitHubRelease } from '../../lib/useGitHubRelease';

export function Footer() {
  const links = SPATIALFLOW_CONFIG.links;
  const release = useGitHubRelease();

  return (
    <footer className="w-full border-t border-[#DCD9D0] bg-[#F4F2ED] py-8 text-[#5A5852]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 bg-[#121212] text-[#D4FF00] font-display text-sm font-black flex items-center justify-center">
            SK
          </span>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#121212]">
            SPATIALFLOW · {release.version} · APACHE-2.0 OPEN SOURCE
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-wider">
          <a
            data-no-ad="true"
            href={links.paypal}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#121212] hover:underline"
          >
            PayPal Direct ↗
          </a>
          <a
            data-no-ad="true"
            href={links.kofi}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#121212] hover:underline"
          >
            Ko-fi ↗
          </a>
          <a
            data-no-ad="true"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#121212] hover:underline"
          >
            GitHub ↗
          </a>
          <a
            data-no-ad="true"
            href={links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#121212] hover:underline"
          >
            Telegram ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
