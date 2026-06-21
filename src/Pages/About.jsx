import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function About() {
  return (
    <>
      <Navbar />

      <div className="page">

        <h1>About Our Company</h1>

        <p className="about-text">
          We are one of the most trusted real estate companies,
          helping families find their perfect homes for over
          10 years.
        </p>

        <div className="about-cards">

          <div className="about-card">
            <h2>500+</h2>
            <p>Properties Sold</p>
          </div>

          <div className="about-card">
            <h2>1000+</h2>
            <p>Happy Customers</p>
          </div>

          <div className="about-card">
            <h2>10+</h2>
            <p>Years Experience</p>
          </div>

        </div>

        <div className="mission">
          <h2>Our Mission</h2>

          <p>
            Our mission is to provide affordable,
            modern and comfortable homes while
            maintaining complete transparency
            with our clients.
          </p>
        </div>

      </div>
      <Footer />
    </>
  );
}

export default About;