import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Music, Clock, PlayCircle, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

const Playlists = () => {
  const playlists = [
    { title: 'Late Night Beats', tracks: 124, duration: '8 hrs 12 mins' },
    { title: 'Techno Pulse', tracks: 56, duration: '3 hrs 45 mins' },
    { title: 'Cinematic Score', tracks: 32, duration: '2 hrs 10 mins' },
    { title: 'Indie Rock Essentials', tracks: 88, duration: '5 hrs 20 mins' },
    { title: 'Classic Jazz', tracks: 120, duration: '9 hrs' },
  ];

  const recentlyPlayed = [
    { title: 'Synthwave Drive', updated: '2 days ago' },
    { title: 'Focus Study', updated: '5 days ago' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Library</h1>
          <p className="text-gray-400">42 Playlists Created</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
          <Music className="w-5 h-5" />
        </div>
      </header>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-white/5 border border-white/10 w-full justify-start p-1 mb-6">
          <TabsTrigger value="all" className="flex-1 data-[state=active]:bg-emerald-500 data-[state=active]:text-white">All</TabsTrigger>
          <TabsTrigger value="playlists" className="flex-1">Playlists</TabsTrigger>
          <TabsTrigger value="artists" className="flex-1">Artists</TabsTrigger>
          <TabsTrigger value="albums" className="flex-1">Albums</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-8">
          <div className="space-y-4">
            {playlists.map((playlist, i) => (
              <Card key={i} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer group">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <Music className="w-8 h-8 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg truncate group-hover:text-emerald-400 transition-colors">{playlist.title}</h3>
                    <p className="text-sm text-gray-500 flex items-center gap-2">
                      {playlist.tracks} tracks • {playlist.duration}
                    </p>
                  </div>
                  <PlayCircle className="w-8 h-8 text-white/20 group-hover:text-emerald-500 transition-colors" />
                </CardContent>
              </Card>
            ))}
          </div>

          <section className="space-y-4">
            <div className="flex items-center gap-2 text-gray-400 mb-2">
              <Clock className="w-4 h-4" />
              <h2 className="text-sm font-semibold uppercase tracking-wider">Recently Played</h2>
            </div>
            
            <ScrollArea className="w-full whitespace-nowrap pb-4">
              <div className="flex gap-4">
                {recentlyPlayed.map((item, i) => (
                  <div key={i} className="w-48 space-y-3 flex-shrink-0 group cursor-pointer">
                    <div className="aspect-square bg-gradient-to-tr from-gray-900 to-gray-800 rounded-2xl border border-white/5 shadow-xl transition-all duration-300 group-hover:border-emerald-500/30 group-hover:scale-[1.02]"></div>
                    <div>
                      <h3 className="font-bold text-base truncate">{item.title}</h3>
                      <p className="text-xs text-gray-500">Updated {item.updated}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </section>
        </TabsContent>
      </Tabs>

      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="bg-emerald-500 rounded-2xl p-4 flex items-center gap-4 shadow-2xl shadow-emerald-500/20"
      >
         <div className="w-12 h-12 bg-black/20 rounded-lg flex items-center justify-center">
            <PlayCircle className="w-6 h-6 text-white" />
         </div>
         <div className="flex-1">
            <h4 className="text-sm font-bold opacity-80">Now Previewing</h4>
            <p className="text-base font-bold">Late Night Beats</p>
         </div>
         <MoreHorizontal className="w-6 h-6 opacity-60" />
      </motion.div>
    </div>
  );
};

export default Playlists;
