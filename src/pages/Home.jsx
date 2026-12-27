import React from "react";
import bg from "../assest/bg2.png";
import "../styles/Home.css";
import DestinationCard from "../Component/DestinationCard";
import Gallary from "../Component/Gallary";
import WhyChoose from "../Component/WhyChoose";
import Feedback from "../Component/Feedback";
import Enquiry from "../Component/Enquiry";


export default function Home() {
  return (
    <>
      <div className="home-container">
        {/* Hero Section */}
        <section
          className="hero-section"
          style={{ backgroundImage: `url(${bg})` }}
        >
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <span className="hero-tag">YOUR JOURNEY BEGINS HERE</span>

            <h1>
              Explore The World,
              <br />
              Create <span>Memories.</span>
            </h1>

            <p>
              Discover beautiful destinations and unforgettable journeys with <span>Nadodigal Holidays.</span>
            </p>

            <div className="hero-search">
              <div className="search-input">
                <span>📍</span>
                <input type="text" placeholder="Where do you want to go?" />
              </div>

              <button className="explore-btn">Explore Packages →</button>
            </div>
          </div>
        </section>

        {/* Popular Destinations */}
        <DestinationCard />

        {/* Gallary */}
        <Gallary/>

        {/* Why Choose Us */}
        <WhyChoose/>

        {/* Testimonial */}
        <Feedback/>

        {/* Enquiry Form */}
        <Enquiry/>
        
      </div>
    </>
  );
}
