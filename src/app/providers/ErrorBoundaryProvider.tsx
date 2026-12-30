import { Component, type ErrorInfo, type PropsWithChildren, type ReactNode } from 'react'

type ErrorBoundaryState = {
  hasError: boolean
}

class ErrorBoundary extends Component<PropsWithChildren, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    void error
    void errorInfo

    // The foundation story only needs a stable boundary with a calm fallback.
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="shell-main">
          <section className="surface-card space-y-3" aria-labelledby="error-title">
            <p className="eyebrow">Привремена грешка</p>
            <h1 id="error-title" className="page-title">
              Се појави неочекувана грешка.
            </h1>
            <p className="lead">
              Обидете се повторно подоцна. Апликацијата има заштитен приказ за вакви ситуации.
            </p>
          </section>
        </main>
      )
    }

    return this.props.children
  }
}

export function ErrorBoundaryProvider({ children }: PropsWithChildren) {
  return <ErrorBoundary>{children}</ErrorBoundary>
}