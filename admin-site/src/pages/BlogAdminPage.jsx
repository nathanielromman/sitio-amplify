import { useEffect, useState } from 'react'
import { DataStore } from 'aws-amplify'
import { Blog } from '../models'

function BlogAdminPage() {
  const [blogs, setBlogs] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editingBlog, setEditingBlog] = useState(null)

  const loadBlogs = async () => {
    const items = await DataStore.query(Blog)
    setBlogs(items)
  }

  useEffect(() => {
    loadBlogs()
  }, [])

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault()
    if (editingBlog) {
      await DataStore.save(
        Blog.copyOf(editingBlog, updated => {
          updated.title = title
          updated.content = content
        })
      )
    } else {
      await DataStore.save(
        new Blog({
          title,
          content,
          createdAt: new Date().toISOString(),
        })
      )
    }
    setTitle('')
    setContent('')
    setEditingBlog(null)
    await loadBlogs()
  }

  const handleEdit = (blog) => {
    setEditingBlog(blog)
    setTitle(blog.title)
    setContent(blog.content)
  }

  const handleDelete = async (blog) => {
    await DataStore.delete(blog)
    await loadBlogs()
  }

  return (
    <div>
      <h2>Blogs</h2>

      <form className="mb-4" onSubmit={handleCreateOrUpdate}>
        <div className="mb-3">
          <label className="form-label">Título</label>
          <input
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Contenido</label>
          <textarea
            className="form-control"
            rows="4"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>
        </div>
        <button className="btn btn-success" type="submit">
          {editingBlog ? 'Actualizar' : 'Crear'}
        </button>
        {editingBlog && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => {
              setEditingBlog(null)
              setTitle('')
              setContent('')
            }}
          >
            Cancelar
          </button>
        )}
      </form>

      <table className="table table-dark table-striped">
        <thead>
          <tr>
            <th>Título</th>
            <th>Contenido</th>
            <th>Fecha</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {blogs.map((blog) => (
            <tr key={blog.id}>
              <td>{blog.title}</td>
              <td style={{ maxWidth: '300px' }}>{blog.content}</td>
              <td>{blog.createdAt && new Date(blog.createdAt).toLocaleString()}</td>
              <td>
                <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(blog)}>
                  Editar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(blog)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
          {blogs.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">
                No hay blogs aún.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default BlogAdminPage
