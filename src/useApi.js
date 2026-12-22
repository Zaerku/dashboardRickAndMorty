import { useEffect, useState } from 'react'

const BASE = 'https://rickandmortyapi.com/api'

// Busca uma página de um recurso, com filtros. A API responde 404 quando não há resultados.
export function useApi(resource, params) {
  const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString()
  const url = `${BASE}/${resource}?${query}`
  const [attempt, setAttempt] = useState(0)
  const key = `${url}#${attempt}`
  const [state, setState] = useState({})

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(url, { signal: controller.signal })
        if (res.status === 404) return setState({ key, items: [], pages: 0 })
        if (res.status === 429) throw new Error('Muitas requisições. Aguarde alguns segundos.')
        if (!res.ok) throw new Error(`A API respondeu com erro ${res.status}.`)
        const data = await res.json()
        setState({ key, items: data.results, pages: data.info.pages })
      } catch (e) {
        if (e.name === 'AbortError') return
        setState({ key, error: e instanceof TypeError ? 'Sem conexão com a API. Verifique sua internet.' : e.message })
      }
    }, 300) // espera o usuário parar de digitar
    return () => { clearTimeout(timer); controller.abort() }
  }, [url, key])

  const loading = state.key !== key
  return { ...state, loading, retry: () => setAttempt((a) => a + 1) }
}
