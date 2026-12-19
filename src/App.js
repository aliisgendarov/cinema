import React from 'react'
import './App.css'
import Navi from './components/Navi/Navi'
import ProductList from './components/ProductList/ProductList'
import ReviewList from './components/ReviewList/ReviewList'

export default function App() {
  const movies = [
    {
      id: 1,
      name: 'The Shawshank Redemption',
      genre: 'Drama',
      rejissor: 'Frank Darabont',
      imdb: 9.3,
      finance: '$28 M',
      description: 'A banker named Andy is wrongly sent to prison, where he never loses hope and slowly finds his way to freedom.',
      img: '/images/ShawshankRedemptionMoviePoster.jpg',
    },
    {
      id: 2,
      name: 'The Godfather',
      genre: 'Crime, Drama',
      rejissor: 'Francis Ford Coppola',
      imdb: 9.2,
      finance: '$250 M',
      description: 'The aging head of a powerful mafia family, Vito Corleone, hands his empire over to his youngest son, Michael.',
      img: '/images/Godfather_ver1.jpg',
    },
    {
      id: 3,
      name: 'The Dark Knight',
      genre: 'Action, Crime',
      rejissor: 'Christopher Nolan',
      imdb: 9.0,
      finance: '$1 B',
      description: 'Batman faces the Joker, a criminal mastermind who wants to plunge Gotham City into chaos.',
      img: '/images/The_Dark_Knight.jpg',
    },
    {
      id: 4,
      name: 'Pulp Fiction',
      genre: 'Crime, Drama',
      rejissor: 'Quentin Tarantino',
      imdb: 8.9,
      finance: '$213 M',
      description: 'The stories of several criminals in Los Angeles intertwine in unexpected ways.',
      img: '/images/Pulp_Fiction_(1994)_poster.jpg',
    },
    {
      id: 5,
      name: 'Inception',
      genre: 'Sci-Fi, Thriller',
      rejissor: 'Christopher Nolan',
      imdb: 8.8,
      finance: '$839 M',
      description: 'A thief who steals secrets by entering people\'s dreams is given the task of planting an idea in a target\'s mind.',
      img: '/images/Inception_(2010)_theatrical_poster.jpg',
    },
    {
      id: 6,
      name: 'Interstellar',
      genre: 'Sci-Fi, Adventure',
      rejissor: 'Christopher Nolan',
      imdb: 8.7,
      finance: '$773 M',
      description: 'A team of astronauts travels through a wormhole in search of a new home for humanity.',
      img: '/images/Interstellar_film_poster.jpg',
    },
  ]

  const feedbacks = [
    'Very comfortable seats and an excellent sound system, I come here every week!',
    'The staff is friendly and the prices are reasonable.',
    'The screen is huge and the picture quality is great.',
    'The popcorn is a bit pricey, but the overall experience was amazing.',
  ]

  return (
    <section>
      <Navi />
      <ProductList movies={movies} />
      <ReviewList feedbacks={feedbacks} />
    </section>
  )
}
