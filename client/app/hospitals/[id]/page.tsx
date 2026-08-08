'use client'
import ReviewSummary from '../../components/ReviewSummary'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import Link from 'next/link'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://medcompare-api-k498.onrender.com'

export default function HospitalDetailPage() {
  const params = useParams()
  const id = params?.id as string
  const [hospital, setHospital] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuthStore()
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' })
  const [reviewMsg, setReviewMsg] = useState('')
  const [reviews, setReviews] = useState<any[]>([])
  const [reviewsLoading, setReviewsLoading] = useState(false)

  useEffect(() => {
    if (!id) return
    fetch(`${API}/api/hospitals/${id}`)
      .then(res => res.json())
      .then(data => setHospital(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [id])

  const fetchReviews = () => {
    if (!id) return
    setReviewsLoading(true)
    fetch(`${API}/api/hospitals/${id}/reviews`)
      .then(res => res.json())
      .then(data => { if (Array.isArray(data)) setReviews(data) })
      .catch(console.error)
      .finally(() => setReviewsLoading(false))
  }

  useEffect(() => {
    if (id) fetchReviews()
  }, [id])

  const submitReview = async () => {
    try {
      const token = localStorage.getItem('auth-storage')
        ? JSON.parse(localStorage.getItem('auth-storage')!).state.token
        : ''
      const res = await fetch(`${API}/api/hospitals/${id}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(reviewForm)
      })
      if (!res.ok) {
        const err = await res.json()
        setReviewMsg(err.message || 'Failed to submit review.')
        return
      }
      setReviewMsg('Review submitted! Thank you.')
      setReviewForm({ rating: 5, comment: '' })
      fetchReviews() // refresh reviews after submit
    } catch {
      setReviewMsg('Failed to submit review.')
    }
  }

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="animate-pulse space-y-4">
        <div className="bg-gray-100 rounded-2xl h-36" />
        <div className="bg-gray-100 rounded-2xl h-20" />
        <div className="bg-gray-100 rounded-2xl h-20" />
      </div>
    </div>
  )

  if (!hospital || hospital.message === 'Not found') return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-center">
      <div className="text-4xl mb-3">🏥</div>
      <p className="text-red-500 font-medium">Hospital not found</p>
      <Link href="/hospitals" className="text-blue-600 text-sm mt-2 inline-block">
        ← Back to hospitals
      </Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Hospital Info Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6 shadow-sm">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 pr-4">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{hospital.name}</h1>
                {hospital.isVerified && (
                  <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-100 font-medium">
                    ✓ Verified
                  </span>
                )}
              </div>
              <p className="text-gray-500 mt-1 flex items-center gap-1">
                <span>📍</span> {hospital.address?.street}, {hospital.address?.city}
              </p>
              <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                <span>📞</span> {hospital.phone}
              </p>
              <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                <span>🕐</span> Open: {hospital.openTime} – {hospital.closeTime}
              </p>
            </div>
            <div className="text-center bg-amber-50 border border-amber-100 rounded-2xl px-5 py-3 flex-shrink-0">
              <div className="text-2xl font-bold text-amber-600">⭐ {hospital.rating}</div>
              <div className="text-xs text-amber-500 mt-0.5">{hospital.totalReviews} reviews</div>
            </div>
          </div>
        </div>

        {/* Available Tests */}
        <h2 className="text-lg font-bold text-gray-900 mb-3">Available Tests</h2>
        <div className="space-y-3 mb-8">
          {hospital.tests?.length > 0 ? (
            hospital.tests.map((test: any) => (
              <div key={test._id}
                className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between hover:border-blue-200 hover:shadow-sm transition-all">
                <div>
                  <div className="font-semibold text-gray-900">{test.name}</div>
                  <div className="text-sm text-gray-500 mt-0.5">
                    ⏱ {test.duration}
                    {test.description && (
                      <span className="ml-2 text-gray-400">· {test.description}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="text-xl font-bold text-blue-600">₹{test.price}</div>
                  <Link
                    href={`/book/${hospital._id}?test=${encodeURIComponent(test.name)}&price=${test.price}`}
                    className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">
                    Book →
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="text-gray-400 text-sm bg-white border rounded-2xl p-6 text-center">
              No tests listed for this hospital
            </div>
          )}
        </div>

        {/* AI Review Summary */}
        <ReviewSummary
          hospitalId={id}
          reviewCount={hospital.totalReviews || 0}
        />

        {/* Reviews Section */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Patient Reviews
            <span className="ml-2 text-sm font-normal text-gray-400">
              ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
            </span>
          </h2>

          {reviewsLoading ? (
            <div className="space-y-3">
              {[1,2].map(i => (
                <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 animate-pulse">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 bg-gray-100 rounded-full" />
                    <div className="h-4 bg-gray-100 rounded w-28" />
                    <div className="h-4 bg-gray-100 rounded w-20 ml-auto" />
                  </div>
                  <div className="h-3 bg-gray-100 rounded w-full mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-3/4" />
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center">
              <div className="text-4xl mb-3">💬</div>
              <p className="font-medium text-gray-700 mb-1">No reviews yet</p>
              <p className="text-sm text-gray-400">Be the first to share your experience</p>
            </div>
          ) : (
            <div className="space-y-3">
              {reviews.map((r: any) => (
                <div key={r._id}
                  className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-sm transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm flex-shrink-0">
                        {r.user?.name?.[0]?.toUpperCase() || 'P'}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-gray-800">
                          {r.user?.name || 'Patient'}
                        </div>
                        <div className="text-xs text-gray-400">
                          {new Date(r.createdAt).toLocaleDateString('en-IN', {
                            year: 'numeric', month: 'long', day: 'numeric'
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 border border-amber-100 rounded-xl px-3 py-1">
                      <span className="text-amber-400 text-sm">
                        {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                      </span>
                      <span className="text-xs font-semibold text-amber-700 ml-1">
                        {r.rating}/5
                      </span>
                    </div>
                  </div>
                  {r.comment && (
                    <p className="text-sm text-gray-600 leading-relaxed pl-12">
                      "{r.comment}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Leave a Review */}
        {user ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Leave a Review</h2>

            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Your Rating
              </label>
              <div className="flex gap-2">
                {[1,2,3,4,5].map(n => (
                  <button
                    key={n}
                    onClick={() => setReviewForm({...reviewForm, rating: n})}
                    className={`text-2xl transition-transform hover:scale-110 ${
                      n <= reviewForm.rating ? 'text-amber-400' : 'text-gray-200'
                    }`}>
                    ★
                  </button>
                ))}
                <span className="text-sm text-gray-500 self-center ml-1">
                  {reviewForm.rating}/5
                </span>
              </div>
            </div>

            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Your Experience
              </label>
              <textarea
                value={reviewForm.comment}
                onChange={e => setReviewForm({...reviewForm, comment: e.target.value})}
                placeholder="Share details about the facilities, staff, waiting time, report quality..."
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm resize-none h-28 focus:outline-none focus:border-blue-500 text-gray-800 placeholder-gray-400"
              />
            </div>

            <button
              onClick={submitReview}
              className="bg-blue-600 text-white px-8 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">
              Submit Review
            </button>

            {reviewMsg && (
              <p className={`text-sm mt-3 font-medium ${
                reviewMsg.includes('Thank') ? 'text-green-600' : 'text-red-500'
              }`}>
                {reviewMsg}
              </p>
            )}
          </div>
        ) : (
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center">
            <p className="text-blue-700 text-sm font-medium mb-3">
              Login to leave a review for this hospital
            </p>
            <Link href="/auth/login"
              className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 inline-block">
              Login to Review
            </Link>
          </div>
        )}

      </div>
    </div>
  )
}