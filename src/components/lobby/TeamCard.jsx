import { motion } from 'framer-motion';

const TeamCard = ({ team, onClick, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        bg-white/5 rounded-xl p-4 border border-white/10
        hover:border-white/20 transition-all
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{team.color}</span>
        <h4 className="text-lg font-bold text-white">{team.name}</h4>
      </div>
      <div className="space-y-2">
        {team.players?.map((player) => (
          <div
            key={player.id}
            className="flex items-center gap-2 text-sm text-gray-300"
          >
            <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-xs flex-shrink-0">
              {player.name.charAt(0)}
            </div>
            <span className="truncate">{player.name}</span>
            {player.id === team.captain?.id && (
              <span className="text-yellow-400 flex-shrink-0">👑</span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default TeamCard;
