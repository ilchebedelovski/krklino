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
            <p className="eyebrow">Privremena greska</p>
            <h1 id="error-title" className="page-title">
              Se pojavi neocekuvana greska.
            </h1>
            <p className="lead">
              Obidete se povtorno podocna. Osnovata na aplikacijata ima vklucen
              zastiten prikaz za vakvi situacii.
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