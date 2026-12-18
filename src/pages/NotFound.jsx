import { Link } from 'react-router'

// Mostrata per qualsiasi indirizzo che non corrisponde a una rotta (path="*")
function NotFound() {
  return (
    <div className="page not-found">
      <p className="not-found-code">404</p>
      <h1 className="page-title">Pagina non trovata</h1>
      <p className="page-text">
        L'indirizzo che hai aperto non esiste: forse il link è sbagliato o c'è un errore di battitura.
      </p>
      {/* Un link vero con l'aspetto di un pulsante: le classi "btn" di Bootstrap
          funzionano anche su un <a>, e per i lettori di schermo resta un link */}
      <Link to="/" className="btn btn-success btn-pill">
        Torna alla home
      </Link>
    </div>
  )
}

export default NotFound