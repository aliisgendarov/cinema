import React from 'react'
import Review from '../Review/Review'
import './ReviewList.css'

export default function ReviewList({ feedbacks }) {
  return (
    <div className="review-list">
      <h2 className="review-title">Cinema Reviews</h2>
      {feedbacks.map((feedback, index) => ( <Review key={index} feedback={feedback} /> ))}
    </div>
  )
}
