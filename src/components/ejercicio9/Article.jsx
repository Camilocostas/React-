// Componente reutilizable — recibe titulo y texto como props
function Article({ titulo, texto }) {
  return (
    <article className="article">
      {/* article es el elemento HTML semántico para contenido independiente */}

      <h2>{titulo}</h2>

      <div className="article-body">
        {/* Placeholder de imagen — en un proyecto real sería <img src={...} /> */}
        <div className="article-img">imagen</div>
        <p>{texto}</p>
      </div>

      <span className="article-leer">Seguir leyendo...</span>
    </article>
  )
}

export default Article