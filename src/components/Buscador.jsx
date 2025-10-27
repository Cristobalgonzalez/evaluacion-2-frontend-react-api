import { useState } from 'react'

function Buscador({ personajes, setPersonajesFiltrados }) {
  const [filtroActivo, setFiltroActivo] = useState('all')

  const handleFiltrar = (status) => {
    setFiltroActivo(status)
    if (status === 'all') {
      setPersonajesFiltrados(personajes)
    } else {
      setPersonajesFiltrados(personajes.filter(p => p.status.toLowerCase() === status))
    }
  }

  return (
    <div className="filter-wrapper">
      <div className="btn-group">
        <button type="button" className={filtroActivo === 'all' ? 'btn-filtro active' : 'btn-filtro'} onClick={() => handleFiltrar('all')}>Todos</button>
        <button type="button" className={filtroActivo === 'dead' ? 'btn-filtro active' : 'btn-filtro'} onClick={() => handleFiltrar('dead')}>Muertos</button>
        <button type="button" className={filtroActivo === 'alive' ? 'btn-filtro active' : 'btn-filtro'} onClick={() => handleFiltrar('alive')}>Vivos</button>
        <button type="button" className={filtroActivo === 'unknown' ? 'btn-filtro active' : 'btn-filtro'} onClick={() => handleFiltrar('unknown')}>Desconocidos</button>
      </div>
    </div>
  )
}

export default Buscador
