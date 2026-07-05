import React from "react";
import "../styles/header.css";

function Header() {
  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <div className="container">
          <div className="announcement-content">

            <span>
              🔥 FREE Shipping on Orders Above ₹999
            </span>

            <span>|</span>

            <span>
              🎁 Flat 10% OFF on Your First Order
            </span>

            <span>|</span>

            <span>
              📿 100% Authentic & Energized Spiritual Products
            </span>

          </div>
        </div>
      </div>

      {/* Main Header */}

      <header className="main-header">

        <div className="container">

          <div className="row align-items-center">

            {/* Logo */}

            <div className="col-lg-3 col-md-12 text-center text-lg-start mb-3 mb-lg-0">

              <a href="/" className="logo text-decoration-none">

                <h2 className="mb-0">

                  <span className="logo-red">RUDHRA</span>

                  <span className="logo-white">CORE</span>

                </h2>

                <small>
                  AWAKEN YOUR DIVINE ENERGY
                </small>

              </a>

            </div>

            {/* Search */}

            <div className="col-lg-5 col-md-12 mb-3 mb-lg-0">

              <div className="search-box">

                <input
                  type="text"
                  placeholder="Search for Rudraksha, Bracelets, Yantras..."
                />

                <button>

                  <i className="bi bi-search"></i>

                </button>

              </div>

            </div>

            {/* Right Icons */}

            <div className="col-lg-4">

              <div className="header-icons">

                <a href="/" className="header-item">

                  <i className="bi bi-heart"></i>

                  <span>Wishlist</span>

                </a>

                <a href="/" className="header-item">

                  <i className="bi bi-person"></i>

                  <span>Login / Register</span>

                </a>

                <a href="/" className="header-item cart">

                  <i className="bi bi-cart3"></i>

                  <span className="cart-count">
                    2
                  </span>

                  <span>Cart</span>

                </a>

              </div>

            </div>

          </div>

        </div>

      </header>

    </>
  );
}

export default Header;