import { SPATIALFLOW_CONFIG } from '../../data/projectDetails';
import { useGitHubRelease } from '../../lib/useGitHubRelease';

export function Footer() {
  const links = SPATIALFLOW_CONFIG.links;
  const release = useGitHubRelease();

  return (
    <footer className="w-full border-t border-[#DCD9D0] bg-[#F4F2ED] py-6 text-[#52504A]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
        <div className="flex items-center gap-2.5 text-[#121212] font-semibold">
          <span className="w-6 h-6 bg-[#121212] text-[#D4FF00] font-bold text-xs flex items-center justify-center">
            SF
          </span>
          <span>SpatialFlow {release.version} · Open-Source Android Audio</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-semibold text-[#121212]">
          <a
            data-no-ad="true"
            href="https://spatialflow.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Official Site
          </a>
          <a
            data-no-ad="true"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
          <a
            data-no-ad="true"
            href={links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}
