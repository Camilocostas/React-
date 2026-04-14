/*Este componente recibe dos props:
- imagenes: el array de todas las imágenes
- imagenActiva: la imagen actualmente seleccionada
- onSeleccionar: función para avisar al padre cuál se seleccionó
*/

function Miniaturas({ imagenes, imagenActiva, onSeleccionar }) {
    return (
    <div className="miniaturas">

      {/* .map() recorre el array y por cada imagen crea una miniatura */}
        {imagenes.map((imagen) => (

        <div
            key={imagen.id}

            className={`miniatura ${imagenActiva.id === imagen.id ? 'activa' : ''}`}

            style={{ backgroundColor: imagen.color }}

            onClick={() => onSeleccionar(imagen)}
        />
        ))}

    </div>
    )
}

export default Miniaturas