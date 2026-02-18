import "./QuoteTestimonials.css";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";

export default function QuoteTestimonials() {
  const items = useMemo(
    () => [
      {
        name: "Ethan Brooks",
        role: "Operations Lead",
        rating: 5,
        text:
          "Glyrox makes shipment updates feel clear and professional. The timeline is easy for customers and reduces support tickets.",
        img: "/test1.webp",
      },
      {
        name: "Sophia Carter",
        role: "Procurement Manager",
        rating: 4,
        text:
          "Fast status visibility, clean UI, and great communication. We can track confidently without chasing endless emails.",
        img: "/test2.webp",
      },
      {
        name: "Noah Mitchell",
        role: "Warehouse Supervisor",
        rating: 5,
        text:
          "The tracking experience is smooth on mobile. The updates feel real-time and the design feels like a serious logistics brand.",
        img: "/test3.webp",
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  function goNext() {
    setDirection(1);
    setIndex((v) => (v + 1) % items.length);
  }

  function goPrev() {
    setDirection(-1);
    setIndex((v) => (v - 1 + items.length) % items.length);
  }

  useEffect(() => {
    if (paused) return;
    const id = setInterval(goNext, 3800);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  const current = items[index];

  const variants = {
    enter: (dir) => ({
      opacity: 0,
      y: dir > 0 ? 14 : -14,
      filter: "blur(2px)",
    }),
    center: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.35, ease: "easeOut" },
    },
    exit: (dir) => ({
      opacity: 0,
      y: dir > 0 ? -14 : 14,
      filter: "blur(2px)",
      transition: { duration: 0.25, ease: "easeIn" },
    }),
  };

  return (
    <section className="qt section" id="testimonials">
      <div className="container">
        <div className="qtHead">
          <div>
            <p className="qtKicker">Testimonials</p>
            <h2 className="qtTitle">
              Trusted by teams that ship <span className="qtAccent">daily</span>.
            </h2>
            <p className="qtSub">
              Real feedback from operations teams using shipment tracking and milestone updates.
            </p>
          </div>

          <div className="qtControls">
            <button className="qtBtn" onClick={goPrev} aria-label="Previous testimonial">
              <FiChevronLeft />
            </button>
            <button className="qtBtn" onClick={goNext} aria-label="Next testimonial">
              <FiChevronRight />
            </button>
          </div>
        </div>

        <div
          className="qtGrid"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left: image */}
          <div className="qtMedia">
            <div className="qtMediaInner">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.img}
                  src={current.img}
                  alt={`Testimonial from ${current.name}`}
                  className="qtImg"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.35 }}
                />
              </AnimatePresence>

              <div className="qtBadge">Verified client</div>
            </div>
          </div>

          {/* Right: testimonial */}
          <div className="qtCard">
            <div className="qtStars" aria-label={`${current.rating} star rating`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar key={i} className={i < current.rating ? "filled" : "empty"} />
              ))}
              <span className="qtRatingText">{current.rating}.0</span>
            </div>

            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={index}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="qtBody"
              >
                <p className="qtText">“{current.text}”</p>

                <div className="qtPerson">
                  <div className="qtAvatar">
                    {current.name
                      .split(" ")
                      .map((s) => s[0])
                      .slice(0, 2)
                      .join("")}
                  </div>

                  <div>
                    <p className="qtName">{current.name}</p>
                    <p className="qtRole">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="qtDots" role="tablist" aria-label="Testimonials">
              {items.map((_, i) => (
                <button
                  key={i}
                  className={"qtDot" + (i === index ? " active" : "")}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
