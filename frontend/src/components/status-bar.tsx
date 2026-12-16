import { useEffect } from "react";
import { Github } from "lucide-react";
import { hardReload, onAppMounted } from "../lib/reload";

const REPO_URL = "https://github.com/rajeshpillai/cloud-katas";
const COMPANY = "Algorisys Technologies Pvt Ltd";
const COMPANY_URL = "https://www.algorisys.com";
const X_URL = "https://x.com/rajeshpillai";

export function StatusBar() {
  const year = new Date().getFullYear();

  // The app has mounted: strip any cache-bust param and clear the reload guard.
  useEffect(() => {
    onAppMounted();
  }, []);

  return (
    <footer className="status-bar" role="contentinfo">
      <div className="status-bar-left">
        <span className="status-copyright">
          © {year}{" "}
          <a className="status-bar-link" href={COMPANY_URL} target="_blank" rel="noreferrer noopener">
            {COMPANY}
          </a>
          . All rights reserved.
        </span>
        <span className="status-sep" aria-hidden="true">
          ·
        </span>
        <a className="status-bar-link" href={X_URL} target="_blank" rel="noreferrer noopener">
          @rajeshpillai
        </a>
      </div>
      <div className="status-bar-right">
        <span className="status-meta" title={`Version ${__APP_VERSION__}, built ${__BUILD_DATE__}`}>
          <button
            type="button"
            className="status-version"
            onClick={hardReload}
            title="Hard reload — fetch the latest deployed build (bypass cache)"
          >
            v{__APP_VERSION__}
          </button>
          <span className="status-sep" aria-hidden="true">
            ·
          </span>
          <span className="status-date">{__BUILD_DATE__}</span>
        </span>
        <a className="status-bar-link" href={REPO_URL} target="_blank" rel="noreferrer noopener">
          <Github size={14} />
          <span>Source on GitHub</span>
        </a>
      </div>
    </footer>
  );
}
