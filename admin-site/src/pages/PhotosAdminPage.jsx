import { useEffect, useState } from 'react'
import { Storage } from 'aws-amplify'

function PhotosAdminPage() {
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)

  const loadPhotos = async () => {
    const res = await Storage.list('', { level: 'public' })
    const items = await Promise.all(
      res.results.map(async (item) => {
        const url = await Storage.get(item.key, { level: 'public' })
        return { key: item.key, url }
      })
    )
    setFiles(items)
  }

  useEffect(() => {
    loadPhotos()
  }, [])

  const handleUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    try {
      const fileName = `${Date.now()}-${file.name}`
      await Storage.put(fileName, file, {
        level: 'public',
        contentType: file.type,
      })
      await loadPhotos()
    } catch (err) {
      console.error('Error subiendo archivo', err)
    } finally {
      setUploading(false)
      e.target.value = null
    }
  }

  const handleDelete = async (key) => {
    try {
      await Storage.remove(key, { level: 'public' })
      await loadPhotos()
    } catch (err) {
      console.error('Error eliminando archivo', err)
    }
  }

  return (
    <div>
      <h2>Fotos</h2>

      <div className="mb-3">
        <label className="form-label">Subir nueva foto</label>
        <input
          type="file"
          className="form-control"
          accept="image/*"
          onChange={handleUpload}
          disabled={uploading}
        />
        {uploading && <small className="text-muted">Subiendo...</small>}
      </div>

      <div className="row">
        {files.map((file) => (
          <div className="col-md-3 mb-3" key={file.key}>
            <div className="card bg-dark text-light">
              <img src={file.url} className="card-img-top" alt={file.key} />
              <div className="card-body">
                <p className="card-text" style={{ fontSize: '0.8rem' }}>{file.key}</p>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(file.key)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
        {files.length === 0 && <p>No hay fotos subidas aún.</p>}
      </div>
    </div>
  )
}

export default PhotosAdminPage
