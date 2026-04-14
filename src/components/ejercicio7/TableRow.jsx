// Recibe un objeto "post" con fecha, titulo y categoria
function TableRow({ post }) {
  return (
    // td = table data cell
    <tr className="tabla-fila">
      <td>{post.fecha}</td>
      <td>{post.titulo}</td>
      <td>{post.categoria}</td>
      <td>
        <button className="btn-eliminar">🗑</button>
      </td>
    </tr>
  )
}

export default TableRow