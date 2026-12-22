import { useState } from 'react'
import { useApi } from './useApi.js'
import Results from './Results.jsx'

const STATUS = { Alive: 'Vivo', Dead: 'Morto', unknown: 'Desconhecido' }
const GENDER = { Female: 'Feminino', Male: 'Masculino', Genderless: 'Sem gênero', unknown: 'Desconhecido' }
const place = (p) => (!p?.name || p.name === 'unknown' ? 'Desconhecida' : p.name)

export default function Characters() {
  const [filters, setFilters] = useState({ name: '', status: '', gender: '' })
  const [page, setPage] = useState(1)
  const api = useApi('character', { ...filters, page })
  const change = (e) => { setFilters({ ...filters, [e.target.name]: e.target.value }); setPage(1) }
  const select = (name, label, options) => (
    <label>{label}
      <select name={name} value={filters[name]} onChange={change}>
        <option value="">Todos</option>
        {Object.entries(options).map(([v, t]) => <option key={v} value={v.toLowerCase()}>{t}</option>)}
      </select>
    </label>
  )

  return (
    <section>
      <div className="filters">
        <label>Nome<input type="search" name="name" value={filters.name} onChange={change} placeholder="Ex.: Rick" /></label>
        {select('status', 'Status', STATUS)}
        {select('gender', 'Gênero', GENDER)}
      </div>
      <Results api={api} page={page} setPage={setPage}>
        {(items) => (
          <ul className="grid">
            {items.map((c) => (
              <li key={c.id} className="card">
                <img src={c.image} alt={c.name} loading="lazy" />
                <div>
                  <h2>{c.name}</h2>
                  <p className={`status ${c.status.toLowerCase()}`}>{STATUS[c.status]}</p>
                  <dl>
                    <dt>Espécie</dt><dd>{c.species}</dd>
                    <dt>Gênero</dt><dd>{GENDER[c.gender]}</dd>
                    <dt>Origem</dt><dd>{place(c.origin)}</dd>
                    <dt>Localização</dt><dd>{place(c.location)}</dd>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Results>
    </section>
  )
}
