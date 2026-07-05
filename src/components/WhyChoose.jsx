import React from "react";
import "../styles/whyChoose.css";

function WhyChoose() {

    const features = [

        {
            icon: "bi-patch-check-fill",
            title: "100% Authentic",
            text: "Certified & Genuine Spiritual Products"
        },

        {
            icon: "bi-gem",
            title: "Energized Products",
            text: "Properly Energized Before Delivery"
        },

        {
            icon: "bi-truck",
            title: "Fast Delivery",
            text: "Shipping Across India"
        },

        {
            icon: "bi-shield-check",
            title: "Secure Payment",
            text: "100% Safe Payment Gateway"
        },

        {
            icon: "bi-headset",
            title: "Expert Support",
            text: "Dedicated Customer Assistance"
        },

        {
            icon: "bi-award",
            title: "Premium Quality",
            text: "Handpicked Spiritual Collection"
        }

    ];

    return (

        <section className="why-section">

            <div className="container">

                <div className="section-title">

                    <h2>Why Choose RudhraCore?</h2>

                    <p>
                        Trusted by thousands of spiritual seekers across India.
                    </p>

                </div>

                <div className="row g-4">

                    {features.map((item,index)=>(

                        <div className="col-lg-4 col-md-6" key={index}>

                            <div className="why-card">

                                <div className="icon-box">

                                    <i className={`bi ${item.icon}`}></i>

                                </div>

                                <h4>{item.title}</h4>

                                <p>{item.text}</p>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}

export default WhyChoose;