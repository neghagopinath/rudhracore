import React from "react";
import "../styles/promocards.css";

import promo1 from "../assets/banners/hero.avif";
import promo2 from "../assets/banners/hero.avif";
import promo3 from "../assets/banners/hero.avif";

function PromoCards() {

    const cards = [
        {
            image: promo1,
            title: "Premium Rudraksha",
            subtitle: "Up to 20% OFF",
            button: "Shop Now"
        },
        {
            image: promo2,
            title: "Healing Bracelets",
            subtitle: "Buy 2 Get 1 Free",
            button: "Explore"
        },
        {
            image: promo3,
            title: "Sacred Yantras",
            subtitle: "Starting ₹499",
            button: "View More"
        }
    ];

    return (

        <section className="promo-section">

            <div className="container">

                <div className="row g-4">

                    {cards.map((card,index)=>(

                        <div className="col-lg-4 col-md-6" key={index}>

                            <div className="promo-card">

                                <img
                                    src={card.image}
                                    alt={card.title}
                                />

                                <div className="promo-overlay">

                                    <span className="offer-tag">
                                        SPECIAL OFFER
                                    </span>

                                    <h3>{card.title}</h3>

                                    <p>{card.subtitle}</p>

                                    <button>
                                        {card.button}
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}

export default PromoCards;