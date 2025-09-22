"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, User, Calendar, MessageSquare } from "lucide-react"
import { addDoc, collection, getDocs, Timestamp } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { toast } from "react-toastify"

export function ReviewsSection() {
  const [reviews, setReviews] = useState<any[]>([])
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    review: "",
  })

  // Fetch reviews from Firestore
  useEffect(() => {
    async function fetchReviews() {
      try {
        const snapshot = await getDocs(collection(db, "reviews"))
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        setReviews(data)
      } catch (error) {
        
        toast.error("Failed to fetch reviews")
      }
    }
    fetchReviews()
  }, [])

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await addDoc(collection(db, "reviews"), {
        name: newReview.name,
        rating: newReview.rating,
        review: newReview.review,
        date: new Date().toISOString(),
        verified: false,
        submitedAt: Timestamp.now(),
      })
      toast.success("Review Submitted")
      setNewReview({ name: "", rating: 0, review: "" })
      setShowReviewForm(false)
      // Refetch reviews
      const snapshot = await getDocs(collection(db, "reviews"))
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      setReviews(data)
    } catch (error) {
      toast.error("Review Not Submitted")
      console.log("ERRPR:",error)
    }
  }

  const renderStars = (rating: number, interactive = false, onRatingChange?: (rating: number) => void) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-5 h-5 ${
            star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
          onClick={interactive && onRatingChange ? () => onRatingChange(star) : undefined}
        />
      ))}
    </div>
  )

  const averageRating =
    reviews.length > 0 ? reviews.reduce((sum, review) => sum + (review.rating || 0), 0) / reviews.length : 0

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
            Customer <span className="text-orange-600">Reviews</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
            See what our guests are saying about their dining experience
          </p>
        </div>

        {/* Review Stats */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-4 bg-gray-50 rounded-lg p-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600">{averageRating.toFixed(1)}</div>
              <div className="flex justify-center mb-2">{renderStars(Math.round(averageRating))}</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="w-px h-16 bg-gray-300" />
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">{reviews.length}</div>
              <div className="text-sm text-gray-600">Total Reviews</div>
            </div>
          </div>
        </div>

        {/* Add Review Button */}
        <div className="text-center mb-12">
          <Button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="bg-orange-600 hover:bg-orange-700 text-white"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Write a Review
          </Button>
        </div>

        {/* Review Form */}
        {showReviewForm && (
          <Card className="mb-12 shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Share Your Experience</h3>
              <form onSubmit={handleSubmitReview} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                  <Input
                    type="text"
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    required
                    className="h-12"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  {renderStars(newReview.rating, true, (rating) => setNewReview({ ...newReview, rating }))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                  <textarea
                    value={newReview.review}
                    onChange={(e) => setNewReview({ ...newReview, review: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Tell us about your dining experience..."
                  />
                </div>

                <div className="flex gap-4">
                  <Button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white">
                    Submit Review
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowReviewForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card key={review.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-gray-900">{review.name}</h4>
                        {review.verified && (
                          <Badge className="bg-green-100 text-green-800 text-xs hover:bg-green-100">Verified</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-3 h-3" />
                        {review.date ? new Date(review.date).toLocaleDateString() : ""}
                      </div>
                    </div>
                  </div>
                  {renderStars(review.rating)}
                </div>

                <p className="text-gray-700 leading-relaxed">{review.review}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
