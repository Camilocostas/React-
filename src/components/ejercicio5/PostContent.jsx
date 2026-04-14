// Recibe titulo y texto como props
function PostContent({ titulo, texto }) {
  return (
    <div className="post-content">
      <h2>{titulo}</h2>
      <p>{texto}</p>
    </div>
  )
}

export default PostContent