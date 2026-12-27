import React, { useState } from "react";
import "../styles/destinationcard.css";
import { useNavigate } from "react-router-dom";

// Images for Destinations

import munnar from "../assest/destinations/munnar.png";
import vagamon from "../assest/destinations/vagamon.png";
import alleppy from "../assest/destinations/alleppy.png";
import kodaikanal from "../assest/destinations/kodaikanal.png";
import ooty from "../assest/destinations/ooty.png";
import trivandrum from "../assest/destinations/trivandrum.jpg";
import kochin from "../assest/destinations/kochi.jpg";
import chennai from "../assest/destinations/chennai.png";
import Mysore from "../assest/destinations/mysore.jpg";
import coorg from "../assest/destinations/coorg.jpg";
import chikmangalore from "../assest/destinations/chikmangalore.jpg";
import Madurai from "../assest/destinations/madurai.jpg";
import thriuchendur from "../assest/destinations/thiruchendur.jpg";
import varkala from "../assest/destinations/varkala.jpg";
import kanyakumari from "../assest/destinations/kanyakumari.jpg";

export default function DestinationCard() {
  const [selectedState, setSelectedState] = useState("All");

  const navigate = useNavigate();

  const destinations = [
    {
      id: 1,
      name: "Munnar",
      img: munnar,
      desc: "Escape to the misty hills of Munnar, where endless emerald tea plantations meet cool, refreshing mountain air. Whether you are looking for a peaceful nature retreat, scenic viewpoints, or a memorable family getaway, Munnar offers the perfect blend of relaxation and adventure.",
      state: "Kerala",
    },
    {
      id: 2,
      name: "Vagamon",
      img: vagamon,
      desc: "Unwind in the tranquil hills of Vagamon, a hidden gem known for its rolling green meadows, misty pine forests, and peaceful atmosphere. Away from the crowds, it’s the ultimate getaway for nature lovers and weekend explorers.",
      state: "Kerala",
    },
    {
      id: 3,
      name: "Alleppy",
      img: alleppy,
      desc: "Drift through the tranquil backwaters of Alleppey, where palm-fringed canals, traditional houseboats, and golden sunsets create an unforgettable escape. Known as the it’s the ultimate destination to slow down and soak in Kerala’s natural beauty.",
      state: "Kerala",
    },
    {
      id: 4,
      name: "Trivandrum",
      img: trivandrum,
      desc: "Explore the coastal charm and royal heritage of Trivandrum, where golden beaches, ancient temples, and lush green hills come together. A vibrant gateway to South Kerala’s culture and scenic beauty.",
      state: "Kerala",
    },
    {
      id: 5,
      name: "Kochi",
      img: kochin,
      desc: "Experience the vibrant coastal charm of Kochi, the Queen of the Arabian Sea, where historic colonial streets, iconic Chinese fishing nets, and modern city life blend seamlessly.",
      state: "Kerala",
    },
    {
      id: 6,
      name: "Varkala",
      img: varkala,
      desc: "Unwind atop the dramatic red cliffs of Varkala, where golden sandy beaches, turquoise Arabian Sea waves, and laid-back cliffside cafes create the ultimate coastal escape.",
      state: "Kerala",
    },
    {
      id: 7,
      name: "Kodaikanal",
      img: kodaikanal,
      desc: "Escape into the misty charm of Kodaikanal, the Princess of Hill Stations, where serene lakes, dense pine forests, and dramatic valley views await. A peaceful mountain retreat made for slow mornings and refreshing escapes.",
      state: "Tamilnadu",
    },
    {
      id: 8,
      name: "Ooty",
      img: ooty,
      desc: "Discover the classic charm of OotyClick to open side panel for more information, the Queen of Hill Stations known for its rolling tea gardens, eucalyptus forests, and nostalgic toy train rides. A timeless mountain escape filled with cool breezes and scenic beauty.",
      state: "Tamilnadu",
    },
    {
      id: 9,
      name: "Chennai",
      img: chennai,
      desc: "Experience the vibrant spirit of Chennai, the Gateway to South India, where golden beaches, centuries-old temples, and rich Tamil heritage meet modern coastal charm.",
      state: "Tamilnadu",
    },
    {
      id: 10,
      name: "Thiruchendur",
      img: thriuchendur,
      desc: "Experience divine serenity by the sea at Thiruchendur, home to the iconic Subramanya Swamy Temple set right along the golden shores of the Bay of Bengal.",
      state: "Tamilnadu",
    },
    {
      id: 11,
      name: "Madurai",
      img: Madurai,
      desc: "Step into the timeless soul of Madurai, the Athens of the East,where towering temple gopurams, ancient Tamil heritage, and vibrant street life come alive.",
      state: "Tamilnadu",
    },
    {
      id: 12,
      name: "Kanyakumari",
      img: kanyakumari,
      desc: "Stand at the southernmost tip of mainland India in Kanyakumari, where three mighty oceans meet under breathtaking sunrises and golden sunsets.",
      state: "Tamilnadu",
    },
    {
      id: 13,
      name: "Coorg",
      img: coorg,
      desc: "Escape to the misty coffee estates of Coorg, the Scotland of India, where lush green hills, cascading waterfalls, and refreshing mountain air promise a peaceful retreat.",
      state: "Karnataka",
    },
    {
      id: 14,
      name: "Mysore",
      img: Mysore,
      desc: "Step into the royal grandeur of Mysore, the City of Palaces, where majestic heritage, illuminated gardens, and rich cultural traditions create a timeless getaway.",
      state: "Karnataka",
    },
    {
      id: 15,
      name: "Chikmangalore",
      img: chikmangalore,
      desc: "Wake up to the aroma of fresh coffee in Chikmagalur, the Coffee Land of Karnataka, where misty mountain peaks, lush estates, and serene trails await.",
      state: "Karnataka",
    },
  ];

  const filteredDestinations =
    selectedState === "All"
      ? destinations
      : destinations.filter(
          (item) => item.state=== selectedState,
        );

  return (
    <>
      <section className="destination-section">
        <div className="destination-heading">
          <span>EXPLORE OUR WORLD</span>
          <h1>Popular Destinations</h1>
          <p>Discover beautiful places and create unforgettable memories.</p>
        </div>

        {/* Filter Buttons */}
        <div className="filter-buttons">
          {["All", "Kerala", "Tamilnadu", "Karnataka"].map((state) => (
            <button
              key={state}
              className={selectedState === state ? "active" : ""}
              onClick={() => setSelectedState(state)}
            >
              {state === "Tamilnadu" ? "Tamil Nadu" : state}
            </button>
          ))}
        </div>

        {/* Destination Cards */}
        <div className="destination-container">
          {filteredDestinations.map((item) => (
            <div className="destination-card" key={item.id}>
              <div className="destination-image">
                <img src={item.img} alt={item.name} />
                <span className="destination-state">{item.state}</span>
              </div>

              <div className="destination-info">
                <h2>{item.name}</h2>
                <p>{item.desc}</p>
                <button
                  className="explore-btn"
                  onClick={() => navigate(`/destination/${item.name.toLowerCase()}`)}
                >
                  Explore Destinations
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
