import { Spinner } from 'react-bootstrap'

function LoadingSpinner() {
  return (
    <div className="loading">
      <Spinner animation="border" variant="success" role="status">
        <span className="visually-hidden">Caricamento…</span>
      </Spinner>
    </div>
  )
}

export default LoadingSpinner
