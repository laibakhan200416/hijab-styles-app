import { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { db } from '../firebase'
import {
  doc, getDoc, collection, addDoc, serverTimestamp,
  query, orderBy, onSnapshot, updateDoc, deleteDoc
} from 'firebase/firestore'
import useAuth from '../hooks/useAuth'
import ReviewForm from '../components/ReviewForm'
import StarRating from '../components/StarRating'

export default function StyleDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const [style, setStyle] = useState(null)
  const [reviews, setReviews] = useState([])
  const [posting, setPosting] = useState(false)

  useEffect(() => {
    (async () => {
      const snap = await getDoc(doc(db, 'hijabStyles', id))
      setStyle(snap.exists() ? { id: snap.id, ...snap.data() } : null)
    })()
  }, [id])

  useEffect(() => {
    const q = query(collection(db, `hijabStyles/${id}/reviews`), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, (snap) => {
      setReviews(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    })
    return () => unsub()
  }, [id])

  const avg = useMemo(() => {
    if (!reviews.length) return 0
    const sum = reviews.reduce((a, b) => a + (b.rating || 0), 0)
    return sum / reviews.length
  }, [reviews])

  const submitReview = async ({ text, rating }) => {
    if (!user) return Promise.resolve()
    try {
      setPosting(true)
      await addDoc(collection(db, `hijabStyles/${id}/reviews`), {
        userId: user.uid,
        userName: user.displayName || user.email,
        text,
        rating,
        createdAt: serverTimestamp(),
      })
    } finally { setPosting(false) }
  }

  const canEdit = (r) => user && r.userId === user.uid

  const updateReview = async (rid, text, rating) => {
    await updateDoc(doc(db, `hijabStyles/${id}/reviews`, rid), { text, rating })
  }

  const deleteReview = async (rid) => {
    if (!confirm('Delete this review?')) return
    await deleteDoc(doc(db, `hijabStyles/${id}/reviews`, rid))
  }

  if (!style) return <div>Loading…</div>

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 card">
        <img src={style.image} alt={style.name} className="w-full h-72 object-cover rounded-xl" />
        <h1 className="mt-4 text-2xl font-bold">{style.name}</h1>
        <p className="text-gray-700 mt-2">{style.description}</p>
        <div className="mt-2 text-sm">⭐ {avg.toFixed(1)} ({reviews.length})</div>
      </div>
      <div className="space-y-4">
        {user ? (
          <ReviewForm onSubmit={submitReview} loading={posting} />
        ) : (
          <div className="card">
            <p className="mb-2">Login to add a review.</p>
            <Link to="/login" className="btn-primary w-full">Go to Login</Link>
          </div>
        )}

        <div className="card">
          <h3 className="font-semibold mb-3">Reviews</h3>
          <ul className="space-y-4">
            {reviews.map((r) => (
              <li key={r.id} className="border-b last:border-0 pb-4">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{r.userName}</div>
                  <StarRating value={r.rating} readOnly />
                </div>
                <p className="text-gray-700 mt-1 whitespace-pre-wrap">{r.text}</p>
                {canEdit(r) && (
                  <div className="mt-2 flex gap-2">
                    <button className="btn-ghost" onClick={() => {
                      const text = prompt('Edit your review text', r.text) || r.text
                      const rating = Number(prompt('Edit rating (1-5)', r.rating) || r.rating)
                      updateReview(r.id, text, rating)
                    }}>Edit</button>
                    <button className="btn-ghost" onClick={() => deleteReview(r.id)}>Delete</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
