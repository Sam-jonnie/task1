import React from 'react'
import './cart.css'

export default function Cart({productName, spec, price, offer, displaySize, rating, battery}) {
  return (
    <div className="cart">
        <div className='container'>
        <h1 className=''>{productName}</h1>
        <ul>
            <li>Product name: {spec}</li>
            <li>Price: {price}</li>
            <li>Offer: {offer}</li>
            <li>Size: {displaySize}</li>
            <li>Rating: {rating}</li>
            <li>Battery: {battery}</li>
        </ul>
        </div>
    </div>
  )
}
