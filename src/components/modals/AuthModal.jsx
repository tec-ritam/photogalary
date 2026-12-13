import Icon from "../common/Icon.jsx";
import AuthForm from "../auth/AuthForm.jsx";

export default function AuthModal({
  isOpen,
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
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className="pv-modal-backdrop" onClick={onClose}>
      <div className="pv-modal-card pv-auth-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="pv-modal-close"
          onClick={onClose}
          title="Close"
          aria-label="Close modal"
        >
          <Icon name="close" size={18} />
        </button>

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
    </div>
  );
}
