import React, { useState, useEffect } from "react";
import { Carousel } from "react-bootstrap";
import "../styles/bestSellers.css";

import product1 from "../assets/products/product1.avif";
import product2 from "../assets/products/product1.avif";
import product3 from "../assets/products/product1.avif";
import product4 from "../assets/products/product1.avif";
import product5 from "../assets/products/product1.avif";
import product6 from "../assets/products/product1.avif";
import product7 from "../assets/products/product1.avif";
import product8 from "../assets/products/product1.avif";

const products = [
  {
    id: 1,
    image: product1,
    title: "7 Mukhi Rudraksha",
    price: 999,
    oldPrice: 1299,
    discount: "20%",
    rating: 5,
  },
  {
    id: 2,
    image: product2,
    title: "Tiger Eye Bracelet",
    price: 699,
    oldPrice: 899,
    discount: "15%",
    rating: 5,
  },
  {
    id: 3,
    image: product3,
    title: "Shree Yantra",
    price: 499,
    oldPrice: 699,
    discount: "30%",
    rating: 5,
  },
  {
    id: 4,
    image: product4,
    title: "Crystal Pyramid",
    price: 1199,
    oldPrice: 1499,
    discount: "18%",
    rating: 5,
  },
  {
    id: 5,
    image: product5,
    title: "Rose Quartz Bracelet",
    price: 599,
    oldPrice: 799,
    discount: "20%",
    rating: 5,
  },
  {
    id: 6,
    image: product6,
    title: "9 Mukhi Rudraksha",
    price: 1499,
    oldPrice: 1899,
    discount: "22%",
    rating: 5,
  },
  {
    id: 7,
    image: product7,
    title: "Money Bracelet",
    price: 899,
    oldPrice: 1099,
    discount: "18%",
    rating: 5,
  },
  {
    id: 8,
    image: product8,
    title: "Lakshmi Yantra",
    price: 799,
    oldPrice: 999,
    discount: "20%",
    rating: 5,
  },
];

const getItemsPerSlide = () => {
  if (window.innerWidth >= 992) return 4;
  if (window.innerWidth >= 768) return 3;
  return 2;
};

const itemsPerSlide = getItemsPerSlide();

const slides = [];

for (let i = 0; i < products.length; i += itemsPerSlide) {
  slides.push(products.slice(i, i + itemsPerSlide));
}

function BestSellers() {
  const [itemsPerSlide, setItemsPerSlide] = useState(getItemsPerSlide());

    useEffect(() => {

        const handleResize = () => {
            setItemsPerSlide(getItemsPerSlide());
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);

    }, []);

    const slides = [];

    for (let i = 0; i < products.length; i += itemsPerSlide) {
        slides.push(products.slice(i, i + itemsPerSlide));
    }
  return (
    <section className="bestSellerSection">

      <div className="container">

        <div className="sectionTitle text-center">

          <h2>Best Sellers</h2>

          <p>
            Discover our most loved spiritual products
          </p>

        </div>

        <Carousel
          indicators={false}
          controls={true}
          interval={3500}
          touch={true}
        >

          {slides.map((group, index) => (

            <Carousel.Item key={index}>

              <div className="row g-4">

                {group.map((item) => (

                  <div
                    className="col-lg-3 col-md-4 col-6"
                    key={item.id}
                  >

                    <div className="bestCard">

                      <span className="discountBadge">

                        {item.discount} OFF

                      </span>

                      <button className="wishlistBtn">

                        <i className="bi bi-heart"></i>

                      </button>

                      <div className="productImage">

                        <img
                          src={item.image}
                          alt={item.title}
                        />

                      </div>

                      <div className="productContent">

                        <div className="rating">

                          <i className="bi bi-star-fill"></i>
                          <i className="bi bi-star-fill"></i>
                          <i className="bi bi-star-fill"></i>
                          <i className="bi bi-star-fill"></i>
                          <i className="bi bi-star-fill"></i>

                        </div>

                        <h5>

                          {item.title}

                        </h5>

                        <div className="priceBox">

                          <span className="newPrice">

                            ₹{item.price}

                          </span>

                          <span className="oldPrice">

                            ₹{item.oldPrice}

                          </span>

                        </div>

                        <button className="cartBtn">

                          Add To Cart

                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </Carousel.Item>

          ))}

        </Carousel>

      </div>

    </section>
  );
}

export default BestSellers;