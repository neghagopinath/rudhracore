import React from "react";
import "../styles/footer.css";

function Footer() {

    return (

        <footer className="footer">

            <div className="container">

                <div className="row gy-5">

                    {/* Brand */}

                    <div className="col-lg-4">

                        <h2 className="footerLogo">

                            Rudhra<span>Core</span>

                        </h2>

                        <p className="footerText">

                            RudhraCore is dedicated to providing authentic
                            Rudraksha, crystals, bracelets and spiritual
                            products that help you connect with positive
                            energy and inner peace.

                        </p>

                        <div className="footerContact">

                            <p>

                                <i className="bi bi-geo-alt-fill"></i>

                                Kerala, India

                            </p>

                            <p>

                                <i className="bi bi-telephone-fill"></i>

                                +91 98765 43210

                            </p>

                            <p>

                                <i className="bi bi-envelope-fill"></i>

                                support@rudhracore.com

                            </p>

                        </div>

                    </div>

                    {/* Shop */}

                    <div className="col-lg-2 col-md-4">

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

                    <div className="col-lg-2 col-md-4">

                        <h4>Company</h4>

                        <ul>

                            <li><a href="/">About Us</a></li>

                            <li><a href="/">Our Story</a></li>

                            <li><a href="/">Blogs</a></li>

                            <li><a href="/">Careers</a></li>

                            <li><a href="/">Contact</a></li>

                        </ul>

                    </div>

                    {/* Support */}

                    <div className="col-lg-2 col-md-4">

                        <h4>Support</h4>

                        <ul>

                            <li><a href="/">FAQs</a></li>

                            <li><a href="/">Shipping</a></li>

                            <li><a href="/">Returns</a></li>

                            <li><a href="/">Privacy Policy</a></li>

                            <li><a href="/">Terms</a></li>

                        </ul>

                    </div>

                    {/* Social */}

                    <div className="col-lg-2">

                        <h4>Follow Us</h4>

                        <div className="socialIcons">

                            <a href="/">
                                <i className="bi bi-facebook"></i>
                            </a>

                            <a href="/">
                                <i className="bi bi-instagram"></i>
                            </a>

                            <a href="/">
                                <i className="bi bi-youtube"></i>
                            </a>

                            <a href="/">
                                <i className="bi bi-whatsapp"></i>
                            </a>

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