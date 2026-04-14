function TableHeader() {
  return (
    // tr = table row, th = table header cell
    <tr className="tabla-header">
      <th>Date Posted</th>
      <th>Title</th>
      <th>Category</th>
      <th></th>  {/* columna vacía para el botón eliminar */}
    </tr>
  )
}

export default TableHeader