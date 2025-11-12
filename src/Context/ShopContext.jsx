import React, { createContext, useState, useEffect } from "react";
import all_product from "../assets/all_product.js"; // Correct path

// Create context
export const ShopContext = createContext(null);

// Get default cart based on all products
const getDefaultCart = () => {
  let cart = {};
  for (let i = 0; i < all_product.length; i++) {  // Ensure to loop only through valid product indexes
    cart[all_product[i].id] = 0;  // Initialize cart with 0 quantity for each product
  }
  return cart;
};

// Provider component
const ShopContextProvider = (props) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());
  const [products] = useState(all_product);  // Store product data

  // Method to add item to cart
  const addToCart = (id) => {
    setCartItems((prev) => {
      const updatedCart = { ...prev, [id]: prev[id] + 1 };
      return updatedCart;
    });
  };

  // Method to remove item from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const updatedCart = { ...prev, [id]: Math.max(prev[id] - 1, 0) };  // Prevent negative cart quantities
      return updatedCart;
    });
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = products.find((product) => product.id === Number(item));
        totalAmount += cartItems[item] * itemInfo.new_price;
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = () => {
    let totalItems = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItems += cartItems[item];
      }
    }
    return totalItems;
  };

  // Log cart state changes using useEffect
  useEffect(() => {
    console.log(cartItems);  // Log when cartItems state updates
  }, [cartItems]);

  // Providing both products and cartItems to the context
  const contextValue = {
    all_product: products,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalCartItems
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
