import React from "react";
import "../styles/gallery.css";

// Images for Gallary

import img1 from "../assest/Trip_Gallery/trip_1.jpg";
import img2 from "../assest/Trip_Gallery/trip_2.jpg";
import img3 from "../assest/Trip_Gallery/trip_3.jpg";
import img4 from "../assest/Trip_Gallery/trip_4.jpg";
import img5 from "../assest/Trip_Gallery/trip_5.jpg";
import img6 from "../assest/Trip_Gallery/trip_6.jpg";
import img7 from "../assest/Trip_Gallery/trip_7.jpg";
import img8 from "../assest/Trip_Gallery/trip_8.jpg";
import img9 from "../assest/Trip_Gallery/trip_9.jpg";
import img10 from "../assest/Trip_Gallery/trip_10.jpg";
import img11 from "../assest/Trip_Gallery/trip_11.jpg";
import img12 from "../assest/Trip_Gallery/trip_12.jpg";
import img13 from "../assest/Trip_Gallery/trip_13.jpg";
import img14 from "../assest/Trip_Gallery/trip_14.jpg";

export default function Gallary() {
  const gallary = [
    {
      id: 1,
      img: img1,
    },
    {
      id: 2,
      img: img2,
    },
    {
      id: 3,
      img: img3,
    },
    {
      id: 4,
      img: img4,
    },
    {
      id: 5,
      img: img5,
    },
    {
      id: 6,
      img: img6,
    },
    {
      id: 7,
      img: img7,
    },
    {
      id: 8,
      img: img8,
    },
    {
      id: 9,
      img: img9,
    },
    {
      id: 10,
      img: img10,
    },
    {
      id: 11,
      img: img11,
    },
    {
      id: 12,
      img: img12,
    },
    {
      id: 13,
      img: img13,
    },
    {
      id: 14,
      img: img14,
    },
  ];
  return (
    <>
      <section className="gallery-section">
        <div className="gallery-heading">
          <h2>
            Moments That <span>Last Forever</span>
          </h2>
          <p>
            Every picture tells a story. Explore the beautiful memories of our
            unforgettable journeys.
          </p>
        </div>

        <div className="gallery-grid">
          {gallary.map((item) => (
            <div className="gallery-card" key={item.id}>
              <img src={item.img} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
