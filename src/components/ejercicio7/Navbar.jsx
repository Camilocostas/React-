function Navbar() {
  return (
    <nav className="navbar7">
      <span className="navbar7-marca">Material Blog</span>

      <div className="navbar7-links">
        {/* Cada link tiene un ícono de texto y su etiqueta */}
        <span className="navbar7-link">⎋ Login</span>
        <span className="navbar7-link">⌂ Home</span>
        <span className="navbar7-link">⊞ Dashboard</span>
        <span className="navbar7-link">⎋ LogOut</span>
      </div>
    </nav>
  )
}

export default Navbar