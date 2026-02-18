import "./Navbar.css";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { useEffect, useState } from "react";
import logo from "../../assets/images/glyroxlogo.webp";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navClass = ({ isActive }) => "navLink" + (isActive ? " active" : "");

  // Smooth scroll helper (works even if you're currently on /quote etc.)
  function goSection(id) {
    setOpen(false);

    const scrollNow = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scrollNow, 80);
    } else {
      scrollNow();
    }
  }

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <header className="navWrap">
      <div className="container navInner">
        {/* Brand */}
        <Link to="/" className="brand" aria-label="Glyrox home">
          <img src={logo} alt="Glyrox" className="brandLogo" />
        </Link>

        {/* Desktop nav */}
        <nav className="nav hide-mobile" aria-label="Main navigation"> 
          <button className="navLink" type="button" onClick={() => goSection("hero")}>
            Home
          </button>
          <button className="navLink" type="button" onClick={() => goSection("services")}>
            Services
          </button>
          <button className="navLink" type="button" onClick={() => goSection("why")}>
            Why Choose Us
          </button>
          <button className="navLink" type="button" onClick={() => goSection("process")}>
            Process
          </button>
          <button className="navLink" type="button" onClick={() => goSection("testimonials")}>
            Testimonials
          </button>
          <button className="navLink" type="button" onClick={() => goSection("faq")}>
            FAQ
          </button>
          <button className="navLink" type="button" onClick={() => goSection("blog")}>
            Blog
          </button>
          <button className="navLink" type="button" onClick={() => goSection("contact")}>
            Contact
          </button>
        </nav>

        {/* Desktop actions (KEEP class names) */}
        <div className="navActions hide-mobile">
          <button
            className="btn btn-dark"
            type="button"
            onClick={() => id="hero" && document.getElementById("track")?.scrollIntoView({ behavior: "smooth", block: "start" })}
          >
            Track shipment
          </button>

          <button
            className="btn btn-primary"
            type="button"
            onClick={() => goSection("quote")}
          >
            Request a quote
          </button>
        </div>

        {/* Burger */}
        <button
          className="burger"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open ? "true" : "false"}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open ? (
        <div className="mobileMenu">
          <div className="container mobileInner">
            <button className="navLink" type="button" onClick={() => goSection("hero")}>Home</button>
            <button className="navLink" type="button" onClick={() => goSection("services")}>Services</button>
            <button className="navLink" type="button" onClick={() => goSection("why")}>Why Choose Us</button>
            <button className="navLink" type="button" onClick={() => goSection("process")}>Process</button>
            <button className="navLink" type="button" onClick={() => goSection("testimonials")}>Testimonials</button>
            <button className="navLink" type="button" onClick={() => goSection("faq")}>FAQ</button>
            <button className="navLink" type="button" onClick={() => goSection("blog")}>Blog</button>
            <button className="navLink" type="button" onClick={() => goSection("contact")}>Contact</button>

            {/* make the button scroll to hero everytime  */}
            <div className="mobileBtns" id="hero">
              <button className="btn btn-dark" type="button" onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                Track shipment
              </button>
              <button className="btn btn-primary" type="button" onClick={() => goSection("quote")}>
                Request a quote
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
