import { useState } from 'react'
import { useApi } from './useApi.js'
import Results from './Results.jsx'

// "S01E05" -> temporada 1, episódio 5
const parseCode = (code) => code.match(/S(\d+)E(\d+)/).slice(1).map(Number)
// A API envia a data em inglês, ex.: "December 2, 2013"
const formatDate = (text) => new Date(text).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })

export default function Episodes() {
  const [name, setName] = useState('')
  const [season, setSeason] = useState('')
  const [page, setPage] = useState(1)
  const api = useApi('episode', { name, episode: season, page })

  return (
    <section>
      <div className="filters">
        <label>Nome<input type="search" value={name} placeholder="Ex.: Pilot" onChange={(e) => { setName(e.target.value); setPage(1) }} /></label>
        <label>Código ou temporada<input type="search" value={season} placeholder="Ex.: S01 ou S02E03" onChange={(e) => { setSeason(e.target.value); setPage(1) }} /></label>
      </div>
      <Results api={api} page={page} setPage={setPage}>
        {(items) => (
          <ul className="list">
            {items.map((ep) => {
              const [s, n] = parseCode(ep.episode)
              return (
                <li key={ep.id}>
                  <strong>{ep.episode}</strong>
                  <div><h2>{ep.name}</h2><p>Temporada {s}, episódio {n}</p></div>
                  <span>{formatDate(ep.air_date)}</span>
                </li>
              )
            })}
          </ul>
        )}
      </Results>
    </section>
  )
}
