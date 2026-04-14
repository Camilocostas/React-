// Datos de noticias y enlaces
const noticias = [
  { id: 1, fecha: 'dd/mm/aaaa', texto: 'Lorem ipsum dolor sit amet' },
  { id: 2, fecha: 'dd/mm/aaaa', texto: 'Consectetuer adipiscing elit' },
  { id: 3, fecha: 'dd/mm/aaaa', texto: 'Donec molestie nunc eu sapien' },
]

const enlaces = ['Proin placerat', 'Nulla in felis', 'Nam luctus']

const publicidad = [
  'Etiam fermentum, nisl tincidunt blandit interdum.',
  'Duis porta placerat arcu.',
]

function SidebarIzq() {
  return (
    <aside className="sidebar-izq">

      <h3>Noticias</h3>
      {noticias.map((n) => (
        <span key={n.id}>
          <span className="sidebar-izq-fecha">{n.fecha}</span>
          <span className="sidebar-izq-link">{n.texto}</span>
        </span>
      ))}

      <h3 style={{ marginTop: '12px' }}>Enlaces relacionados</h3>
      {enlaces.map((e) => (
        <span key={e} className="sidebar-izq-link">{e}</span>
      ))}

      <div className="sidebar-publicidad">Publicidad</div>
      {publicidad.map((p) => (
        <p key={p} style={{ fontSize: '11px', color: '#555', marginBottom: '6px' }}>
          {p}
        </p>
      ))}

    </aside>
  )
}

export default SidebarIzq