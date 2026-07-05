import React from "react";
import "../styles/categoryNavbar.css";

function CategoryNavbar() {
  return (
    <nav className="category-navbar navbar navbar-expand-lg">

      <div className="container">

        {/* Mobile Toggle */}

        <button
          className="navbar-toggler text-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#categoryMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="categoryMenu"
        >

          {/* Categories Button */}

          <div className="dropdown me-4">

            <button
              className=" category-btn dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-grid-fill me-2"></i>

              All Categories
            </button>

            <ul className="dropdown-menu">

              <li>
                <a className="dropdown-item" href="/">
                  Rudraksha
                </a>
              </li>

              <li>
                <a className="dropdown-item" href="/">
                  Bracelets
                </a>
              </li>

              <li>
                <a className="dropdown-item" href="/">
                  Yantras
                </a>
              </li>

              <li>
                <a className="dropdown-item" href="/">
                  Crystals
                </a>
              </li>

              <li>
                <a className="dropdown-item" href="/">
                  Pyramids
                </a>
              </li>

              <li>
                <a className="dropdown-item" href="/">
                  Spiritual Kits
                </a>
              </li>

            </ul>

          </div>

          {/* Menu */}

          <ul className="navbar-nav">

            <li className="nav-item">
              <a className="nav-link active" href="/">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">
                Shop
              </a>
            </li>

            <li className="nav-item dropdown">

              <a
                className="nav-link dropdown-toggle"
                href="/"
                data-bs-toggle="dropdown"
              >
                Rudraksha
              </a>

              <ul className="dropdown-menu">

                <li>
                  <a className="dropdown-item" href="/">
                    1 Mukhi
                  </a>
                </li>

                <li>
                  <a className="dropdown-item" href="/">
                    5 Mukhi
                  </a>
                </li>

                <li>
                  <a className="dropdown-item" href="/">
                    7 Mukhi
                  </a>
                </li>

                <li>
                  <a className="dropdown-item" href="/">
                    All Rudraksha
                  </a>
                </li>

              </ul>

            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">
                Bracelets
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">
                Yantras
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">
                Crystals
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">
                Pyramids
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">
                Combo Offers
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">
                About
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">
                Contact
              </a>
            </li>

          </ul>

        </div>

      </div>

    </nav>
  );
}

export default CategoryNavbar;