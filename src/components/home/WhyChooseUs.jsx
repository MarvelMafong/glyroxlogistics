import "./WhyChoose.css";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

export default function WhyChoose() {
  return (
    <section className="whySection" id="why">
      <div className="container whyGrid">

        <motion.div
          className="whyImageWrap"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img src="/why.jpeg" alt="Professional logistics coordination team at work" />
        </motion.div>

        <motion.div
          className="whyContent"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Why choose Glyrox</h2>

          <p className="whyIntro">
            We combine modern tracking technology with experienced logistics coordination.
            No guesswork. No vague updates. Just clear shipment visibility.
          </p>

          <div className="whyList">
            <div className="whyItem">
              <FiCheckCircle />
              <div>
                <h4>Real-time shipment updates</h4>
                <p>Track status changes instantly with structured milestone visibility.</p>
              </div>
            </div>

            <div className="whyItem">
              <FiCheckCircle />
              <div>
                <h4>US-based operations</h4>
                <p>Reliable freight handling with structured communication channels.</p>
              </div>
            </div>

            <div className="whyItem">
              <FiCheckCircle />
              <div>
                <h4>Dedicated support</h4>
                <p>Live chat + responsive assistance for shipment-related inquiries.</p>
              </div>
            </div>

            <div className="whyItem">
              <FiCheckCircle />
              <div>
                <h4>Secure handling process</h4>
                <p>Documented checkpoints from dispatch to delivery confirmation.</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
