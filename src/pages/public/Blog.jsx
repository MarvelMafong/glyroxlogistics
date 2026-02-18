import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../../components/layout/Navbar.jsx";
import Footer from "../../components/layout/Footer.jsx";
import "./Blog.css";

const posts = [
  {
    slug: "reduce-delivery-delays",
    title: "How to reduce delivery delays with proactive tracking",
    excerpt:
      "A practical workflow for spotting exceptions early and keeping customers informed without chaos.",
    date: "Jan 12, 2026",
    image: "/blog/featured.png",
  },
  {
    slug: "air-vs-ocean-freight",
    title: "Air vs Ocean freight: choosing the right lane",
    excerpt:
      "Cost, speed, customs. What matters most when selecting air or ocean for your shipment.",
    date: "Jan 06, 2026",
    image: "/blog/b1.webp",
  },
  {
    slug: "customs-clearance-checklist",
    title: "Customs clearance checklist for smoother imports",
    excerpt:
      "Documents, HS codes, and simple checks that help you avoid delays and surprise charges.",
    date: "Dec 28, 2025",
    image: "/blog/b2.webp",
  },
  {
    slug: "tracking-numbers-explained",
    title: "Tracking numbers explained: what they mean",
    excerpt:
      "Why formats differ, what status updates really mean, and when to contact support.",
    date: "Dec 18, 2025",
    image: "/blog/b3.webp",
  },
];

export default function Blog() {
  return (
    <>
      <Helmet>
        <title>Blog | Glyrox</title>
        <meta
          name="description"
          content="Logistics insights, shipping tips, and tracking updates from Glyrox."
        />
        <link rel="canonical" href="/blog" />
      </Helmet>

      <Navbar />

      <main className="section">
        <div className="container">
          <div className="blogPageHead">
            <div className="blogPageHeadTop">
              <div>
                <h1 className="blogPageTitle">Insights</h1>
                <p className="small-muted blogPageSub">
                  Short reads that answer real logistics questions in simple language.
                </p>
              </div>

              {/* ✅ back to home + scroll to the blog preview section */}
              <Link to="/" state={{ scrollTo: "blog" }} className="blogBackHome">
                Back to home
              </Link>
            </div>
          </div>

          <div className="blogList">
            {posts.map((p, idx) => (
              <motion.article
                key={p.slug}
                className="blogRow card"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <Link className="blogRowInner" to={`/blog/${p.slug}`}>
                  <div className="blogRowImgWrap">
                    <img className="blogRowImg" src={p.image} alt={p.title} />
                  </div>

                  <div className="blogRowBody">
                    <p className="blogMeta">{p.date}</p>
                    <h2 className="blogRowTitle">{p.title}</h2>
                    <p className="blogExcerpt">{p.excerpt}</p>
                    <span className="blogRead">Read more →</span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
