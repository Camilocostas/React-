function ImagenClima({ tabActivo }) {
  return (
    <div className="imagen-clima">
      <img 
        src={tabActivo.imagen} 
        alt={tabActivo.nombre}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </div>
  )
}

export default ImagenClima