import { motion } from "framer-motion";

export default function GlassCard({
  children,
  className = "",
  hover = true,
  as: Tag = motion.div,
  ...rest
}) {
  return (
    <Tag
      className={`glass-panel p-6 sm:p-8 ${
        hover
          ? "transition-all duration-500 hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-glow-blue"
          : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
