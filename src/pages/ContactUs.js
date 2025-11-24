import React, { useState } from "react";
import BookShop from "../assetes/BookShop.jpeg";
import "../styles/Contact.css";

function Contact() {
  const [state, setState] = useState({
    fname: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setState({ ...state, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // prevents page reload
    alert(JSON.stringify(state, null, 2));
  };

  return (
    <div className="contact">
      <div
        className="leftSide"
        style={{ backgroundImage: `url(${BookShop})` }}
      ></div>

      <div className="rightSide">
        <h1>Contact Us</h1>

        <form id="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input
            name="fname"
            placeholder="Enter full name..."
            type="text"
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            name="email"
            placeholder="Enter email..."
            type="email"
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            rows="6"
            placeholder="Type your message..."
            name="message"
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
