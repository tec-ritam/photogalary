import PixVerseLogo from "../common/PixVerseLogo.jsx";
import Icon from "../common/Icon.jsx";
import AuthForm from "./AuthForm.jsx";

const CONTACT_FRAMES = [
  {
    frame: "01",
    src: "./samples/courtyard.jpg",
    title: "Limestone courtyard",
    meta: "35mm · f/2.8 · Oct 2026",
  },
  {
    frame: "02",
    src: "./samples/coast.jpg",
    title: "Dawn headland",
    meta: "50mm · f/4.0 · Nov 2026",
  },
];

export default function LoginPage({
  darkMode,
  setDarkMode,
  backendStatus,
  authMode,
  setAuthMode,
  authForm,
  setAuthForm,
  showPassword,
  setShowPassword,
  authLoading,
  authError,
  setAuthError,
  authSuccessMsg,
  onSubmit,
}) {
  return (
    <div className="pv-login-shell">
      {/* Quiet Top Bar */}
      <header className="pv-login-topbar">
        <div className="pv-brand">
          <PixVerseLogo size={26} />
          <span className="pv-brand-name">PixVerse</span>
        </div>

        <div className="pv-login-topbar-right">
          <span className="pv-status-chip">
            <span
              className={`pv-status-dot ${backendStatus === "online" ? "online" : "offline"}`}
              aria-hidden="true"
            />
            <span>{backendStatus === "online" ? "Cloud sync ready" : "Local archive mode"}</span>
          </span>

          <button
            type="button"
            className="pv-icon-btn"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to light paper theme" : "Switch to darkroom theme"}
            aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
          >
            <Icon name={darkMode ? "light_mode" : "dark_mode"} size={18} />
          </button>
        </div>
      </header>

      {/* Main Asymmetric Split */}
      <main className="pv-login-main">
        <section className="pv-login-showcase" aria-label="Archive preview">
          <div className="pv-login-copy">
            <h1 className="pv-display-title">
              A quiet archive for your photography
            </h1>
            <p className="pv-hero-sub">
              Store full-resolution frames in private cloud albums, adjust tone and exposure in the browser, and recover deleted shots within 30 days.
            </p>
          </div>

          {/* Coded Contact Sheet Preview */}
          <div className="pv-contact-sheet">
            <div className="pv-contact-sheet-head">
              <span className="pv-mono">CONTACT SHEET · ROLL 04</span>
              <span className="pv-mono">PRIVATE VAULT</span>
            </div>
            <div className="pv-contact-grid">
              {CONTACT_FRAMES.map((item) => (
                <figure key={item.frame} className="pv-contact-frame">
                  <div className="pv-contact-img-wrap">
                    <img src={item.src} alt={item.title} />
                  </div>
                  <figcaption className="pv-contact-caption">
                    <div className="pv-contact-title-row">
                      <span className="pv-mono pv-frame-num">{item.frame}</span>
                      <span className="pv-contact-title">{item.title}</span>
                    </div>
                    <span className="pv-mono pv-contact-meta">{item.meta}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="pv-login-panel" aria-label="Authentication">
          <div className="pv-login-card">
            <AuthForm
              authMode={authMode}
              setAuthMode={setAuthMode}
              authForm={authForm}
              setAuthForm={setAuthForm}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              authLoading={authLoading}
              authError={authError}
              setAuthError={setAuthError}
              authSuccessMsg={authSuccessMsg}
              onSubmit={onSubmit}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
