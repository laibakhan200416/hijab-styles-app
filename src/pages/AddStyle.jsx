import { useState } from 'react'
import { db } from '../firebase'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import useAuth from '../hooks/useAuth'
import { Navigate, useNavigate } from 'react-router-dom'
import UploadImage from '../components/UploadImage'

export default function AddStyle() {
  const { user, loading } = useAuth()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  if (!loading && !user) return <Navigate to="/login" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !description.trim() || !image.trim()) return alert('Fill all fields')
    try {
      setSubmitting(true)
      await addDoc(collection(db, 'hijabStyles'), {
        name: name.trim(),
        description: description.trim(),
        image: image.trim(),
        createdAt: serverTimestamp(),
        avgRating: 0,
        reviewCount: 0,
      })
      navigate('/')
    } catch (e) {
      alert(e.message)
    } finally { setSubmitting(false) }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Add Hijab Style</h1>
      <UploadImage onUploaded={setImage} />
      {image && (
        <div className="card">
          <div className="label mb-1">Preview</div>
          <img src={image} alt="preview" className="w-full h-60 object-cover rounded-xl" />
        </div>
      )}
      <form onSubmit={handleSubmit} className="card space-y-3">
        <div>
          <label className="label">Name</label>
          <input className="input" value={name} onChange={(e)=>setName(e.target.value)} />
        </div>
        <div>
          <label className="label">Description</label>
          <textarea className="input min-h-[100px]" value={description} onChange={(e)=>setDescription(e.target.value)} />
        </div>
        <div>
          <label className="label">Image URL</label>
          <input className="input" value={image} onChange={(e)=>setImage(e.target.value)} placeholder="Paste Cloudinary URL or any image URL" />
        </div>
        <button className="btn-primary w-full" disabled={submitting}>{submitting ? 'Saving…' : 'Create Style'}</button>
      </form>
    </div>
  )
}
