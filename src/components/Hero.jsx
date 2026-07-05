import React from "react";
import "../styles/hero.css";

import banner1 from "../assets/banners/hero.avif";
import banner2 from "../assets/banners/hero.avif";
import banner3 from "../assets/banners/hero.avif";

function Hero() {
  return (
    <section className="hero-section">

      <div className="container-fluid px-lg-4">

        <div
          id="heroSlider"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="4000"
        >

       

      

          <div className="carousel-inner">

            {/* ================= Slide 1 ================= */}

            <div className="carousel-item active">

              <div
                className="hero-banner"
                style={{
                  backgroundImage: `url(${banner1})`
                }}
              >

                <div className="hero-overlay">

                  <div className="row h-100 align-items-center">

                    {/* LEFT */}

                    <div className="col-lg-6">

                      <div className="hero-content">

                        <p className="hero-subtitle">

                          AUTHENTIC • ENERGIZED • PREMIUM

                        </p>

                        <h1>

                          AWAKEN YOUR

                          <span> SPIRITUAL ENERGY</span>

                        </h1>

                        <p className="hero-description">

                          Discover premium Rudraksha,
                          Bracelets, Crystals,
                          Yantras & Sacred Accessories.

                        </p>

                        <div className="hero-buttons">

                          <button className="shop-btn">

                            SHOP NOW

                          </button>

                          <button className="explore-btn">

                            EXPLORE COLLECTION

                          </button>

                        </div>

                      </div>

                    </div>

                    {/* RIGHT */}

                    <div className="col-lg-6 position-relative">

                      <div className="discount-circle">

                        <small>UP TO</small>

                        <h2>20%</h2>

                        <span>OFF</span>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* ================= Slide 2 ================= */}

            <div className="carousel-item">

              <div
                className="hero-banner"
                style={{
                  backgroundImage: `url(${banner2})`
                }}
              >

                <div className="hero-overlay">

                  <div className="row h-100 align-items-center">

                    <div className="col-lg-6">

                      <div className="hero-content">

                        <p className="hero-subtitle">

                          POWERFUL • POSITIVE • DIVINE

                        </p>

                        <h1>

                          EXPERIENCE

                          <span> DIVINE BLESSINGS</span>

                        </h1>

                        <p className="hero-description">

                          Sacred Yantras, Healing
                          Crystals and Spiritual
                          Accessories.

                        </p>

                        <div className="hero-buttons">

                          <button className="shop-btn">

                            SHOP NOW

                          </button>

                          <button className="explore-btn">

                            VIEW PRODUCTS

                          </button>

                        </div>

                      </div>

                    </div>

                    <div className="col-lg-6">

                      <div className="discount-circle">

                        <small>UP TO</small>

                        <h2>15%</h2>

                        <span>OFF</span>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* ================= Slide 3 ================= */}

            <div className="carousel-item">

              <div
                className="hero-banner"
                style={{
                  backgroundImage: `url(${banner3})`
                }}
              >

                <div className="hero-overlay">

                  <div className="row h-100 align-items-center">

                    <div className="col-lg-6">

                      <div className="hero-content">

                        <p className="hero-subtitle">

                          BLESSED • LAB TESTED • CERTIFIED

                        </p>

                        <h1>

                          PREMIUM

                          <span> RUDRAKSHA COLLECTION</span>

                        </h1>

                        <p className="hero-description">

                          Certified Rudraksha,
                          Bracelets and
                          Divine Accessories.

                        </p>

                        <div className="hero-buttons">

                          <button className="shop-btn">

                            SHOP NOW

                          </button>

                          <button className="explore-btn">

                            LEARN MORE

                          </button>

                        </div>

                      </div>

                    </div>

                    <div className="col-lg-6">

                      <div className="discount-circle">

                        <small>UP TO</small>

                        <h2>30%</h2>

                        <span>OFF</span>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Previous */}

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#heroSlider"
            data-bs-slide="prev"
          >

            <div className="hero-arrow">

              <i className="bi bi-chevron-left"></i>

            </div>

          </button>

          {/* Next */}

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#heroSlider"
            data-bs-slide="next"
          >

            <div className="hero-arrow">

              <i className="bi bi-chevron-right"></i>

            </div>

          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;