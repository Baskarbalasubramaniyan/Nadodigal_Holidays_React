import React, { useState } from "react";
import "../styles/enquiry.css";

export default function Enquiry() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [phone, setphone] = useState("");
  const [destination, setdestination] = useState("");
  const [traveldate, settraveldate] = useState("");
  const [travellers, settravellers] = useState("");
  const [message, setmessage] = useState("");

  const [error, seterror] = useState({});

  // Today's Date
  const today = new Date().toISOString().split("T")[0];

  // Form Validation
  const validateForm = () => {
    let newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone = "Enter a valid 10 digit phone number";
    }

    if (!destination) {
      newErrors.destination = "Please select destination";
    }

    if (!traveldate) {
      newErrors.travelDate = "Please select travel date";
    } else if (traveldate < today) {
      newErrors.travelDate = "Travel date cannot be in the past";
    }

    if (!travellers || Number(travellers) < 1) {
      newErrors.travellers = "Minimum 1 traveller required";
    }

    if (!message.trim()) {
      newErrors.message = "Message is required";
    }

    seterror(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      alert("Enquiry Submitted Successfully!");

      // Reset Form
      setname("");
      setemail("");
      setphone("");
      setdestination("");
      settraveldate("");
      settravellers("");
      setmessage("");
      seterror({});
    }
  };

  return (
    <section className="enquiry-section">
      {/* Heading */}
      <div className="enquiry-heading">
        <span>GET IN TOUCH</span>
        <h2>
          Let's Plan Your <span>Journey</span>
        </h2>
        <p>Have a trip in mind? Let us make it unforgettable.</p>
      </div>

      <div className="enquiry-main">
        {/* LEFT CONTACT DETAILS */}
        <div className="enquiry-contact">
          <span className="contact-tag">CONTACT US</span>

          <h2>Let's Start Your Next Adventure</h2>

          <p className="contact-description">
            Have questions about our travel packages? Get in touch with us. We
            are always happy to help you plan your perfect trip.
          </p>

          <div className="contact-item">
            <div className="contact-icon">
              <i className="bi bi-telephone"></i>
            </div>
            <div>
              <h4>Call Us</h4>
              <p>+91 90252 36592</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <i className="bi bi-envelope"></i>
            </div>
            <div>
              <h4>Email Us</h4>
              <p>nadodigalholidays@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <i className="bi bi-geo-alt"></i>
            </div>
            <div>
              <h4>Our Location</h4>
              <p>Aruppukottai, Virudhunagar, Tamil Nadu, India</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <i className="bi bi-clock"></i>
            </div>
            <div>
              <h4>Working Hours</h4>
              <p>Monday - Saturday</p>
            </div>
          </div>
        </div>

        {/* RIGHT ENQUIRY FORM */}
        <div className="enquiry-form-container">
          <h2>Send Your Enquiry</h2>

          <p>Fill in your details and we'll contact you shortly.</p>

          <form className="enquiry-form" onSubmit={handleSubmit}>
            {/* Name */}
            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setname(e.target.value)}
              />

              {error.name && <p className="error">{error.name}</p>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setemail(e.target.value)}
              />

              {error.email && <p className="error">{error.email}</p>}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label>Phone Number</label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                maxLength="10"
                onChange={(e) => setphone(e.target.value)}
              />

              {error.phone && <p className="error">{error.phone}</p>}
            </div>

            {/* Destination */}
            <div className="form-group">
              <label>Select Destination</label>

              <select
                value={destination}
                onChange={(e) => setdestination(e.target.value)}
              >
                <option value="">Choose destination</option>
                <option value="Munnar">Munnar</option>
                <option value="Vagamon">Vagamon</option>
                <option value="Kochi">Kochi</option>
                <option value="Alleppy">Alleppy</option>
                <option value="Varkala">Varkala</option>
                <option value="Trivandrum">Trivandrum</option>
                <option value="Kanyakumari">Kanyakumari</option>
                <option value="Thiruchendur">Thiruchendur</option>
                <option value="Madurai">Madurai</option>
                <option value="Chennai">Chennai</option>
                <option value="Mahabalipuram">Mahabalipuram</option>
                <option value="Ooty">Ooty</option>
                <option value="Kodaikanal">Kodaikanal</option>
                <option value="Mysore">Mysore</option>
                <option value="Coorg">Coorg</option>
                <option value="Chikmagalore">Chikmagalore</option>
                <option value="Bangalore">Bangalore</option>
              </select>

              {error.destination && (
                <p className="error">{error.destination}</p>
              )}
            </div>

            {/* Travel Date */}
            <div className="form-group">
              <label>Travel Date</label>

              <input
                type="date"
                min={today}
                value={traveldate}
                onChange={(e) => settraveldate(e.target.value)}
              />

              {error.travelDate && <p className="error">{error.travelDate}</p>}
            </div>

            {/* Travellers */}
            <div className="form-group">
              <label>Number of Travellers</label>

              <input
                type="number"
                min="1"
                placeholder="No. of travellers"
                value={travellers}
                onChange={(e) => settravellers(e.target.value)}
              />

              {error.travellers && <p className="error">{error.travellers}</p>}
            </div>

            {/* Message */}
            <div className="form-group full-width">
              <label>Message</label>

              <textarea
                placeholder="Tell us about your travel plans..."
                value={message}
                onChange={(e) => setmessage(e.target.value)}
              ></textarea>

              {error.message && <p className="error">{error.message}</p>}
            </div>

            {/* Submit Button */}
            <button type="submit" className="enquiry-btn">
              Send Enquiry
              <i className="bi bi-arrow-right"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
