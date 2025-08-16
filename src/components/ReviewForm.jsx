import { useState } from 'react'
import StarRating from './StarRating'

export default function ReviewForm({ onSubmit, loading }) {
  const [text, setText] = useState('')
  const [rating, setRating] = useState(0)

  const submit = (e) => {
    e.preventDefault()
    if (!rating) return alert('Please select a rating (1-5).')
    if (!text.trim()) return alert('Please write a short review.')
    onSubmit({ text: text.trim(), rating })
      .then(() => {
        setText('')
        setRating(0)
      })
  }

  return (
    <form onSubmit={submit} className="card space-y-3">
      <div>
        <div className="label mb-1">Your Rating</div>
        <StarRating value={rating} onChange={setRating} />
      </div>
      <div>
        <div className="label mb-1">Your Review</div>
        <textarea
          className="input min-h-[100px]"
          placeholder="Share your thoughts…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <button disabled={loading} className="btn-primary w-full">
        {loading ? 'Posting…' : 'Post Review'}
      </button>
    </form>
  )
}
