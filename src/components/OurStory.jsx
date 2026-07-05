import React from "react";
import "../styles/ourStory.css";

import storyImage from "../assets/story/story.avif";

function OurStory() {
  return (
    <section className="ourStorySection">
      <div className="container">

        <div className="row align-items-center">

          {/* Left Image */}

          <div className="col-lg-6 mb-5 mb-lg-0">

            <div className="storyImage">

              <img
                src={storyImage}
                alt="RudhraCore Story"
                className="img-fluid"
              />

            </div>

          </div>

          {/* Right Content */}

          <div className="col-lg-6">

            <span className="storyTag">

              OUR STORY

            </span>

            <h2>

              Bringing Spirituality Closer Through Authentic Products

            </h2>

            <p>
                Born from cinema and rooted in tradition, we craft movie-inspired 
                lockets and chains that carry meaning beyond style. Each design is 
                inspired by iconic film moments and brought to life with 
                devotion—paired with original Karungali and authentic Rudraksha malas

            </p>

            <p>

              Every order represents our commitment to faith,
              tradition and customer trust. We believe spirituality
              should inspire peace, confidence and personal growth
              in everyday life.

            </p>

          

            <button className="storyBtn mt-5">

              Read More

              <i className="bi bi-arrow-right ms-2"></i>

            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default OurStory;