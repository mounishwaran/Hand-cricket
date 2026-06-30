import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard, GameButton } from '../components';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-lg mx-auto px-4">
      {/* Floating cricket elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 left-10 text-4xl opacity-30"
      >
        🏏
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute top-40 right-10 text-3xl opacity-30"
      >
        🏏
      </motion.div>
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-40 left-20 text-2xl opacity-30"
      >
        🏏
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        {/* Large cricket logo with glow */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 20 }}
          className="relative mb-8"
        >
          <motion.div
            animate={{ 
              boxShadow: [
                '0 0 20px rgba(139, 92, 246, 0.3)',
                '0 0 40px rgba(139, 92, 246, 0.6)',
                '0 0 20px rgba(139, 92, 246, 0.3)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-9xl md:text-[12rem] filter drop-shadow-2xl"
          >
            🏏
          </motion.div>
        </motion.div>

        {/* Animated glowing title */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-5xl md:text-7xl font-black mb-4 gradient-text"
        >
          Hand Cricket
          <br />
          <span className="text-4xl md:text-6xl">Arena</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl text-gray-400 mb-12"
        >
          Real-time Multiplayer Cricket Game
        </motion.p>

        {/* Action cards */}
        <div className="space-y-4">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <GlassCard
              glow
              onClick={() => navigate('/create-room')}
              className="p-6 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl group-hover:scale-110 transition-transform">
                  ➕
                </div>
                <div className="text-left flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">Create Room</h3>
                  <p className="text-sm text-gray-400">Start a new game</p>
                </div>
                <div className="text-2xl text-purple-400 group-hover:translate-x-2 transition-transform">
                  →
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <GlassCard
              glow
              onClick={() => navigate('/join-room')}
              className="p-6 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl group-hover:scale-110 transition-transform">
                  🔗
                </div>
                <div className="text-left flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">Join Room</h3>
                  <p className="text-sm text-gray-400">Enter room code</p>
                </div>
                <div className="text-2xl text-blue-400 group-hover:translate-x-2 transition-transform">
                  →
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
