import React from "react";
import logo from "../assest/logo/logo1.png";
import "../styles/nabvar.css";

export default function Navbar() {
  const Navlinks = [
    {
      id: 1,
      name: "Home",
      link: "/",
    },
    {
      id: "2",
      name: "About us",
      link: "/about",
    },
    {
      id: 3,
      name: "Packages",
      link: "/packages",
    },
    {
      id: 4,
      name: "Gallery",
      link: "/gallery",
    },
    {
      id: 5,
      name: "Destinations",
      link: "/destinations",
    },
    {
      id: 6,
      name: "Contact Us",
      link: "/contact Us",
    },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <img src={logo} alt="logo" />
          <h3>Nadodigal <span>Holidays</span></h3>
        </div>

        <div>
          {Navlinks.map((item) => (
            <a key={item.id} href={item.link}>
              {item.name}
            </a>
          ))}
        </div>

        <div className="navbar-auth">
          <button>Login / Signup</button>
        </div>
      </nav>
    </>
  );
}
