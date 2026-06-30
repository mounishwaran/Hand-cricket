import { motion } from 'framer-motion';

const Timer = ({ seconds, maxSeconds = 5, className = '' }) => {
  const percentage = (seconds / maxSeconds) * 100;
  const isLow = seconds <= 2;

  return (
    <div className={`text-center ${className}`}>
      <motion.div
        className="relative w-24 h-24 mx-auto"
        initial={{ scale: 1 }}
        animate={{ scale: isLow ? [1, 1.1, 1] : 1 }}
        transition={{ duration: 0.5, repeat: isLow ? Infinity : 0 }}
      >
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
            fill="none"
          />
          <motion.circle
            cx="48"
            cy="48"
            r="40"
            stroke={isLow ? '#EF4444' : '#EAB308'}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 1 }}
            animate={{ pathLength: percentage / 100 }}
            transition={{ duration: 1 }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-4xl font-bold ${isLow ? 'text-red-400' : 'text-yellow-400'}`}>
            {seconds}
          </span>
        </div>
      </motion.div>
      <p className="text-sm text-gray-400 mt-2">seconds</p>
    </div>
  );
};

export default Timer;
