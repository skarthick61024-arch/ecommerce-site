import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext.jsx";
import "./css/ShopCategory.css";
import { Item } from "../Components/Item/Item.jsx";

export const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className="shop-category">
      <img className="shopcategory-banner" src={props.banner} alt="banner" />

      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-12</span> Out Of 36 Products
        </p>

        <div className="shopcategory-sort">
          <img src="/dropdown_icon.png" alt="Sort Icon" />
          <p>Sort By</p>
        </div>
      </div>

      <div className="shopcategory-products">
        {all_product.map((item, i) => {
          if (props.category === item.category) {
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
          }
          return null;  // Return null if no match, avoid breaking map() iteration
        })}
      </div>
      <div className="shopcategory-loadmore">
        <button>Explore More</button>
      </div>
    </div>
  );
};

export default ShopCategory;
