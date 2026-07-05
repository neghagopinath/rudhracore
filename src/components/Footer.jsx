import React from "react";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* Newsletter */}

      <div className="footerNewsletter">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <h3>Stay Connected with RudhraCore</h3>

              <p>
                Get updates on new arrivals, exclusive offers and
                spiritual insights.
              </p>

            </div>

            <div className="col-lg-6">

              <form className="newsletterForm">

                <input
                  type="email"
                  placeholder="Enter your email"
                />

                <button type="submit">

                  Subscribe

                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

      {/* Main Footer */}

      <div className="container">

        <div className="row gy-5">

          {/* Brand */}

          <div className="col-lg-4 col-md-6">

            <h2 className="footerLogo">

              Rudhra<span>Core</span>

            </h2>

            <p className="footerDescription">

              We provide authentic Rudraksha, crystals,
              bracelets and spiritual products that help
              people experience positivity, peace and
              spiritual growth.

            </p>

            <div className="socialIcons">

              <a href="#">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#">
                <i className="bi bi-youtube"></i>
              </a>

              <a href="#">
                <i className="bi bi-whatsapp"></i>
              </a>

            </div>

          </div>

          {/* Shop */}

          <div className="col-lg-2 col-md-6">

            <h4>Shop</h4>

            <ul>

              <li><a href="/">Rudraksha</a></li>

              <li><a href="/">Bracelets</a></li>

              <li><a href="/">Crystals</a></li>

              <li><a href="/">Yantras</a></li>

              <li><a href="/">Pyramids</a></li>

            </ul>

          </div>

          {/* Company */}

          <div className="col-lg-2 col-md-6">

            <h4>Company</h4>

            <ul>

              <li><a href="/">About Us</a></li>

              <li><a href="/">Our Story</a></li>

              <li><a href="/">Blogs</a></li>

              <li><a href="/">Contact</a></li>

              <li><a href="/">Privacy Policy</a></li>

            </ul>

          </div>

          {/* Contact */}

          <div className="col-lg-4 col-md-6">

            <h4>Contact Us</h4>

            <div className="contactItem">

              <i className="bi bi-geo-alt-fill"></i>

              <span>Kerala, India</span>

            </div>

            <div className="contactItem">

              <i className="bi bi-telephone-fill"></i>

              <span>+91 98765 43210</span>

            </div>

            <div className="contactItem">

              <i className="bi bi-envelope-fill"></i>

              <span>support@rudhracore.com</span>

            </div>

            <div className="contactItem">

              <i className="bi bi-clock-fill"></i>

              <span>Mon - Sat : 9 AM - 7 PM</span>

            </div>

          </div>

        </div>

        <hr />

        <div className="copyright">

          © 2026 RudhraCore. All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}

export default Footer;