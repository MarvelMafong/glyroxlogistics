import "./BlogPreview.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const posts = [
  {
    slug: "reduce-delivery-delays",
    title: "How to reduce delivery delays with proactive tracking",
    excerpt:
      "A practical workflow for spotting exceptions early and keeping customers informed without chaos.",
    date: "Jan 12, 2026",
    image: "/blog/featured.png",
    featured: true,
  },
  {
    slug: "air-vs-ocean-freight",
    title: "Air vs Ocean freight: choosing the right lane",
    excerpt:
      "Cost, speed, customs. What matters most when picking air or ocean for your shipment.",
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
      "Why formats differ, what updates really mean, and when to contact support.",
    date: "Dec 18, 2025",
    image: "/blog/b3.webp",
  },
];

export default function BlogPreview() {
  const featured = posts.find((p) => p.featured);
  const small = posts.filter((p) => !p.featured).slice(0, 2); // ✅ only 2 on the right

  return (
    <section id="blog" className="section blogSection">
      <div className="container">
        <div className="blogHead">
          <div>
            <p className="blogKicker">Insights</p>
            <h2 className="blogTitle">Shipping tips, tracking updates, logistics clarity</h2>
            <p className="blogSub">
              Short reads that answer real questions customers and logistics teams ask every day.
            </p>
          </div>

          {/* ✅ go to Blog list page */}
          <Link className="blogAll" to="/blog">
            View all <FiArrowRight />
          </Link>
        </div>

        <div className="blogGrid">
          {/* Featured */}
          <motion.article
            className="blogFeatured card"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <Link to={`/blog/${featured.slug}`} className="blogFeaturedInner">
              <div className="blogFeaturedImgWrap">
                <img className="blogFeaturedImg" src={featured.image} alt={featured.title} />
              </div>

              <div className="blogFeaturedBody">
                <p className="blogMeta">{featured.date}</p>
                <h3 className="blogCardTitle">{featured.title}</h3>
                <p className="blogExcerpt">{featured.excerpt}</p>
                <span className="blogRead">
                  Read article <FiArrowRight />
                </span>
              </div>
            </Link>
          </motion.article>

          {/* Right column: only 2 */}
          <div className="blogSmallGrid">
            {small.map((p, idx) => (
              <motion.article
                key={p.slug}
                className="blogCard card"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link to={`/blog/${p.slug}`} className="blogCardInner">
                  <div className="blogImgWrap">
                    <img className="blogImg" src={p.image} alt={p.title} />
                  </div>
                  <div className="blogBody">
                    <p className="blogMeta">{p.date}</p>
                    <h3 className="blogCardTitle">{p.title}</h3>
                    <p className="blogExcerpt">{p.excerpt}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
