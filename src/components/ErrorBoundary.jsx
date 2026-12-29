import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section role="alert" className="grid min-h-dvh place-items-center bg-night px-5 text-center text-white">
        <div>
          <h1 className="text-4xl font-bold">Something went wrong</h1>
          <p className="mt-4 text-white/75">Please reload the page. If it keeps happening, email contact@ctaohio.org.</p>
          <button onClick={() => window.location.reload()} className="mt-8 rounded-full bg-tangedu px-7 py-3 font-semibold text-night">Reload</button>
        </div>
      </section>
    )
  }
}
