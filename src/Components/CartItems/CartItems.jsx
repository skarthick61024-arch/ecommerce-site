import React, { useContext, useState } from "react";
import "./CartItems.css";
import { ShopContext } from "../../Context/ShopContext.jsx";
import remove_icon from "../../assets/cart_cross_icon.png";

export const CartItems = () => {
  const { all_product, cartItems, addToCart, removeFromCart } = useContext(ShopContext);
  const [selectedSize, setSelectedSize] = useState({});

  // Calculate totals
  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = all_product.find((product) => product.id === Number(item));
        totalAmount += itemInfo.new_price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const getTotalItems = () => {
    let totalItems = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItems += cartItems[item];
      }
    }
    return totalItems;
  };

  const handleQuantityChange = (id, action) => {
    if (action === 'increase') {
      addToCart(id);
    } else if (action === 'decrease') {
      removeFromCart(id);
    }
  };

  return (
    <div className="myntra-cart">
      <div className="cart-container">
        {/* Left Section - Cart Items */}
        <div className="cart-items-section">
          <div className="cart-header">
            <h2>Shopping Bag ({getTotalItems()} items)</h2>
            <div className="delivery-info">
              <span className="delivery-icon">🚚</span>
              <span>Delivery in 2-3 days</span>
            </div>
          </div>

          <div className="cart-items-list">
            {all_product.map((product) => {
              if (cartItems[product.id] > 0) {
                return (
                  <div className="myntra-cart-item" key={product.id}>
                    <div className="item-image">
                      <img src={product.image} alt={product.name} />
                    </div>
                    
                    <div className="item-details">
                      <div className="item-info">
                        <h3 className="item-brand">{product.brand || "Brand"}</h3>
                        <p className="item-name">{product.name}</p>
                        <p className="item-category">{product.category || "Category"}</p>
                        
                        <div className="size-quantity">
                          <span className="size-label">Size: <strong>M</strong></span>
                          <span className="quantity-label">Qty: 
                            <div className="quantity-selector">
                              <button 
                                onClick={() => handleQuantityChange(product.id, 'decrease')}
                                disabled={cartItems[product.id] <= 1}
                              >
                                -
                              </button>
                              <span>{cartItems[product.id]}</span>
                              <button onClick={() => handleQuantityChange(product.id, 'increase')}>
                                +
                              </button>
                            </div>
                          </span>
                        </div>

                        <div className="item-price">
                          <span className="current-price">₹{product.new_price}</span>
                          {product.old_price && (
                            <>
                              <span className="original-price">₹{product.old_price}</span>
                              <span className="discount">
                                {Math.round(((product.old_price - product.new_price) / product.old_price) * 100)}% OFF
                              </span>
                            </>
                          )}
                        </div>

                        <div className="item-total">
                          <strong>Total: ₹{product.new_price * cartItems[product.id]}</strong>
                        </div>
                      </div>

                      <div className="item-actions">
                        <button className="action-btn move-to-wishlist">
                          <span className="heart-icon">♡</span>
                          MOVE TO WISHLIST
                        </button>
                        <button 
                          className="action-btn remove-item"
                          onClick={() => removeFromCart(product.id)}
                        >
                          <img src={remove_icon} alt="remove" />
                          REMOVE
                        </button>
                      </div>
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>

          {/* Delivery Options */}
          <div className="delivery-options">
            <h4>Choose Delivery Option</h4>
            <div className="delivery-option">
              <input type="radio" id="standard" name="delivery" defaultChecked />
              <label htmlFor="standard">
                <strong>Standard Delivery</strong>
                <span>Get it by Mon, Jan 29 | FREE</span>
              </label>
            </div>
            <div className="delivery-option">
              <input type="radio" id="express" name="delivery" />
              <label htmlFor="express">
                <strong>Express Delivery</strong>
                <span>Get it by Tomorrow | ₹99</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Section - Price Summary */}
        <div className="price-summary-section">
          <div className="price-summary">
            <h3>PRICE DETAILS ({getTotalItems()} items)</h3>
            
            <div className="price-row">
              <span>Total MRP</span>
              <span>₹{getTotalCartAmount() + 500}</span>
            </div>
            
            <div className="price-row discount">
              <span>Discount on MRP</span>
              <span className="green">-₹500</span>
            </div>
            
            <div className="price-row">
              <span>Coupon Discount</span>
              <span className="apply-coupon">Apply Coupon</span>
            </div>
            
            <div className="price-row">
              <span>Platform Fee</span>
              <span className="green">FREE</span>
            </div>
            
            <div className="price-row">
              <span>Shipping Fee</span>
              <span className="green">FREE</span>
            </div>
            
            <hr />
            
            <div className="price-row total">
              <span><strong>Total Amount</strong></span>
              <span><strong>₹{getTotalCartAmount()}</strong></span>
            </div>

            <button className="place-order-btn">
              PLACE ORDER
            </button>

            {/* Offers Section */}
            <div className="offers-section">
              <h4>Available Offers</h4>
              <div className="offer">
                <span className="offer-tag">💳</span>
                <p>10% Instant Discount on HDFC Bank Credit Card</p>
              </div>
              <div className="offer">
                <span className="offer-tag">🎁</span>
                <p>Free gift on orders above ₹2999</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
