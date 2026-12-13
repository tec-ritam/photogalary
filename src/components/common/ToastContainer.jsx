export default function ToastContainer({ toasts }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="pv-toast-container" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`pv-toast ${t.type} ${t.exit ? "exit" : ""}`}>
          {t.message}
        </div>
      ))}
    </div>
  );
}
