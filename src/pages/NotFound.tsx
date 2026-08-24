import { Link } from 'react-router-dom'
import { NotebookPage } from '../components/layout/NotebookPage'

export function NotFound() {
  return (
    <NotebookPage>
      <h1 className="m-0 font-display text-display-md">PAGE MISSING</h1>
      <p className="m-0 mt-line font-mono text-body">
        Nothing lives at this address.{' '}
        <Link to="/" className="text-pen-blue underline">Back to the gallery</Link>.
      </p>
    </NotebookPage>
  )
}
