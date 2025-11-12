import React from "react";
import "./Popular.css";
import data_product from "../../assets/data";
import { Item } from "../Item/Item.jsx";
export const Popular = () => {
  return (
    <div className="popular">
      <h1>POPULAR IN WOMEN </h1>
      <hr />
      <div className="popular-items">
        {data_product.map((item, i) => {
          return (
            <Item
              key={i}
              id={item.id}
              image={item.image}
              name={item.name}
              new_Price={item.new_price}
              old_Price={item.old_price}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Popular;
