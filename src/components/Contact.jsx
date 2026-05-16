import React from 'react';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>Contact</h1>
      <p>Reach out to discuss projects, collaborations, or feedback.</p>

      <div className="contact-box">
        <h2>Get In Touch</h2>
        <p>I'm available for freelance work, portfolio reviews, and collaboration requests.</p>
        <ul>
          <li>📧 Email: <a href="mailto:kerrykiambi06@gmail.com">kerrykiambi06@gmail.com</a></li>
          <li>📞 Phone: +254 700 000 000</li>
          <li>🕒 Availability: Mon–Fri, 9am–5pm</li>
        </ul>
      </div>
    </div>
  );
};

export default Contact;
