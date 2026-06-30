import { motion } from 'framer-motion';
import { Card } from '../common';

const NumberPad = ({
  numbers,
  selectedNumber,
  onSelect,
  disabled = false,
  className = '',
}) => {
  return (
    <Card className={className}>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {numbers.map((num) => (
          <motion.button
            key={num}
            whileHover={{ scale: disabled ? 1 : 1.1 }}
            whileTap={{ scale: disabled ? 1 : 0.9 }}
            onClick={() => !disabled && onSelect(num)}
            disabled={disabled}
            className={`
              w-16 h-16 rounded-full text-2xl font-bold transition-all
              ${selectedNumber === num
                ? 'bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg'
                : 'bg-white/10 text-white hover:bg-white/20'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {num}
          </motion.button>
        ))}
      </div>
    </Card>
  );
};

export default NumberPad;
