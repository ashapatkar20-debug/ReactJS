import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Services() {
  return (
    <>
      <Navbar />

      <div className="page">
        <h1>Our Services</h1>

        <div className="services-container">

          <div className="service-card">
            <h2>🏠 Buy Property</h2>
            <p>
              Find your dream home from our wide collection
              of premium properties.
            </p>
          </div>

          <div className="service-card">
            <h2>🏢 Rent Property</h2>
            <p>
              Affordable apartments and houses available
              for rent.
            </p>
          </div>

          <div className="service-card">
            <h2>💰 Property Sale</h2>
            <p>
              Sell your property quickly with our trusted
              real estate experts.
            </p>
          </div>

          <div className="service-card">
            <h2>📋 Property Consultation</h2>
            <p>
              Get expert advice before buying or investing.
            </p>
          </div>

        </div>
      </div>
      <Footer />s
    </>
  );
}

export default Services;