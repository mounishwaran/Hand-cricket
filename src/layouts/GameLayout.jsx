import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

const GameLayout = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at center, rgba(139, 92, 246, 0.1) 0%, transparent 60%),
          radial-gradient(ellipse at top right, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
          linear-gradient(180deg, #0a0a0f 0%, #12121a 100%)
        `
      }}
    >
      {/* Stadium lights effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      </div>

      <div className="min-h-screen flex flex-col relative z-10">
        <Outlet />
      </div>
    </motion.div>
  );
};

export default GameLayout;
