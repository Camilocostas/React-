import { useState } from 'react'
import Dropdown from './Dropdown'

function Navbar() {

  // Estado: controla si el dropdown está visible o no
  // false = oculto, true = visible
  const [mostrarDropdown, setMostrarDropdown] = useState(false)

  return (
    <nav className="navbar">
      <ul className="navbar-items">

        <li className="navbar-item">Home</li>

        <li
          className={`navbar-item ${mostrarDropdown ? 'activo' : ''}`}
          // onMouseEnter se dispara cuando el mouse ENTRA al elemento
          onMouseEnter={() => setMostrarDropdown(true)}
          // onMouseLeave se dispara cuando el mouse SALE del elemento
          onMouseLeave={() => setMostrarDropdown(false)}
        >
          Photos

          {/* Renderizado condicional — solo muestra el dropdown si mostrarDropdown es true */}
          {mostrarDropdown && <Dropdown />}
        </li>

        <li className="navbar-item">Videos</li>
        <li className="navbar-item">Contact</li>

      </ul>
    </nav>
  )
}

export default Navbar