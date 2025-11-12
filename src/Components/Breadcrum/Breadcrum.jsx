import React from 'react'
import "./Breadcrum.css";
import arrow_icon from "../../assets/arrow.png";

export const Breadcrum = (props) => {
    const {product} = props;
  return (
    <div className="breadcrum">


        Home<img src={arrow_icon} alt="arrow icon" /> Shop<img src={arrow_icon} alt="arrow icon" /> {product.category} <img src={arrow_icon} alt="arrow icon" /> {product.name}
      
    </div>
  )
}


export default Breadcrum;
