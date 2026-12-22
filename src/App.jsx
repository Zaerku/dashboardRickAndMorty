import { useEffect, useState } from 'react'
import Characters from './Characters.jsx'
import Episodes from './Episodes.jsx'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const episodes = hash === '#episodios'

  return (
    <>
      <header>
        <h1>Rick and Morty Dashboard</h1>
        <nav>
          <a href="#personagens" aria-current={!episodes ? 'page' : undefined}>Personagens</a>
          <a href="#episodios" aria-current={episodes ? 'page' : undefined}>Episódios</a>
        </nav>
      </header>
      <main>{episodes ? <Episodes /> : <Characters />}</main>
    </>
  )
}
