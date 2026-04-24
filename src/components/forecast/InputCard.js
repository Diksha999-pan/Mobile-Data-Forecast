import { motion } from "framer-motion";

export default function InputCard({ label, value, setValue, unit }) {
  return (
    <motion.label
      className="card input-card"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      <span className="card-label">{label}</span>
      <div className="input-wrap">
        <input
          type="number"
          min="0"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <span className="input-unit">{unit}</span>
      </div>
    </motion.label>
  );
}
