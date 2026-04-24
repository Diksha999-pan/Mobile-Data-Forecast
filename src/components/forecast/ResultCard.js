import { motion } from "framer-motion";

export default function ResultCard({ title, value, unit, tone }) {
  return (
    <motion.div
      className={`card result-card ${tone}`}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      <p className="card-label">{title}</p>
      <div className="result-value">
        <strong>{value}</strong>
        <span>{unit}</span>
      </div>
    </motion.div>
  );
}
