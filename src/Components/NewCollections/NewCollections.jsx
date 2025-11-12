import React from "react";
import "./NewCollections.css";
import new_collections_data from "../../assets/new_collections";
import Item from "../Item/Item";

export const NewCollections = () => {
  return (
    <div className="new-collections">
      <h1>New Collections</h1>
      <hr />
      <div className="collections">
        {new_collections_data.map((item, i) => (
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
  );
};

export default NewCollections;
