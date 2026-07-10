import { useState, useRef, useEffect, type ReactNode } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import HomeScreen from './components/HomeScreen';
import Player from './components/Player';
import Settings from './components/Settings';

type Screen = 'home' | 'settings';

function AppShell() {
  const [screen, setScreen] = useState<Screen>('home');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scale, ico, sub } = useApp();

  const navigate = (s: Screen) => {
    setScreen(s);
    setMenuOpen(false);
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const playVideo = (id: string) => {
    setPlayingId(id);
  };

  // Close menu on click outside
  useEffect(() => {
    if (!menuOpen) return;
    const h = () => setMenuOpen(false);
    const t = setTimeout(() => document.addEventListener('click', h), 10);
    return () => { clearTimeout(t); document.removeEventListener('click', h); };
  }, [menuOpen]);

  const iconSize = ico();

  const navItems: { id: Screen; icon: ReactNode; label: string }[] = [
    {
      id: 'home', label: 'Home',
      icon: <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    },
    {
      id: 'settings', label: 'Settings',
      icon: <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center" style={{ fontSize: `${scale()}rem` }}>
      {/* Player overlay */}
      {playingId && (
        <Player
          videoId={playingId}
          onBack={() => setPlayingId(null)}
          onNext={(id) => setPlayingId(id)}
        />
      )}

      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <div className="absolute inset-0 h-20 pointer-events-none" style={{ background: 'linear-gradient(to bottom, #050510 0%, #050510dd 60%, transparent 100%)' }} />
        <div className="relative w-full max-w-lg px-4 pt-3.5 pointer-events-auto">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="glass-pill px-4 py-2.5 flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="white"><polygon points="6,3 20,12 6,21"/></svg>
              </div>
              <span className="text-[13px] text-white font-bold tracking-tight">LuxPlay</span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow shadow-green-400/50" />
            </div>

            {/* Menu */}
            <div className="relative">
              <button onClick={e => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
                className="glass-circle w-10 h-10 flex flex-col items-center justify-center gap-[3px] btn-press hover:bg-white/12 transition-colors">
                <span className={`block w-3.5 h-[1.5px] bg-white/65 rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[4.5px]' : ''}`} />
                <span className={`block w-3.5 h-[1.5px] bg-white/65 rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block w-3.5 h-[1.5px] bg-white/65 rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[4.5px]' : ''}`} />
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-14 z-50 scale-in" onClick={e => e.stopPropagation()}>
                  <div className="glass p-2.5 min-w-[160px] space-y-0.5">
                    {navItems.map(item => (
                      <button key={item.id} onClick={() => navigate(item.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-[14px] transition-all duration-150 btn-press ${screen === item.id ? 'bg-white/10 text-white' : 'text-white/45 hover:bg-white/5 hover:text-white/70'}`}>
                        {item.icon}
                        <span className={`${sub()} font-medium`}>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div ref={scrollRef} className="w-full max-w-lg px-4 pt-20 pb-24" style={{ minHeight: '100vh' }}>
        {screen === 'home' ? (
          <HomeScreen onPlay={playVideo} />
        ) : (
          <Settings onBack={() => navigate('home')} />
        )}
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <div className="absolute inset-0 h-24 pointer-events-none" style={{ top: 'auto', background: 'linear-gradient(to top, #050510 0%, #050510cc 50%, transparent 100%)' }} />
        <div className="relative w-full max-w-lg px-4 pb-3.5 pointer-events-auto">
          <div className="glass px-2 py-1.5">
            <div className="flex items-center justify-around">
              {navItems.map(item => (
                <button key={item.id} onClick={() => navigate(item.id)}
                  className={`flex flex-col items-center gap-1 py-2 px-4 rounded-2xl transition-all duration-200 btn-press min-w-[64px] ${screen === item.id ? 'text-white bg-white/8' : 'text-white/30 hover:text-white/55'}`}>
                  {item.icon}
                  <span className="text-[9px] font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
