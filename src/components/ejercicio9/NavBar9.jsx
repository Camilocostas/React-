// Items del menú definidos como array — más fácil de mantener
const items = ['Lorem', 'Ipsum', 'Dolor', 'Sit', 'Amet']

function Navbar9() {
  return (
    <nav className="navbar9">
      {items.map((item) => (
        <span key={item} className="navbar9-item">
          {item}
        </span>
      ))}
    </nav>
  )
}

export default Navbar9