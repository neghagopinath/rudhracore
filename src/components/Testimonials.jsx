import React, { useState, useEffect } from "react";
import { Carousel } from "react-bootstrap";
import "../styles/testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    city: "Bangalore",
    image: "https://i.pravatar.cc/150?img=11",
    review:
      "Excellent quality Rudraksha. Packaging was premium and delivery was very fast."
  },
  {
    id: 2,
    name: "Priya Nair",
    city: "Kochi",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "Amazing bracelet. Genuine products with beautiful finishing."
  },
  {
    id: 3,
    name: "Arjun Menon",
    city: "Chennai",
    image: "https://i.pravatar.cc/150?img=15",
    review:
      "Customer support was excellent. Highly recommended."
  },
  {
    id: 4,
    name: "Sneha Kapoor",
    city: "Delhi",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "Fast delivery and premium packaging. Loved every detail."
  },
  {
    id: 5,
    name: "Anil Kumar",
    city: "Hyderabad",
    image: "https://i.pravatar.cc/150?img=52",
    review:
      "Original Rudraksha with certification. Worth every rupee."
  },
  {
    id: 6,
    name: "Meera Joshi",
    city: "Mumbai",
    image: "https://i.pravatar.cc/150?img=24",
    review:
      "Very happy with the quality. Will definitely purchase again."
  },
  {
    id: 7,
    name: "Kiran Das",
    city: "Pune",
    image: "https://i.pravatar.cc/150?img=18",
    review:
      "Beautiful crystals and excellent customer service."
  },
  {
    id: 8,
    name: "Divya Nair",
    city: "Trivandrum",
    image: "https://i.pravatar.cc/150?img=30",
    review:
      "Highly satisfied. Everything arrived exactly as shown."
  }
];

function Testimonials() {

  const getItems = () => {
    if (window.innerWidth >= 992) return 4;
    if (window.innerWidth >= 768) return 3;
    return 2;
  };

  const [itemsPerSlide, setItemsPerSlide] = useState(getItems());

  useEffect(() => {

    const handleResize = () => {
      setItemsPerSlide(getItems());
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);

  }, []);

  const slides = [];

  for (let i = 0; i < testimonials.length; i += itemsPerSlide) {
    slides.push(testimonials.slice(i, i + itemsPerSlide));
  }

  return (

    <section className="testimonialSection">

      <div className="container">

        <div className="sectionTitle text-center">

          <h2>Customer Reviews</h2>

          <p>Trusted by Thousands of Customers</p>

        </div>

        <Carousel
          indicators={false}
          interval={3500}
          pause={false}
          touch={true}
        >

          {slides.map((group, index) => (

            <Carousel.Item key={index}>

              <div className="row g-4">

                {group.map((item) => (

                  <div
                    key={item.id}
                    className={`${
                      itemsPerSlide === 4
                        ? "col-lg-3"
                        : itemsPerSlide === 3
                        ? "col-md-4"
                        : "col-6"
                    }`}
                  >

                    <div className="reviewCard">

                      <div className="stars">

                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>

                      </div>

                      <p className="reviewText">

                        "{item.review}"

                      </p>

                      <div className="reviewUser">

                        <img
                          src={item.image}
                          alt={item.name}
                        />

                        <div>

                          <h5>{item.name}</h5>

                          <span>{item.city}</span>

                        </div>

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

export default Testimonials;