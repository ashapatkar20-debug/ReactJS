function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <h3>Real Estate</h3>
        <p>Find your dream home with us. Trusted, fast and affordable services.</p>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Real Estate. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;