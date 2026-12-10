import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}
interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Render error:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-sand-50 p-6" dir="rtl">
          <div className="max-w-md rounded-3xl border border-sand-200 bg-white p-8 text-center shadow-card">
            <h1 className="text-2xl font-bold text-ink">حدث خطأ غير متوقع</h1>
            <p className="mt-3 leading-relaxed text-ink-soft">نعتذر، تعذّر عرض الصفحة. يرجى إعادة التحميل.</p>
            <p className="mt-1 text-sm text-ink-muted" dir="ltr">
              Une erreur est survenue. Veuillez recharger la page.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 h-11 cursor-pointer rounded-xl bg-brand-700 px-6 font-semibold text-white transition-colors hover:bg-brand-800"
            >
              إعادة التحميل · Recharger
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
