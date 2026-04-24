import { motion } from "framer-motion";

export default function InsightCard({ eyebrow, title, body }) {
  return (
    <motion.div
      className="card insight-card"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      <p className="eyebrow chart-eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <p>{body}</p>
    </motion.div>
  );
}
