// public-site/src/pages/BlogPage.jsx
import { useEffect, useState } from 'react'
import { DataStore } from 'aws-amplify'
import { Blog } from '../models'

function BlogPage() {
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    const fetchBlogs = async () => {
      const items = await DataStore.query(Blog)
      setBlogs(items)
    }
    fetchBlogs()
  }, [])

  return (
    <div>
      <h1>Blog</h1>
      {blogs.length === 0 && <p>No hay entradas todavía.</p>}
      {blogs.map((post) => (
        <div className="card mb-3" key={post.id}>
          <div className="card-body">
            <h5 className="card-title">{post.title}</h5>
            <p className="card-text">{post.content}</p>
            {post.createdAt && (
              <small className="text-muted">
                Publicado: {new Date(post.createdAt).toLocaleString()}
              </small>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default BlogPage
