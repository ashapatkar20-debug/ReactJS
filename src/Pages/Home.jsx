import Navbar from "../components/Navbar";
import hero from "../assets/house.png";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
 
      <div className="hero">

        <div className="left">

          <h3>Real Estate</h3>

          <h1>
            Find a Home
            <br />
            That Suits You!
          </h1>

          <p>
            Discover the perfect property for your family.
            We provide trusted real estate services
            with modern homes and affordable prices.
          </p>

          <button>Read More</button>

        </div>

        <div className="right">
          <img src={hero} alt="House" />
        </div>

      </div>
      <Footer />
    </>
  );
}

export default Home;