function Dropdown() {
  return (
    // position:absolute hace que flote sobre el contenido
    // se posiciona relativo al .navbar-item que tiene position:relative
    <div className="dropdown">
      <div className="dropdown-item">Family</div>
      <div className="dropdown-item">Vacations</div>
    </div>
  )
}

export default Dropdown