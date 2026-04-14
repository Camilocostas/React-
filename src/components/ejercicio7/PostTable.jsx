import TableHeader from './TableHeader'
import TableRow from './TableRow'

// Array de posts — datos de ejemplo como en el diseño
const posts = [
  { id: 1, fecha: '1/5/2018', titulo: 'Post One',   categoria: 'Web Development' },
  { id: 2, fecha: '1/5/2018', titulo: 'Post Two',   categoria: 'Android Development' },
  { id: 3, fecha: '1/5/2018', titulo: 'Post Three', categoria: 'iOS Development' },
]

function PostTable() {
  return (
    <div className="post-table">
      <h2>Recent Posts</h2>

      {/* table es el elemento HTML semántico para tablas */}
      <table className="tabla">

        {/* thead agrupa las filas de encabezado */}
        <thead>
          <TableHeader />
        </thead>

        {/* tbody agrupa las filas de datos */}
        <tbody>
          {posts.map((post) => (
            // Por cada post del array creamos un TableRow
            // Le pasamos el objeto post completo como prop
            // key usa post.id — identificador único para React
            <TableRow key={post.id} post={post} />
          ))}
        </tbody>

      </table>
    </div>
  )
}

export default PostTable