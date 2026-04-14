function SubNav() {
  return (
    <nav className="sub-nav">
      {/* Cada item es un span con su clase */}
      <span className="sub-nav-item home">⌂ Home</span>
      <span className="sub-nav-item">+ New Workout</span>
      <span className="sub-nav-item">+ New Exercise</span>
    </nav>
  )
}

export default SubNav