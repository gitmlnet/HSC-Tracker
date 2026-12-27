import GitHubMark from "./GitHubMark";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer-inner">
        <p className="footer-brand">
          <span className="footer-mark" aria-hidden="true">
            S
          </span>
          Study Hub · kept by gitmlnet
        </p>

        <div className="footer-links">
          <span className="footer-note">Built for HSC 2026</span>
          <a
            href="https://github.com/gitmlnet"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="footer-note">Source on GitHub</span>
            <GitHubMark
              size={12}
              className="footer-mark-icon"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
