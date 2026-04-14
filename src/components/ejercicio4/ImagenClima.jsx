// Recibe el tab activo y muestra su color y nombre
function ImagenClima({ tabActivo }) {
  return (
    <div
      className="imagen-clima"
      style={{ backgroundColor: tabActivo.color }}
      // El color cambia según qué tab esté activo
    >
      {tabActivo.nombre}
    </div>
  )
}

export default ImagenClima