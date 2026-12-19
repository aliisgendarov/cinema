import React from 'react'
import './Review.css'

export default function Review({ feedback }) {
  return (
    <div className="review">
      <span className="review-icon">💬 </span>
      <p className="review-text">{feedback}</p>
    </div>
  )
}
