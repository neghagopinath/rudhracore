import React from "react";
import "../styles/categories.css";

import rudraksha from "../assets/categories/nani.avif";
import bracelets from "../assets/categories/mahesh babu.avif";
import yantras from "../assets/categories/nani.avif";
import crystals from "../assets/categories/mahesh babu.avif";
import pyramids from "../assets/categories/nani.avif";
import rings from "../assets/categories/mahesh babu.avif";
import idols from "../assets/categories/nani.avif";
import combos from "../assets/categories/mahesh babu.avif";

const categories = [
  {
    title: "Rudraksha",
    image: rudraksha,
  },
  {
    title: "Bracelets",
    image: bracelets,
  },
  {
    title: "Yantras",
    image: yantras,
  },
  {
    title: "Crystals",
    image: crystals,
  },
  {
    title: "Pyramids",
    image: pyramids,
  },
  {
    title: "Rings",
    image: rings,
  },
  {
    title: "Idols",
    image: idols,
  },
  {
    title: "Combos",
    image: combos,
  },
];

function Categories() {
  return (
    <section className="categories">

      <div className="container">

        <div className="section-heading">

          <h2>Shop By Category</h2>

          <p>Explore our premium spiritual collection</p>

        </div>

        <div className="row g-4">

          {categories.map((item, index) => (

            <div className="col-lg-3 col-md-4 col-6" key={index}>

              <div className="category-card">

                <div className="category-image">

                  <img
                    src={item.image}
                    alt={item.title}
                  />

                </div>

                <h5>{item.title}</h5>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Categories;