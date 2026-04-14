function Sidebar() {
  return (
    <aside className="sidebar">
      {/* aside es el elemento HTML semántico para contenido lateral */}

      <div className="sidebar-marca">
        <span>Asset</span> Management
      </div>

      {/* Lista de items de navegación */}
      <div className="sidebar-item activo">⊙ Dashboard</div>
      <div className="sidebar-item">⊙ Hardware</div>
      <div className="sidebar-item">⊙ Software</div>
      <div className="sidebar-item">⊙ Issued Licenses</div>
      <div className="sidebar-item">
        ⊙ Requests <span className="badge">10 New</span>
      </div>
      <div className="sidebar-item">⊙ About</div>
    </aside>
  )
}

export default Sidebar