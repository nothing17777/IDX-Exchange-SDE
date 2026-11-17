import { Component } from 'react'
import './errorBoundary.css'

// A render error anywhere below here would otherwise unmount the whole tree and
// leave a blank page. Error boundaries have no hook equivalent, so this is the
// one class component in the app.
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Render error:', error, info.componentStack)
  }

  // Clearing the error re-renders the children; if the bad state came from the
  // URL that alone will not help, so the second button sends them home.
  retry = () => this.setState({ error: null })

  render() {
    if (!this.state.error) return this.props.children
    return <div className="eb" role="alert">
      <h1>Something went wrong on this page.</h1>
      <p>The rest of the site is still working. Try this page again, or head back to the listings.</p>
      <p className="eb-detail">{this.state.error.message || String(this.state.error)}</p>
      <div className="eb-actions">
        <button type="button" className="eb-btn" onClick={this.retry}>Try again</button>
        <a className="eb-btn eb-btn-plain" href="/for-sale">Back to listings</a>
      </div>
    </div>
  }
}
