import "./FAQAccordion.css";
import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";

export default function FAQAccordion() {
  const reduceMotion = useReducedMotion();

  const items = useMemo(
    () => [
      {
        q: "Do I need an account to track a shipment?",
        a: "No. Tracking is public, so anyone with the tracking number can view the timeline. Accounts are only needed for admin dashboards and managing shipments.",
      },
      {
        q: "What if my tracking number shows “Not found”?",
        a: "This usually means the shipment was created but has not been scanned yet. Give it a little time, then try again. If it still shows not found, contact support so we can verify the number.",
      },
      {
        q: "How often do tracking updates refresh?",
        a: "Updates change as soon as a new scan or status is received. If a carrier has not scanned the package yet, the status may stay the same for a while.",
      },
      {
        q: "Why is my tracking stuck on the same status?",
        a: "It can happen when the shipment is moving but has not reached the next scan point yet. It can also happen during weekends, holidays, or customs checks for international shipments.",
      },

      {
        q: "What do common statuses like “In transit” mean?",
        a: "In transit means the shipment is moving between facilities or checkpoints. You will see a new milestone when the next scan is received.",
      },
      {
        q: "What does “Delivered” mean if I did not receive anything?",
        a: "Sometimes a delivery is marked delivered after it is dropped at a reception, neighbor, or pickup point. Contact support immediately so we can confirm the proof of delivery details and next steps.",
      },
      {
        q: "Can I change the delivery address after shipping?",
        a: "Sometimes yes, but it depends on the carrier and the shipment stage. Send support your tracking number and the new address details, and we will tell you what is possible.",
      },
      {
        q: "How do I get proof of delivery?",
        a: "Proof of delivery is the confirmation that a shipment reached the recipient, usually with date and time, and sometimes a signature or photo depending on the carrier settings.",
      },
      {
        q: "Do you support international shipments and customs?",
        a: "Yes. International shipments can take longer because customs may request extra checks or documents. We show the latest available milestone and you can contact support for help with clearance.",
      },
      {
        q: "Will I pay duties or taxes on international shipments?",
        a: "Sometimes. Duties depend on the destination country rules and the product category. If duties apply, the carrier or customs will usually notify the receiver before final delivery.",
      },
      {
        q: "What should I do if a package is delayed?",
        a: "First, check the last scan and expected timeline. If it is delayed beyond a reasonable window, contact support with your tracking number so we can help escalate it.",
      },
      {
        q: "What if my shipment arrives damaged?",
        a: "Take clear photos immediately, keep the packaging, and contact support. We will guide you on the carrier claim steps and what details are needed.",
      },
      {
        q: "Can I track multiple shipments at once?",
        a: "Yes. Track them one by one for now. If you need bulk tracking for a business, contact support and we can set you up with a better workflow.",
      },
      {
        q: "Can I request a quote without exact weight?",
        a: "Yes. You can submit an estimate and we will confirm details by email. If you do not know the exact weight, add a rough range in the note.",
      },
      {
        q: "How do I talk to support quickly?",
        a: "Use the Contact page or the live chat. Share your tracking number in your first message so we can help faster.",
      },
    ],
    []
  );

  const mini = useMemo(
    () => [
      "Clear timelines",
      "Fast support",
      "Mobile first UI",
      "Real time milestones",
      "Public tracking",
      "Proof of delivery help",
    ],
    []
  );

  const [open, setOpen] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? items : items.slice(0, 4);

  useEffect(() => {
    // if user collapses back to 4 and an item outside range was open, close it
    if (!showAll && open > 3) setOpen(-1);
  }, [showAll, open]);

  function toggle(i) {
    setOpen((prev) => (prev === i ? -1 : i));
  }

  return (
    <section id="faq" className="faq section">
      <div className="container faqGrid">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
          className="faqLeft"
        >
          <p className="faqKicker">FAQ</p>
          <h2 className="faqTitle">
            Answers that keep tracking <span className="faqAccent">simple</span>.
          </h2>
          <p className="faqSub">
            Everything customers ask, explained clearly. Built for speed, trust, and a premium logistics feel.
          </p>

          <div className="faqMini">
            {mini.map((t) => (
              <span key={t}>✔ {t}</span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="faqRight"
        >
          <div className="faqCard card">
            {visible.map((it, i) => {
              const isOpen = open === i;
              return (
                <div key={it.q} className={"faqItem" + (isOpen ? " open" : "")}>
                  <button
                    className="faqBtn"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    type="button"
                  >
                    <span className="faqQ">{it.q}</span>
                    <span className="faqIcon" aria-hidden="true">
                      {isOpen ? <FiMinus /> : <FiPlus />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="content"
                        initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="faqAWrap"
                      >
                        <div className="faqA">{it.a}</div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}

            <div className="faqMoreRow">
              <button
                type="button"
                className="btn btn-dark faqMoreBtn"
                onClick={() => setShowAll((v) => !v)}
              >
                {showAll ? "Show fewer questions" : "See more questions"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
