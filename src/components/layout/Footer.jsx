import "./Footer.css";
import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerGrid">
        <div>
          <div className="footerBrand">
            <span className="brandDot" />
            <span className="footerTitle">Glyrox</span>
          </div>
          <p className="footerText">
            US-based logistics tracking and freight coordination with clear updates,
            modern tools, and reliable support.
          </p>
        </div>

        <div>
          <p className="footerHead">Company</p>
          <div className="footerLinks">
            <Link to="/track">Track Shipment</Link>
            <Link to="/quote">Request Quote</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <p className="footerHead">Contact</p>
          <div className="footerContact">
            <span><FiPhone /> +1 (000) 000-0000</span>
            <span><FiMail /> support@glyrox.com</span>
            <span><FiMapPin /> United States</span>
          </div>
        </div>
      </div>

      <div className="container footerBottom">
        <span>© {new Date().getFullYear()} Glyrox. All rights reserved.</span>
      </div>
    </footer>
  );
}
