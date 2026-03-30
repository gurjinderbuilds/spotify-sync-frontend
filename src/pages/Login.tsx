import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Music2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const { login } = useAuth();

  const handleLogin = () => {
    // Mock login for now
    login('mock_token_123');
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-black text-white">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 blur-[120px] rounded-full"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 flex flex-col items-center max-w-md px-8 py-12 text-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl"
      >
        <div className="p-4 mb-6 bg-emerald-500 rounded-2xl shadow-lg shadow-emerald-500/20">
          <Music2 className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-4xl font-bold tracking-tight mb-2">Sonic Horizon</h1>
        <p className="text-gray-400 mb-8 text-lg">
          Sync your beats. Listen together, anywhere.
        </p>

        <Button 
          onClick={handleLogin}
          className="w-full h-14 bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold text-lg rounded-full transition-all duration-300 transform hover:scale-[1.02]"
        >
          Login with Spotify
        </Button>

        <p className="mt-6 text-sm text-gray-400">
          Don't have an account? <span className="text-emerald-400 cursor-pointer hover:underline">Sign up</span>
        </p>
      </motion.div>

      {/* Footer or extra info */}
      <div className="absolute bottom-10 text-gray-500 text-sm">
        Connect to your premium Spotify account
      </div>
    </div>
  );
};

export default Login;
