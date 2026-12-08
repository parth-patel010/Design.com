import { renderToString } from 'react-dom/server'
import App from './App'

/** Homepage HTML captured at build time for the initial document. */
export function render() {
  return renderToString(<App />)
}
