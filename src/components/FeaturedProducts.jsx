import React from "react";
import "../styles/featuredProducts.css";

import product1 from "../assets/products/product1.avif";
import product2 from "../assets/products/product1.avif";
import product3 from "../assets/products/product1.avif";
import product4 from "../assets/products/product1.avif";

function FeaturedProducts() {

    const products = [

        {
            id:1,
            image:product1,
            title:"7 Mukhi Rudraksha",
            price:"999",
            oldPrice:"1299",
            discount:"20%"
        },

        {
            id:2,
            image:product2,
            title:"Tiger Eye Bracelet",
            price:"699",
            oldPrice:"899",
            discount:"22%"
        },

        {
            id:3,
            image:product3,
            title:"Shree Yantra",
            price:"499",
            oldPrice:"699",
            discount:"28%"
        },

        {
            id:4,
            image:product4,
            title:"Crystal Pyramid",
            price:"1199",
            oldPrice:"1599",
            discount:"25%"
        }

    ];

    return (

<section className="featured-products">

<div className="container">

<div className="section-title">

<h2>Featured Products</h2>

<p>Handpicked Premium Collection</p>

</div>

<div className="row g-4">

{products.map((item)=>(

<div className="col-lg-3 col-md-6 col-6" key={item.id}>

<div className="product-card">

<div className="discount-badge">

-{item.discount}

</div>

<div className="wishlist">

<i className="bi bi-heart"></i>

</div>

<div className="product-image">

<img
src={item.image}
alt={item.title}
/>

</div>

<div className="product-details">

<div className="rating">

★★★★★

</div>

<h5>

{item.title}

</h5>

<div className="price">

<span className="new-price">

₹{item.price}

</span>

<span className="old-price">

₹{item.oldPrice}

</span>

</div>

<button>

Add To Cart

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

export default FeaturedProducts;