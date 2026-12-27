import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/testimonial.css";

export default function Feedback() {
  const testimonial = [
    {
      id: 1,
      name: "Arun",
      place: "Chennai",
      ratings: 5,
      review:
        "Super smooth trip planning! Hotel rooms, cab driver, and sightseeing ellaame proper-ah arrange pannirundhanga. Family-oda nalla enjoy pannom.",
      icon: "bi bi-star-fill",
    },
    {
      id: 2,
      name: "Kathir",
      place: "Sivaksi",
      ratings: 4.5,
      review:
        "Budget friendly package and very good response on WhatsApp. Time-ku pickup and drop irundhuchu. Definitely recommend for weekend trips.",
      icon: "bi bi-star-fill",
    },
    {
      id: 3,
      name: "Abinaya",
      place: "SFRC Sivaksi",
      ratings: 5,
      review:
        "Budget friendly package and very good response on WhatsApp. Time-ku pickup and drop irundhuchu. Definitely recommend for weekend trips.",
      icon: "bi bi-star-fill",
    },
    {
      id: 4,
      name: "Keerthana",
      place: "Theni",
      ratings: 5,
      review:
        "Very well organized itinerary. Solo & girls group travel-ku romba safe-ah feel aachu. Thank you for making our trip so memorable!",
      icon: "bi bi-star-fill",
    },
    {
      id: 5,
      name: "Nivetha",
      place: "Madurai",
      ratings: 5,
      review:
        "Affordable package and zero hidden charges. Photos eduka nalla spots ellaam guide pannanga. Really loved the whole experience!",
      icon: "bi bi-star-fill",
    },
  ];
  return (
    <>
      <section className="testimonial-section">
        <div className="testimonial-heading">
          <h2>What Our Customers Say</h2>
          <p>Real experiences from our happy travellers.</p>
        </div>

        <div className="testimonial-container">
          {testimonial.map((item) => (
            <div className="testimonial-card" key={item.id}>
              <div className="testimonial-avatar">
                {item.name.charAt(0).toUpperCase()}
              </div>
              <h3>{item.name}</h3>

              <p>{item.place}</p>

              <div className="testimonial-stars">
                {[...Array(Math.floor(item.ratings))].map((_, index) => (
                  <i key={index} className={item.icon}></i>
                ))}

                {item.ratings % 1 !== 0 && <i className="bi bi-star-half"></i>}
              </div>

              <p>{item.review}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
