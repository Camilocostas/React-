import DateBlock from './DateBlock'
import PostContent from './PostContent'

function Post() {
  return (
    <div className="post">
      <DateBlock numero="23" dia="Friday" />
      <PostContent
        titulo="Title of First Post"
        texto="This is the text of my first post"
      />
    </div>
  )
}

export default Post