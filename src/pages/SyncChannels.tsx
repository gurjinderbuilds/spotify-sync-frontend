import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Radio, Users, PlusCircle, LogIn, Music2, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const SyncChannels = () => {
  const activeChannels = [
    { name: 'Midnight Echoes', listeners: 12, genre: 'Synthwave' },
    { name: 'Techno Bunker', listeners: 45, genre: 'Techno' },
    { name: 'Lo-Fi Study Hub', listeners: 89, genre: 'Lo-Fi', isLive: true },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
      <header className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">Channels</h1>
        <p className="text-gray-400">Sync with the world in real-time</p>
      </header>

      {/* Action Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-emerald-500 border-none hover:bg-emerald-600 transition-colors cursor-pointer group p-6 h-40 flex flex-col justify-between">
          <PlusCircle className="w-8 h-8 text-black/40 group-hover:text-black transition-colors" />
          <div>
            <h2 className="text-lg font-bold text-black">Create</h2>
            <p className="text-sm text-black/60 font-medium">Broadcast vibe</p>
          </div>
        </Card>
        <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors cursor-pointer group p-6 h-40 flex flex-col justify-between">
          <LogIn className="w-8 h-8 text-white/40 group-hover:text-emerald-500 transition-colors" />
          <div>
            <h2 className="text-lg font-bold text-white">Join</h2>
            <p className="text-sm text-gray-500">Live sessions</p>
          </div>
        </Card>
      </div>

      {/* Active Channels */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-2">
              <Radio className="w-5 h-5 text-emerald-500 animate-pulse" />
              <h2 className="text-xl font-bold">Active Channels</h2>
           </div>
           <Badge variant="outline" className="border-white/10">12 Live Now</Badge>
        </div>

        <div className="space-y-4 pb-10">
          {activeChannels.map((channel, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <Card className="bg-white/5 border-white/10 overflow-hidden group-hover:border-emerald-500/50 transition-all">
                <CardContent className="p-0">
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-white/5">
                        <Music2 className="w-7 h-7 text-white/40 group-hover:text-white transition-colors" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                           <h3 className="font-bold text-lg">{channel.name}</h3>
                           {channel.isLive && (
                             <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                           )}
                        </div>
                        <p className="text-sm text-gray-500 flex items-center gap-3">
                           <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {channel.listeners}</span>
                           <span className="w-1 h-1 rounded-full bg-gray-700" />
                           <span>{channel.genre}</span>
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-gray-500 hover:text-white hover:bg-white/5">
                      <Share2 className="w-5 h-5" />
                    </Button>
                  </div>
                  
                  {/* Progress bar visualizer if live */}
                  {channel.isLive && (
                    <div className="h-0.5 w-full bg-white/5 overflow-hidden">
                       <motion.div 
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="h-full w-1/3 bg-emerald-500"
                       />
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SyncChannels;
