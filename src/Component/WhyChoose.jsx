import "bootstrap-icons/font/bootstrap-icons.css";

import React from "react";
import "../styles/whychoose.css"

export default function WhyChoose() {
  const why_choose = [
    {
      id: 1,
      name: "Safe & Secure",
      icon: "bi bi-shield-check",
      desc: "Safe Travel Experience",
    },
    {
      id: 2,
      name: "Affordable Packages",
      icon: "bi bi-wallet2",
      desc: "Budget Friendly Trips",
    },
    {
      id: 3,
      name: "Expert Team",
      icon: "bi bi-people",
      desc: "Experienced Travel support",
    },
    {
      id: 4,
      name: "24/7 Support",
      icon: "bi bi-headset",
      desc: "Always availabe to Help",
    },
  ];
  return (
    <section className="why-choose-section">
      <div className="why-heading">
        <h2>
          Why Choose <span>Us?</span>
        </h2>
        <p>
          Making every journey special with comfort, care and unforgettable
          experiences.
        </p>
      </div>

      {why_choose.map((item) => (
        <div className="why-card" key={item.id}>
          <i className={item.icon}></i>
          <h2>{item.name}</h2>
          <p>{item.desc}</p>
        </div>
      ))}
    </section>
  );
}
