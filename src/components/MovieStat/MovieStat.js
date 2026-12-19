import React from 'react'
import './MovieStat.css'

export default function MovieStat({ imdb, finance }) {
  return (
    <div className="movie-stat">
      <div className="stat-circle">
        <span className="stat-label">IMDb</span>
        <span className="stat-value">{imdb}</span>
      </div>
      <div className="stat-finance">
        <span className="stat-label">Finance</span>
        <span className="stat-money">{finance}</span>
      </div>
    </div>
  )
}
