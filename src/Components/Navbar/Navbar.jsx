import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import cart_icon from "../../assets/carts.png";
import { ShopContext } from "../../Context/ShopContext.jsx";

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { getTotalCartItems } = useContext(ShopContext);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    return () => document.body.classList.remove("menu-open");
  }, [isOpen]);

  // Close menu and set active menu item
  const handleMenuClick = (menuItem) => {
    setMenu(menuItem);
    setIsOpen(false);
  };

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close menu
  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        {/* Logo */}
        <Link 
          to="/" 
          className="nav-logo" 
          onClick={() => handleMenuClick("shop")}
        >
          <img src={logo} alt="Logo" />
          <p>ShopEasy</p>
        </Link>

        {/* Navigation Items */}
        <ul className={`nav-items ${isOpen ? "active" : ""}`}>
          <li onClick={() => handleMenuClick("shop")}>
            <Link to="/">Shop</Link>
            {menu === "shop" && <div className="underline"></div>}
          </li>
          <li onClick={() => handleMenuClick("mens")}>
            <Link to="/mens">Men</Link>
            {menu === "mens" && <div className="underline"></div>}
          </li>
          <li onClick={() => handleMenuClick("womens")}>
            <Link to="/womens">Women</Link>
            {menu === "womens" && <div className="underline"></div>}
          </li>
          <li onClick={() => handleMenuClick("kids")}>
            <Link to="/kids">Kids</Link>
            {menu === "kids" && <div className="underline"></div>}
          </li>

          {/* Mobile Only: Cart & Login in Sidebar */}
          <div className="nav-right-mobile">
            <Link to="/cart" onClick={closeMenu}>
              <div className="mobile-cart">
                <div className="mobile-cart-left">
                  <img src={cart_icon} alt="Cart" />
                  <span>My Cart</span>
                </div>
                {getTotalCartItems() > 0 && (
                  <div className="nav-cart-count">{getTotalCartItems()}</div>
                )}
              </div>
            </Link>
            <Link to="/login" onClick={closeMenu}>
              <button>Login</button>
            </Link>
          </div>
        </ul>

        {/* Desktop Right Side */}
        <div className="nav-right">
          <Link to="/login">
            <button>Login</button>
          </Link>
          <div className="cart-icon">
            <Link to="/cart">
              <img src={cart_icon} alt="Cart" />
              {getTotalCartItems() > 0 && (
                <div className="nav-cart-count">{getTotalCartItems()}</div>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div
          className={`menu-toggle ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* Overlay for mobile menu */}
      <div
        className={`nav-overlay ${isOpen ? "active" : ""}`}
        onClick={closeMenu}
      ></div>
    </>
  );
};

export default Navbar;
export { Navbar };
