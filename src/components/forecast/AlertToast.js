import { motion } from "framer-motion";

export default function AlertToast({ alert }) {
  if (!alert) {
    return null;
  }

  return (
    <motion.div
      className={`alert-toast ${alert.level}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05 }}
    >
      <div className="alert-icon">{alert.level === "warning" ? "!" : "i"}</div>
      <div className="alert-copy">
        <strong>{alert.title}</strong>
        <span>{alert.body}</span>
      </div>
    </motion.div>
  );
}
