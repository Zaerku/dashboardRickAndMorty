export default function Results({ api, page, setPage, children }) {
  if (api.loading) return <p className="notice" role="status">Carregando…</p>
  if (api.error) return (
    <div className="notice error" role="alert">
      <p>{api.error}</p>
      <button onClick={api.retry}>Tentar novamente</button>
    </div>
  )
  if (!api.items.length) return <p className="notice">Nenhum resultado. Altere a busca ou os filtros.</p>
  return (
    <>
      {children(api.items)}
      <nav className="pager" aria-label="Paginação">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Anterior</button>
        <span>Página {page} de {api.pages}</span>
        <button disabled={page >= api.pages} onClick={() => setPage(page + 1)}>Próxima</button>
      </nav>
    </>
  )
}
