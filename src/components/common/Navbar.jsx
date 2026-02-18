import "./Navbar.css";
import { FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import logo from "../../assets/images/glyroxlogo.webp";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  }

  return (
    <header className="navWrap">
      <div className="container navInner">

        {/* Logo */}
        <button onClick={() => scrollTo("home")} className="brand" style={{ background: "none", border: "none", cursor: "pointer" }}>
          <img src={logo} alt="Glyrox" style={{ height: 32 }} />
        </button>

        {/* Desktop Nav */}
        <nav className="nav hide-mobile">
          <button className="navLink" onClick={() => scrollTo("home")}>Home</button>
          <button className="navLink" onClick={() => scrollTo("services")}>Services</button>
          <button className="navLink" onClick={() => scrollTo("why")}>Why Choose Us</button>
          <button className="navLink" onClick={() => scrollTo("process")}>Process</button>
          <button className="navLink" onClick={() => scrollTo("testimonials")}>Testimonials</button>
          <button className="navLink" onClick={() => scrollTo("faq")}>FAQ</button>
          <button className="navLink" onClick={() => scrollTo("blog")}>Blog</button>
          <button className="navLink" onClick={() => scrollTo("contact")}>Contact</button>
        </nav>

        {/* Action Buttons */}
        <div className="navActions hide-mobile">
          <button className="btn btn-dark" onClick={() => scrollTo("home")}>
            Track shipment
          </button>
          <button className="btn btn-primary" onClick={() => scrollTo("contact")}>
            Request a quote
          </button>
        </div>

        {/* Burger */}
        <button className="burger" onClick={() => setOpen(v => !v)} aria-label="Menu">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="mobileMenu">
          <div className="container mobileInner">

            <button className="navLink" onClick={() => scrollTo("home")}>Home</button>
            <button className="navLink" onClick={() => scrollTo("services")}>Services</button>
            <button className="navLink" onClick={() => scrollTo("why")}>Why Choose Us</button>
            <button className="navLink" onClick={() => scrollTo("process")}>Process</button>
            <button className="navLink" onClick={() => scrollTo("testimonials")}>Testimonials</button>
            <button className="navLink" onClick={() => scrollTo("faq")}>FAQ</button>
            <button className="navLink" onClick={() => scrollTo("blog")}>Blog</button>
            <button className="navLink" onClick={() => scrollTo("contact")}>Contact</button>

            <div className="mobileBtns">
              <button className="btn btn-dark" onClick={() => scrollTo("home")}>
                Track shipment
              </button>
              <button className="btn btn-primary" onClick={() => scrollTo("contact")}>
                Request a quote
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
