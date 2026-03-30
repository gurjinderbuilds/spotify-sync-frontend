import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Mail, LogOut, Settings, Bell, Shield } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
      <header className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-emerald-500/20">
            <img 
              src={user?.images[0]?.url || 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png'} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-1 right-1 w-8 h-8 bg-emerald-500 rounded-full border-4 border-[#121212] flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold">{user?.display_name || 'Spotify User'}</h1>
          <p className="text-gray-400 flex items-center justify-center gap-2">
            <Mail className="w-4 h-4" /> {user?.email || 'user@example.com'}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {[
          { icon: Settings, label: 'Settings', detail: 'Account, Privacy, Language' },
          { icon: Bell, label: 'Notifications', detail: 'Push, Email, Activity' },
          { icon: Shield, label: 'Security', detail: 'Password, 2FA, Devices' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:text-emerald-500 transition-colors">
              <item.icon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold">{item.label}</h3>
              <p className="text-xs text-gray-500">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <Button 
        onClick={logout}
        variant="destructive" 
        className="w-full h-14 rounded-2xl font-bold text-lg flex items-center gap-3 bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all"
      >
        <LogOut className="w-5 h-5" />
        Logout
      </Button>
    </div>
  );
};

export default Profile;
