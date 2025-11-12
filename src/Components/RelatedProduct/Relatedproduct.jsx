import React from 'react'
import './Relatedproduct.css'
import data_product from '../../assets/data'
import Item from '../Item/Item.jsx'

export const Relatedproduct = () => {
  return (
    <div className="related-product">
      <h1>Related Products</h1>
      <hr />
      <div className="relatedproduct-item">
        {data_product.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            image={item.image}
            name={item.name}
            new_Price={item.new_price}
            old_Price={item.old_price}
           
            
          />
        ))}
      </div>
    </div>
  )
}

export default Relatedproduct
