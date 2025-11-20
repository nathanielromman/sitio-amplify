// public-site/src/pages/GalleryPage.jsx
import { useEffect, useState } from 'react'
import { Storage } from 'aws-amplify'

function GalleryPage() {
  const [photos, setPhotos] = useState([])

  useEffect(() => {
    const loadPhotos = async () => {
      const result = await Storage.list('', { level: 'public' }) // lista en el root público
      const signedPhotos = await Promise.all(
        result.results.map(async (item) => {
          const url = await Storage.get(item.key, { level: 'public' })
          return { key: item.key, url }
        })
      )
      setPhotos(signedPhotos)
    }
    loadPhotos()
  }, [])

  return (
    <div>
      <h1>Galería</h1>
      <div className="row">
        {photos.map((photo) => (
          <div className="col-md-3 mb-3" key={photo.key}>
            <div className="card">
              <img src={photo.url} className="card-img-top" alt={photo.key} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GalleryPage
