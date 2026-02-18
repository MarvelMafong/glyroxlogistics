import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/layout/Navbar.jsx";
import Footer from "../../components/layout/Footer.jsx";
import "./BlogPost.css";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { FiCopy, FiCheck, FiShare2 } from "react-icons/fi";
import { FaWhatsapp, FaFacebook, FaXTwitter, FaLinkedin } from "react-icons/fa6";

const postMap = {
  "reduce-delivery-delays": {
    title: "How to reduce delivery delays with proactive tracking",
    date: "Jan 12, 2026",
    image: "/blog/featured.webp",
    content: [
      "Delivery delays rarely begin at the delivery door. Most of the damage happens earlier—when small exceptions are ignored until they become urgent problems.",
      "A clean operations workflow is simple: detect → classify → notify → resolve → confirm. The winning teams don’t “work harder,” they make exceptions impossible to miss.",
      "Start by defining what counts as an exception for your lane: missed scans, route deviation, extended customs hold, failed delivery attempt, or warehouse dwell time beyond your normal window.",
      "Then create a predictable communication rhythm. Customers don’t need constant noise. They need clarity: what happened, what it means, what you’re doing, and when the next update is coming.",
      "In Glyrox, we’re building tracking views that highlight exceptions first, so teams spend time fixing issues—not hunting for them.",
      "If you want fewer angry calls, reduce surprises. Surprises come from silence. Silence comes from slow visibility. Visibility is the real advantage.",
    ],
  },
  "air-vs-ocean-freight": {
    title: "Air vs Ocean freight: choosing the right lane",
    date: "Jan 06, 2026",
    image: "/blog/b1.webp",
    content: [
      "Air freight is speed. Ocean freight is scale. The best choice depends on urgency, volume, and how painful stockouts are for your business.",
      "If a product drives daily sales or is tied to a campaign, air can protect revenue even when it costs more. If it’s replenishment stock, ocean usually wins on cost efficiency.",
      "A simple rule: pay for air when time is more expensive than transport. Pay for ocean when transport is more expensive than time.",
      "Also consider customs predictability. Some routes behave better by ocean, others by air, depending on documentation and inspection leads.",
      "The smartest teams plan mixed lanes: ocean for base inventory, air as a controlled “shock absorber” when forecasts shift.",
    ],
  },
  "customs-clearance-checklist": {
    title: "Customs clearance checklist for smoother imports",
    date: "Dec 28, 2025",
    image: "/blog/b2.webp",
    content: [
      "Customs delays are usually not random. They’re caused by missing documents, mismatched invoice values, unclear consignee details, or incorrect HS codes.",
      "Before shipment, confirm: commercial invoice, packing list, correct HS codes, consignee ID details, and clear incoterms.",
      "Match quantities and weights across all documents. Small mismatches create big suspicion and slow reviews.",
      "Pre-alert your broker early. The fastest clearances happen when paperwork arrives before the cargo does.",
      "If your lane has frequent inspections, build that lead time into ETA messaging so customers don’t feel lied to.",
    ],
  },
  "tracking-numbers-explained": {
    title: "Tracking numbers explained: what they mean",
    date: "Dec 18, 2025",
    image: "/blog/b3.webp",
    content: [
      "Tracking formats differ by carrier and route because each operator uses their own scanning and labeling conventions.",
      "What matters is not the format—it’s the meaning of the events behind the number: created, received, in transit, at hub, customs, out for delivery, delivered.",
      "Customers get confused when statuses are noisy. Your job is to translate chaos into clarity.",
      "In Glyrox, we keep statuses clean and human: label created → in transit → customs → out for delivery → delivered.",
      "If a scan goes quiet, the right update isn’t panic. It’s context: what’s normal for this lane, and when escalation begins.",
    ],
  },
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = postMap[slug];
  const [copied, setCopied] = useState(false);

  const canonical = useMemo(() => {
    const origin = window.location.origin;
    return `${origin}/blog/${slug}`;
  }, [slug]);

  const share = useMemo(() => {
    const text = encodeURIComponent(post?.title || "Glyrox Blog");
    const url = encodeURIComponent(canonical);

    return {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      x: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    };
  }, [canonical, post?.title]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(canonical);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = canonical;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    }
  };

  if (!post) {
    return (
      <>
        <Navbar />
        <main className="section">
          <div className="container">
            <div className="card" style={{ padding: 18 }}>
              <h1 style={{ margin: 0 }}>Post not found</h1>
              <p className="small-muted" style={{ marginTop: 8 }}>
                This blog post doesn’t exist yet.
              </p>
              <Link
                className="btn btn-dark"
                to="/blog"
                style={{ marginTop: 12, display: "inline-flex" }}
              >
                Back to Blog
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | Glyrox Blog</title>
        <meta name="description" content={post.content?.[0] || "Glyrox logistics blog post."} />
        <link rel="canonical" href={`/blog/${slug}`} />
      </Helmet>

      <Navbar />

      <main className="section">
        <div className="container">
          <div className="postTop">
            <Link className="postBack" to="/blog">← Back to Blog</Link>
            <p className="blogMeta">{post.date}</p>
          </div>

          <motion.h1
            className="postTitle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {post.title}
          </motion.h1>

          {/* Premium Share Bar */}
          <div className="postShare card">
            <div className="postShareLeft">
              <span className="postShareLabel"><FiShare2 /> Share</span>
              <a className="shareBtn" href={share.whatsapp} target="_blank" rel="noreferrer">
                <FaWhatsapp /> WhatsApp
              </a>
              <a className="shareBtn" href={share.x} target="_blank" rel="noreferrer">
                <FaXTwitter /> X
              </a>
              <a className="shareBtn" href={share.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedin /> LinkedIn
              </a>
              <a className="shareBtn" href={share.facebook} target="_blank" rel="noreferrer">
                <FaFacebook /> Facebook
              </a>
            </div>

            <button className="copyBtn" onClick={copyLink} type="button">
              {copied ? <FiCheck /> : <FiCopy />}
              {copied ? "Copied" : "Copy link"}
            </button>
          </div>

          <motion.div
            className="postHero"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <img className="postHeroImg" src={post.image} alt={post.title} />
          </motion.div>

          <div className="postBody card">
            {post.content.map((p, i) => (
              <p key={i} className="postP">{p}</p>
            ))}
          </div>

          <div className="postBottomNav">
            <Link className="btn btn-dark" to="/blog">Back to Blog</Link>
            <button className="btn" type="button" onClick={copyLink}>
              {copied ? "Copied ✓" : "Copy link"}
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
