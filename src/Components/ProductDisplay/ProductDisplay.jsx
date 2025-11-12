import React, { useState, useEffect } from "react";
import "./ProductDisplay.css";
import star_icon from "../../assets/star_icon.png";
import star_dull_icon from "../../assets/star_dull_icon.png";
import { ShopContext } from "../../Context/ShopContext.jsx";
import { useContext } from "react";

export const ProductDisplay = (props) => {
  const { product } = props;
  const {addToCart} = useContext(ShopContext);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [mainImage, setMainImage] = useState(0);
  const [displayImages, setDisplayImages] = useState([]);

  // Set up display images when product changes
  useEffect(() => {
    if (product) {
      const getDisplayImages = () => {
        if (!product.images || product.images.length === 0) {
          // If no images array, use main image 4 times
          return [product.image, product.image, product.image, product.image];
        }
        
        let images = [...product.images];
        
        // If less than 4 images, repeat them to make exactly 4
        while (images.length < 4) {
          images = [...images, ...product.images];
        }
        
        // Return exactly 4 images
        return images.slice(0, 4);
      };

      setDisplayImages(getDisplayImages());
      setMainImage(0); // Reset to first image
    }
  }, [product]);

  // Your existing functions...
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<img key={i} src={star_icon} alt="star" />);
    }

    if (hasHalfStar) {
      stars.push(
        <img
          key="half"
          src={star_icon}
          alt="half star"
          style={{ opacity: 0.5 }}
        />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <img key={`dull-${i}`} src={star_dull_icon} alt="dull star" />
      );
    }

    return stars;
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="product-display">
      <div className="product-display-left">
        <div className="product-display-img-list">
          {displayImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${product.name} ${index + 1}`}
              onClick={() => setMainImage(index)}
              className={mainImage === index ? "active" : ""}
            />
          ))}
        </div>
        
        <div className="product-display-img">
          <img
            className="product-display-img-main"
            src={displayImages[mainImage] || product.image}
            alt={product.name}
          />
          {product.isNew && <span className="badge new-badge">New</span>}
          {product.discount > 0 && (
            <span className="badge discount-badge">-{product.discount}%</span>
          )}
        </div>
      </div>

      <div className="product-display-right">
        <h1>{product.name}</h1>
        <p className="product-brand">by {product.brand}</p>

        <div className="product-display-right-star">
          {renderStars(product.rating)}
          <p>({product.reviews} reviews)</p>
        </div>

        <div className="product-display-right-price">
          <div className="product-display-right-price-old">
            {product.currency}
            {product.old_price}
          </div>
          <div className="product-display-right-price-new">
            {product.currency}
            {product.new_price}
          </div>
        </div>

        <div className="product-display-right-description">
          {product.description}
        </div>

        {/* Color Selection */}
        {product.colors && product.colors.length > 0 && (
          <div className="product-display-right-colors">
            <h3>Select Color:</h3>
            <div className="color-options">
              {product.colors.map((color) => (
                <div
                  key={color}
                  className={`color-option-wrapper ${
                    selectedColor === color ? "selected" : ""
                  }`}
                  onClick={() => setSelectedColor(color)}
                >
                  <div
                    className="color-circle"
                    data-color={color}
                    style={{
                      background:
                        color.toLowerCase() === "white"
                          ? "linear-gradient(135deg, #ffffff, #f0f0f0)"
                          : color.toLowerCase(),
                    }}
                  />
                  <span className="color-name">{color}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Size Selection */}
        <div className="product-display-right-size">
          <h3>Select Size:</h3>
          <div className="product-display-right-size-list">
            {product.sizes &&
              product.sizes.map((size) => (
                <div
                  key={size}
                  className={selectedSize === size ? "selected" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </div>
              ))}
          </div>
        </div>

        {/* Stock Status */}
        <div className="product-stock-status">
          {product.inStock ? (
            <p className="in-stock">✓ In Stock ({product.stock} available)</p>
          ) : (
            <p className="out-of-stock">✗ Out of Stock</p>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => addToCart(product.id)}
          className="add-to-cart-btn"
          disabled={!product.inStock || !selectedSize || !selectedColor}
        >
          Add to Cart
        </button>

        {/* Product Details */}
        <div className="product-details">
          <p className="product-display-right-category">
            <strong>Category:</strong>{" "}
            <span>
              {product.category} - {product.subcategory}
            </span>
          </p>

          <p className="product-display-right-material">
            <strong>Material:</strong> <span>{product.material}</span>
          </p>

          <p className="product-display-right-collection">
            <strong>Collection:</strong> <span>{product.collection}</span>
          </p>

          <p className="product-display-right-tags">
            <strong>Tags:</strong>
            <span className="tags-list">
              {product.tags &&
                product.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                    {index < product.tags.length - 1 ? ", " : ""}
                  </span>
                ))}
            </span>
          </p>
        </div>

        {/* Badges */}
        <div className="product-badges">
          {product.isTrending && (
            <span className="badge trending">🔥 Trending</span>
          )}
          {product.featured && (
            <span className="badge featured">⭐ Featured</span>
          )}
          {product.tags?.includes("bestseller") && (
            <span className="badge bestseller">🏆 Bestseller</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
