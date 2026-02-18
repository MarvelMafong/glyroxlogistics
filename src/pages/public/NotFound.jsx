import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar.jsx";
import Footer from "../../components/layout/Footer.jsx";

export default function NotFound(){
  return (
    <>
      <Helmet>
        <title>Page Not Found | Glyrox</title>
      </Helmet>

      <Navbar />
      <main className="section">
        <div className="container">
          <div className="card" style={{ padding: 18 }}>
            <h1 style={{ margin: 0 }}>Page not found</h1>
            <p className="small-muted" style={{ marginTop: 8 }}>
              The page you’re looking for doesn’t exist. Use the navigation or go back home.
            </p>
            <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="btn btn-dark" to="/">Back home</Link>
              <Link className="btn btn-primary" to="/track">Track shipment</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
