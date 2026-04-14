const destacados = [
  {
    id: 1,
    titulo: 'Phasellus blandit',
    texto: 'Praesent sodales imperdiet augue. Mauris lorem felis, semper eu, tincidunt eu, sollicitudin eget, sem.',
  },
  {
    id: 2,
    titulo: 'Nullam vel turpis',
    texto: 'Donec commodo, turpis vel venenatis sollicitudin, quam ante convallis justo, sed eleifend justo.',
  },
]

function SidebarDer() {
  return (
    <aside className="sidebar-der">
      {destacados.map((d) => (
        <div key={d.id}>
          <div className="sidebar-der-item">{d.titulo}</div>
          <p className="sidebar-der-texto">{d.texto}</p>
          <span className="sidebar-der-leer">Seguir leyendo...</span>
        </div>
      ))}
    </aside>
  )
}

export default SidebarDer