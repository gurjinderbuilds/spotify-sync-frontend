import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Play, SkipForward, SkipBack, Music2, MoreHorizontal } from 'lucide-react';

const Home = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header section */}
      <header className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">Digital conductor</h1>
        <p className="text-gray-400">The Sonic Architects</p>
      </header>

      {/* Now Playing / Digital Conductor Visualizer (Representing the main card from design) */}
      <section className="relative aspect-square w-full rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-600/20 to-purple-600/20 border border-white/10 shadow-2xl">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 bg-emerald-500 rounded-2xl shadow-2xl shadow-emerald-500/20 flex items-center justify-center">
            <Music2 className="w-20 h-20 text-white" />
          </div>
        </div>

        {/* Controls Overlay */}
        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-xl font-bold">Midnight City</h2>
            <p className="text-gray-400 text-sm">M83</p>
          </div>
          <div className="flex items-center gap-4">
             <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><SkipBack className="w-6 h-6" /></button>
             <button className="p-4 bg-white text-black rounded-full hover:scale-105 transition-transform"><Play className="w-6 h-6 fill-current" /></button>
             <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><SkipForward className="w-6 h-6" /></button>
          </div>
        </div>
      </section>

      {/* Up Next section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Up Next</h2>
          <Badge variant="outline" className="text-emerald-400 border-emerald-400/20 bg-emerald-400/5">
            4 songs
          </Badge>
        </div>
        
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <Card key={i} className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
              <CardContent className="p-3 flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-800 rounded-md flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium truncate">Song Title {i}</h3>
                  <p className="text-xs text-gray-500 truncate">Artist Name</p>
                </div>
                <MoreHorizontal className="w-5 h-5 text-gray-500 group-hover:text-white" />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent Playlists section */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Recent Playlists</h2>
        <ScrollArea className="w-full whitespace-nowrap pb-4">
          <div className="flex gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-40 space-y-2 flex-shrink-0 cursor-pointer group">
                <div className="aspect-square bg-white/5 rounded-2xl border border-white/10 transition-all duration-300 group-hover:scale-[1.03] group-hover:border-white/20"></div>
                <h3 className="font-medium text-sm truncate">Chill Vibes {i}</h3>
              </div>
            ))}
          </div>
        </ScrollArea>
      </section>
    </div>
  );
};

export default Home;
