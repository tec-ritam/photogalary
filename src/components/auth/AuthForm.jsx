import Icon from "../common/Icon.jsx";

function getPasswordStrength(pwd) {
  if (!pwd) return { score: 0, label: "Enter password", color: "transparent", percent: 0 };
  let score = 0;
  if (pwd.length >= 6) score += 1;
  if (pwd.length >= 8) score += 1;
  if (/[A-Z]/.test(pwd)) score += 1;
  if (/[0-9]/.test(pwd)) score += 1;
  if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

  if (score <= 2) return { score: 1, label: "Weak", color: "var(--pv-negative)", percent: 33 };
  if (score <= 3) return { score: 2, label: "Medium", color: "var(--pv-amber)", percent: 66 };
  return { score: 3, label: "Strong", color: "var(--pv-positive)", percent: 100 };
}

const AVATAR_COLORS = [
  "#b43b0e",
  "#1f1b16",
  "#2d5a43",
  "#1e4e79",
  "#6b4c35",
  "#52525b",
  "#8c3b2b",
  "#3b4d3b",
];

export default function AuthForm({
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
    <div className="pv-auth-inner">
      {/* Header */}
      <div className="pv-auth-header">
        <h2>
          {authMode === "login" && "Sign in to your archive"}
          {authMode === "register" && "Create an archive account"}
          {authMode === "forgot" && "Reset your password"}
        </h2>
        <p>
          {authMode === "login" && "Enter your credentials to view and manage your private library"}
          {authMode === "register" && "Set up a private account for synced photos and albums"}
          {authMode === "forgot" && "Enter your email address and choose a new password"}
        </p>
      </div>

      {/* Mode Tabs */}
      {authMode !== "forgot" && (
        <div className="pv-auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={authMode === "login"}
            className={`pv-auth-tab ${authMode === "login" ? "active" : ""}`}
            onClick={() => {
              setAuthMode("login");
              setAuthError("");
            }}
          >
            <Icon name="login" size={16} />
            <span>Sign in</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={authMode === "register"}
            className={`pv-auth-tab ${authMode === "register" ? "active" : ""}`}
            onClick={() => {
              setAuthMode("register");
              setAuthError("");
            }}
          >
            <Icon name="person_add" size={16} />
            <span>Create account</span>
          </button>
        </div>
      )}

      {/* Alerts */}
      {authError && (
        <div className="pv-auth-alert error" role="alert">
          <Icon name="alert" size={16} />
          <span>{authError}</span>
        </div>
      )}
      {authSuccessMsg && (
        <div className="pv-auth-alert success" role="status">
          <Icon name="check_circle" size={16} />
          <span>{authSuccessMsg}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={onSubmit} className="pv-auth-form">
        {authMode === "register" && (
          <div className="pv-field">
            <label htmlFor="auth-name">Full name</label>
            <div className="pv-input-box">
              <Icon name="badge" size={16} className="pv-input-icon" />
              <input
                id="auth-name"
                type="text"
                required
                placeholder="Ritam Bhoumik"
                value={authForm.name}
                onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
              />
            </div>
          </div>
        )}

        {authMode !== "forgot" && (
          <div className="pv-field">
            <label htmlFor="auth-username">
              {authMode === "login" ? "Username or email" : "Username"}
            </label>
            <div className="pv-input-box">
              <Icon name="person" size={16} className="pv-input-icon" />
              <input
                id="auth-username"
                type="text"
                required
                autoComplete="username"
                placeholder={authMode === "login" ? "Enter username or email" : "Choose a username"}
                value={authForm.username}
                onChange={(e) => setAuthForm({ ...authForm, username: e.target.value })}
              />
            </div>
          </div>
        )}

        {(authMode === "register" || authMode === "forgot") && (
          <div className="pv-field">
            <label htmlFor="auth-email">Email address</label>
            <div className="pv-input-box">
              <Icon name="mail" size={16} className="pv-input-icon" />
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                placeholder="name@example.com"
                value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              />
            </div>
          </div>
        )}

        <div className="pv-field">
          <div className="pv-field-row">
            <label htmlFor="auth-password">
              {authMode === "forgot" ? "New password" : "Password"}
            </label>
            {authMode === "login" && (
              <button
                type="button"
                className="pv-link-btn"
                onClick={() => {
                  setAuthMode("forgot");
                  setAuthError("");
                }}
              >
                Forgot password
              </button>
            )}
          </div>
          <div className="pv-input-box">
            <Icon name="lock" size={16} className="pv-input-icon" />
            <input
              id="auth-password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete={authMode === "login" ? "current-password" : "new-password"}
              placeholder={authMode === "forgot" ? "Minimum 6 characters" : "Enter password"}
              value={authForm.password}
              onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
            />
            <button
              type="button"
              className="pv-input-action"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
            >
              <Icon name={showPassword ? "visibility_off" : "visibility"} size={16} />
            </button>
          </div>

          {(authMode === "register" || authMode === "forgot") && authForm.password && (
            <div className="pv-strength">
              <div className="pv-strength-track">
                <div
                  className="pv-strength-fill"
                  style={{
                    width: `${getPasswordStrength(authForm.password).percent}%`,
                    backgroundColor: getPasswordStrength(authForm.password).color,
                  }}
                />
              </div>
              <div className="pv-strength-meta">
                <span>Strength: {getPasswordStrength(authForm.password).label}</span>
                <div className="pv-strength-checks">
                  <span className={authForm.password.length >= 6 ? "valid" : ""}>6+ chars</span>
                  <span className={/[0-9]/.test(authForm.password) ? "valid" : ""}>Number</span>
                  <span className={/[A-Z]/.test(authForm.password) ? "valid" : ""}>Uppercase</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {authMode === "register" && (
          <div className="pv-field">
            <div className="pv-field-row">
              <label htmlFor="auth-confirm">Confirm password</label>
              {authForm.confirmPassword && (
                <span
                  className={`pv-match-status ${
                    authForm.password === authForm.confirmPassword ? "ok" : "err"
                  }`}
                >
                  {authForm.password === authForm.confirmPassword ? "Passwords match" : "Mismatch"}
                </span>
              )}
            </div>
            <div className="pv-input-box">
              <Icon name="check_circle" size={16} className="pv-input-icon" />
              <input
                id="auth-confirm"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                placeholder="Re-enter password"
                value={authForm.confirmPassword}
                onChange={(e) => setAuthForm({ ...authForm, confirmPassword: e.target.value })}
              />
            </div>
          </div>
        )}

        {authMode === "register" && (
          <div className="pv-field">
            <label>Avatar swatch</label>
            <div className="pv-swatches">
              {AVATAR_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`pv-swatch ${authForm.avatarColor === c ? "active" : ""}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setAuthForm({ ...authForm, avatarColor: c })}
                  aria-label={`Select color ${c}`}
                >
                  {authForm.avatarColor === c && <Icon name="check" size={14} />}
                </button>
              ))}
            </div>
          </div>
        )}

        {authMode !== "forgot" && (
          <label className="pv-checkbox">
            <input
              type="checkbox"
              checked={authForm.rememberMe}
              onChange={(e) => setAuthForm({ ...authForm, rememberMe: e.target.checked })}
            />
            <span>Keep me signed in on this device</span>
          </label>
        )}

        <div className="pv-auth-footer">
          {authMode === "forgot" ? (
            <button
              type="button"
              className="pv-link-btn"
              onClick={() => {
                setAuthMode("login");
                setAuthError("");
              }}
            >
              Back to sign in
            </button>
          ) : (
            <button
              type="button"
              className="pv-link-btn"
              onClick={() => {
                setAuthMode(authMode === "login" ? "register" : "login");
                setAuthError("");
              }}
            >
              {authMode === "login" ? "Need an account" : "Already have an account"}
            </button>
          )}

          <button type="submit" className="pv-btn-primary pv-auth-submit" disabled={authLoading}>
            {authLoading ? (
              <>
                <Icon name="progress_activity" size={16} />
                <span>Please wait</span>
              </>
            ) : (
              <>
                <span>
                  {authMode === "login"
                    ? "Sign in"
                    : authMode === "register"
                    ? "Create account"
                    : "Reset password"}
                </span>
                <Icon name="arrow_forward" size={16} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
