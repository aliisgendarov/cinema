import React from 'react'
import MovieStat from '../MovieStat/MovieStat'
import './Product.css'

export default function Product({ movie }) {
  return (
    <div className="product">
      <img className="product-img" src={movie.img} alt={movie.name} />
      <div className="product-body">
        <h3 className="product-name">{movie.name}</h3>
        <p className="product-row"><b>Genre:</b> {movie.genre}</p>
        <p className="product-row"><b>Director:</b> {movie.rejissor}</p>
        <p className="product-desc">{movie.description}</p>
        <MovieStat imdb={movie.imdb} finance={movie.finance} />
      </div>
    </div>
  )
}
