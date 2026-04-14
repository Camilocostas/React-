import Article from './Article'

// Datos de los artículos
const articulos = [
  {
    id: 1,
    titulo: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit',
    texto: 'Nullam est lacus, suscipit ut dapibus quis, condimentum ac risus. Vivamus vestibulum, ipsum sollicitudin faucibus pharetra, dolor metus fringilla dui, vel aliquet pede diam tempor tortor.',
  },
  {
    id: 2,
    titulo: 'Vivamus lobortis turpis ac ante fringilla faucibus',
    texto: 'Quisque eget ipsum. Donec commodo, turpis vel venenatis sollicitudin, quam ante convallis justo, sed eleifend justo lectus quis sapien. Ut consequat libero eget est.',
  },
]

function ArticleList() {
  return (
    <div className="article-list">
      {articulos.map((articulo) => (
        <Article
          key={articulo.id}
          titulo={articulo.titulo}
          texto={articulo.texto}
        />
      ))}
    </div>
  )
}

export default ArticleList