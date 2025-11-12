import React from 'react'
import './NewsLetter.css'

export const NewsLetter = () => {
  return (
    <div className='newsletter'>
        <h1> Get Exclusive Offers On Your Email</h1>
        <p>Subscribe to our newsletter and stay updated with the latest trends and special offers.</p>

        <div>
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>

        </div>


    </div>
  )
}

export default NewsLetter
