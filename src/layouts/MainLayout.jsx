import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

const MainLayout = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at top, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
          radial-gradient(ellipse at bottom right, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
          radial-gradient(ellipse at bottom left, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
          linear-gradient(180deg, #0a0a0f 0%, #12121a 50%, #0a0a0f 100%)
        `
      }}
    >
      {/* Stadium lights effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
      </div>

      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10">
        <Outlet />
      </div>
    </motion.div>
  );
};

export default MainLayout;
