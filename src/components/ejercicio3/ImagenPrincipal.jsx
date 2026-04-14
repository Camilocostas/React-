/* Este componente recibe "imagen" como prop
Una prop es un dato que el componente padre le pasa al hijo
Es como un parámetro de función — el hijo lo recibe y lo usa*/

function ImagenPrincipal({ imagen }) {
  // { imagen } es destructuring — extraemos la prop "imagen" del objeto props
  // Es equivalente a escribir: function ImagenPrincipal(props) { const imagen = props.imagen }

    return (
    <div
        className="imagen-principal"
        style={{ backgroundColor: imagen.color }}
    >
        {imagen.titulo}
      {/* Mostramos el título de la imagen activa */}
    </div>
    )
}

export default ImagenPrincipal