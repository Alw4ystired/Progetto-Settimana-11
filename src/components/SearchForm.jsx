import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { Form, InputGroup, Button } from 'react-bootstrap'

const MIN_LENGTH = 3

// "className" permette a chi lo usa di aggiungere classi (es. nella barra mobile)
function SearchForm({ className = '' }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // Input controllato: il valore vive nello stato di React, parte dal "q" dell'indirizzo, così dopo un refresh su /search il testo resta.
  const [text, setText] = useState(searchParams.get('q') ?? '')

  const query = text.trim()
  const isTooShort = query.length < MIN_LENGTH

  const handleSubmit = (event) => {
    event.preventDefault() // niente ricaricamento della pagina
    if (isTooShort) return
    // La ricerca vera la avvia la pagina dei risultati leggendo "q" dall'URL
    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <Form onSubmit={handleSubmit} role="search" className={`search-form ${className}`}>
      <InputGroup size="sm">
        <Form.Control
          type="search"
          placeholder={`Cerca (min. ${MIN_LENGTH} caratteri)`}
          aria-label="Cerca un brano"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <Button type="submit" variant="outline-light" disabled={isTooShort}>
          GO
        </Button>
      </InputGroup>
    </Form>
  )
}

export default SearchForm
