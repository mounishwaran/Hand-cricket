import { motion } from 'framer-motion';

const Card = ({
  children,
  className = '',
  hover = false,
  onClick,
  ...props
}) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hover ? { scale: 1.02 } : {}}
      whileTap={hover && onClick ? { scale: 0.98 } : {}}
      className={`
        bg-white/10 backdrop-blur-lg
        border border-white/20
        rounded-2xl p-6
        shadow-xl
        ${hover && onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
