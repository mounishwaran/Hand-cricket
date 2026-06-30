import { motion } from 'framer-motion';

const PlayerCard = ({ player, isHost = false, onClick, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        flex items-center gap-3 p-3 bg-white/5 rounded-xl
        border border-white/10 hover:border-white/20
        transition-all cursor-pointer
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
        {player.name.charAt(0).toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium truncate">{player.name}</p>
        {isHost && (
          <p className="text-xs text-yellow-400">Host</p>
        )}
      </div>
      {isHost && (
        <span className="text-yellow-400 text-xl flex-shrink-0">👑</span>
      )}
    </motion.div>
  );
};

export default PlayerCard;
