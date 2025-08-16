import { collection, getDocs, query, orderBy } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { Link } from 'react-router-dom'

export default function Home() {
  const [styles, setStyles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      const q = query(collection(db, 'hijabStyles'), orderBy('createdAt', 'asc'))
      const snap = await getDocs(q)
      const base = snap.docs.map((d) => ({ id: d.id, ...d.data(), avgRating: d.data().avgRating || 0, reviewCount: d.data().reviewCount || 0 }))
      setStyles(base)
      setLoading(false)
    })()
  }, [])

  if (loading) return <div>Loading gallery…</div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Hijab Styles</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {styles.map((s) => (
          <Link key={s.id} to={`/style/${s.id}`} className="card hover:shadow-lg transition">
            <img src={s.image} alt={s.name} className="w-full h-48 object-cover rounded-xl" />
            <div className="mt-3">
              <h3 className="font-semibold text-lg">{s.name}</h3>
              <p className="text-sm text-gray-600 line-clamp-2">{s.description}</p>
              <div className="mt-2 text-sm text-gray-700">⭐ {Number(s.avgRating || 0).toFixed(1)} ({s.reviewCount || 0})</div>
            </div>
          </Link>
        ))}
      </div>

      {styles.length === 0 && (
        <div className="mt-6 card">
          <p>No styles yet. Use the Add Style page to create some.</p>
        </div>
      )}
    </div>
  )
}
