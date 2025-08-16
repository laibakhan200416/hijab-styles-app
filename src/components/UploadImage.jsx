import { useState, useMemo } from 'react'

export default function UploadImage({ onUploaded }) {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const cloud = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
  const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

  const canUpload = useMemo(() => Boolean(cloud && preset), [cloud, preset])

  const upload = async (e) => {
    e.preventDefault()
    if (!canUpload) return alert('Cloudinary env vars missing. Fill .env to enable uploads.')
    if (!file) return alert('Please select an image')
    try {
      setLoading(true)
      const form = new FormData()
      form.append('file', file)
      form.append('upload_preset', preset)
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/upload`, {
        method: 'POST',
        body: form,
      })
      const data = await res.json()
      if (data.secure_url) {
        onUploaded(data.secure_url)
      } else {
        alert('Upload failed')
      }
    } catch (e) {
      alert(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={upload} className="card space-y-3">
      <div>
        <div className="label mb-1">Upload Image</div>
        {!canUpload && <p className="text-sm text-red-600">Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in .env to enable uploads.</p>}
        <input type="file" accept="image/*" onChange={(e)=>setFile(e.target.files?.[0]||null)} />
      </div>
      <button className="btn-ghost" disabled={loading || !canUpload}>{loading ? 'Uploading…' : 'Upload to Cloudinary'}</button>
    </form>
  )
}
