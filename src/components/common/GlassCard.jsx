import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', onClick = null, glow = false }) => {
  return (
    <motion.div
      whileHover={onClick ? { scale: 1.02 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`
        relative overflow-hidden
        bg-white/10 backdrop-blur-xl
        border border-white/20
        rounded-3xl
        shadow-2xl
        ${glow ? 'before:absolute before:inset-0 before:bg-gradient-to-r before:from-purple-500/20 before:to-blue-500/20 before:blur-xl' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
