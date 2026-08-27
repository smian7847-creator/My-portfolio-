import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Rendered instead of the children once an error has been caught. */
  fallback?: ReactNode
  /** Identifies the boundary in logs. */
  name?: string
  onError?: (error: Error, info: ErrorInfo) => void
}

type State = { error: Error | null }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(
      `[ErrorBoundary${this.props.name ? `: ${this.props.name}` : ''}]`,
      error,
      info.componentStack,
    )
    this.props.onError?.(error, info)
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children
    if (this.props.fallback !== undefined) return this.props.fallback

    return (
      <div
        role="alert"
        className="min-h-screen bg-background flex items-center justify-center p-6"
      >
        <div className="max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold text-white">Something went wrong</h1>
          <p className="text-sm text-muted-foreground">
            The page failed to render. Reloading usually fixes it.
          </p>
          <p className="text-xs text-muted-foreground/70 break-words">{error.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm hover:bg-white/20 transition-colors"
          >
            Reload page
          </button>
        </div>
      </div>
    )
  }
}
