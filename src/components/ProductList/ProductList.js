import React from 'react'
import Product from '../Product/Product'
import './ProductList.css'

export default function ProductList({ movies }) {
  return (
    <div className="product-list">
      {movies.map((movie) => ( <Product key={movie.id} movie={movie} /> ))}
    </div>
  )
}
