import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Contact() {
  return (
    <>
      <Navbar />

      <div className="page contact-wrapper">

        <h1>Contact Us</h1>

        <p className="contact-subtitle">
          We’d love to hear from you. Fill out the form below.
        </p>

        <div className="contact-container">

          {/* LEFT SIDE IMAGE */}
          <div className="contact-left">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="Contact"
            />
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="contact-right">

            <form className="contact-form">

              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <input type="text" placeholder="Subject" />

              <textarea placeholder="Write your message..."></textarea>

              <button type="submit">Send Message</button>

            </form>

          </div>

        </div>

      </div>
      <Footer />
    </>
  );
}

export default Contact;