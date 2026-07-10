import { useState, useMemo } from 'react';
import { Glass, GlassSm, Pill, Circle, Thumb } from './UI';
import { localVideos, folders, sortVideos, type SortBy, type LocalVideo } from '../data/videos';
import { useApp } from '../context/AppContext';

type Cat = 'all' | 'recent' | 'played' | 'favorites' | 'folders' | 'private';

const cats: { id: Cat; icon: string; label: string }[] = [
  { id: 'all', icon: '📂', label: 'All' },
  { id: 'recent', icon: '🕐', label: 'Recent' },
  { id: 'played', icon: '▶️', label: 'Played' },
  { id: 'favorites', icon: '❤️', label: 'Favorites' },
  { id: 'folders', icon: '📁', label: 'Folders' },
  { id: 'private', icon: '🔒', label: 'Private' },
];

export default function HomeScreen({ onPlay }: { onPlay: (id: string) => void }) {
  const { sub, txt } = useApp();
  const [cat, setCat] = useState<Cat>('all');
  const [sort, setSort] = useState<SortBy>('date');
  const [grid, setGrid] = useState(false);
  const [search, setSearch] = useState('');
  const [openFolder, setOpenFolder] = useState<string | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [pinUnlocked, setPinUnlocked] = useState(false);

  const filtered = useMemo(() => {
    let list: LocalVideo[] = [];
    if (openFolder) {
      list = localVideos.filter(v => v.folder === openFolder);
    } else {
      switch (cat) {
        case 'all': list = localVideos.filter(v => !v.isPrivate); break;
        case 'recent': list = [...localVideos].filter(v => !v.isPrivate).sort((a, b) => b.dateAdded.localeCompare(a.dateAdded)).slice(0, 10); break;
        case 'played': list = localVideos.filter(v => v.lastPlayed && !v.isPrivate); break;
        case 'favorites': list = localVideos.filter(v => v.isFavorite && !v.isPrivate); break;
        case 'private': list = pinUnlocked ? localVideos.filter(v => v.isPrivate) : []; break;
        default: list = localVideos.filter(v => !v.isPrivate);
      }
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(v => v.fileName.toLowerCase().includes(q) || v.folder.toLowerCase().includes(q) || v.format.toLowerCase().includes(q));
    }
    return sortVideos(list, sort);
  }, [cat, sort, search, openFolder, pinUnlocked]);

  const totalSize = (localVideos.reduce((s, v) => s + v.sizeBytes, 0) / 1e9).toFixed(1);

  return (
    <div className="space-y-4 pb-6">
      {/* Storage strip */}
      <Glass className="px-5 py-4">
        <div className="flex items-center gap-3 mb-3">
          <Circle className="w-9 h-9 flex items-center justify-center text-sm shrink-0">📱</Circle>
          <div className="flex-1">
            <p className={`${sub()} text-white/45 uppercase tracking-widest font-semibold`}>Device Storage</p>
          </div>
          <span className="text-[10px] text-white/30">{localVideos.length} files · {totalSize} GB</span>
        </div>
        <div className="stor-bar"><div className="stor-fill" style={{ width: '58%' }} /></div>
        <div className="flex justify-between mt-1.5">
          <span className="text-[9px] text-white/25">74.2 GB used</span>
          <span className="text-[9px] text-white/25">128 GB</span>
        </div>
      </Glass>

      {/* Offline badge */}
      <Pill className="px-4 py-2 flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-lg shadow-green-400/50" />
        <span className="text-[10px] text-white/50 font-medium">100% Offline · No Internet Required</span>
      </Pill>

      {/* Search */}
      <Glass className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Circle className="w-9 h-9 flex items-center justify-center shrink-0">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </Circle>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search local files…" className={`${txt()} flex-1 bg-transparent text-white/90 placeholder-white/25 outline-none font-medium`}/>
          {search && <button onClick={() => setSearch('')} className="glass-circle w-7 h-7 flex items-center justify-center btn-press">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>}
        </div>
      </Glass>

      {/* Categories */}
      {!openFolder && (
        <Glass className="px-4 py-4">
          <div className="flex gap-2 overflow-x-auto pb-1 justify-center flex-wrap">
            {cats.map(c => (
              <button key={c.id} onClick={() => { setCat(c.id); setPinUnlocked(false); setPinInput(''); }}
                className={`flex flex-col items-center gap-1.5 min-w-[52px] py-1.5 px-1 rounded-2xl transition-all duration-200 btn-press ${cat === c.id ? 'bg-white/8 scale-105' : 'opacity-50 hover:opacity-80'}`}>
                <Circle className={`w-10 h-10 flex items-center justify-center text-base ${cat === c.id ? 'bg-purple-500/20 border-purple-400/30 shadow-purple-500/20 shadow-lg' : ''}`}>{c.icon}</Circle>
                <span className="text-[10px] text-white/70 font-medium">{c.label}</span>
              </button>
            ))}
          </div>
        </Glass>
      )}

      {/* Private PIN */}
      {cat === 'private' && !pinUnlocked && !openFolder && (
        <Glass className="px-6 py-8 text-center">
          <Circle className="w-14 h-14 flex items-center justify-center text-2xl mx-auto mb-4">🔐</Circle>
          <p className="text-sm text-white/70 font-medium mb-4">Enter PIN to access private folder</p>
          <div className="flex gap-2 justify-center mb-4">
            {[0,1,2,3].map(i => (
              <div key={i} className={`w-10 h-10 glass-sm rounded-xl flex items-center justify-center text-lg font-bold ${pinInput.length > i ? 'text-purple-400' : 'text-white/15'}`}>
                {pinInput.length > i ? '•' : '–'}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 max-w-[200px] mx-auto">
            {[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map((n, i) => (
              <button key={i} disabled={n === ''} onClick={() => {
                if (n === '⌫') setPinInput(p => p.slice(0, -1));
                else if (pinInput.length < 4) {
                  const next = pinInput + n;
                  setPinInput(next);
                  if (next.length === 4) {
                    if (next === '1234') setPinUnlocked(true);
                    else setTimeout(() => setPinInput(''), 300);
                  }
                }
              }} className={`h-10 rounded-xl text-sm font-semibold btn-press transition-colors ${n === '' ? '' : 'glass-sm text-white/70 hover:bg-white/10'}`}>
                {n}
              </button>
            ))}
          </div>
        </Glass>
      )}

      {/* Folders view */}
      {cat === 'folders' && !openFolder && (
        <Glass className="px-4 py-4">
          <p className={`${sub()} text-white/40 uppercase tracking-widest font-semibold text-center mb-3`}>Scan Folders</p>
          <div className="space-y-1">
            {folders.filter(f => !f.excluded).map(f => (
              <button key={f.name} onClick={() => setOpenFolder(f.name)} className="w-full flex items-center gap-3.5 px-3 py-3 rounded-2xl hover:bg-white/5 transition-colors btn-press">
                <Circle className="w-10 h-10 flex items-center justify-center text-base shrink-0">{f.icon}</Circle>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-[13px] text-white/80 font-medium truncate">{f.name}</p>
                  <p className="text-[9px] text-white/25 truncate">{f.path}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[11px] text-white/45 font-medium">{f.videoCount}</p>
                  <p className="text-[9px] text-white/20">{f.totalSize}</p>
                </div>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            ))}
          </div>
        </Glass>
      )}

      {/* Folder back */}
      {openFolder && (
        <Pill className="flex items-center gap-2.5 px-4 py-2.5 cursor-pointer btn-press hover:bg-white/10 transition-colors" onClick={() => setOpenFolder(null)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
          <span className="text-xs text-white/65 font-medium">{openFolder}</span>
          <span className="text-[10px] text-white/25 ml-auto">{filtered.length} files</span>
        </Pill>
      )}

      {/* Sort + View */}
      {(cat !== 'folders' || openFolder) && (cat !== 'private' || pinUnlocked) && (
        <div className="flex gap-2.5">
          <GlassSm className="flex-1 px-3 py-2.5">
            <div className="flex items-center gap-1.5 justify-center flex-wrap">
              {(['date','name','size','duration','resolution'] as SortBy[]).map(s => (
                <button key={s} onClick={() => setSort(s)}
                  className={`text-[9px] font-semibold capitalize px-2.5 py-1 rounded-full transition-colors btn-press ${sort === s ? 'text-white bg-white/10' : 'text-white/25 hover:text-white/50'}`}>{s}</button>
              ))}
            </div>
          </GlassSm>
          <GlassSm className="px-2.5 py-2.5 flex items-center gap-1.5">
            <button onClick={() => setGrid(false)} className={`p-1.5 rounded-lg transition-colors btn-press ${!grid ? 'bg-white/10' : ''}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={!grid?'white':'rgba(255,255,255,.25)'} strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            <button onClick={() => setGrid(true)} className={`p-1.5 rounded-lg transition-colors btn-press ${grid ? 'bg-white/10' : ''}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={grid?'white':'rgba(255,255,255,.25)'} strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            </button>
          </GlassSm>
        </div>
      )}

      {/* Video list */}
      {(cat !== 'folders' || openFolder) && (cat !== 'private' || pinUnlocked) && filtered.length > 0 && (
        <Glass className="px-4 py-4">
          {!openFolder && <p className={`${sub()} text-white/40 uppercase tracking-widest font-semibold text-center mb-3`}>
            {cat === 'all' ? 'All Local Videos' : cat === 'recent' ? 'Recently Added' : cat === 'played' ? 'Recently Played' : cat === 'favorites' ? 'Favorites' : cat === 'private' ? 'Private Folder' : 'Videos'}
          </p>}
          {grid ? (
            <div className="grid grid-cols-2 gap-3">
              {filtered.map(v => <VidCard key={v.id} v={v} compact onPlay={onPlay} />)}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filtered.map(v => <VidCard key={v.id} v={v} onPlay={onPlay} />)}
            </div>
          )}
        </Glass>
      )}

      {/* Empty */}
      {(cat !== 'folders' || openFolder) && (cat !== 'private' || pinUnlocked) && filtered.length === 0 && search.trim() && (
        <Glass className="px-6 py-10 text-center">
          <span className="text-3xl mb-3 block">🔍</span>
          <p className="text-sm text-white/50 font-medium">No files found</p>
          <p className="text-[10px] text-white/25 mt-1">Try a different search</p>
        </Glass>
      )}
    </div>
  );
}

/* Compact / list video card */
function VidCard({ v, compact, onPlay }: { v: LocalVideo; compact?: boolean; onPlay: (id: string) => void }) {
  if (compact) {
    return (
      <button onClick={() => onPlay(v.id)} className="text-left w-full group btn-press">
        <Thumb grad={v.grad} icon={v.icon} dur={v.duration} fmt={v.format} res={v.resLabel} fav={v.isFavorite} cls="w-full aspect-video" />
        {v.lastPosition !== undefined && v.lastPosition > 0 && v.lastPosition < v.durationSecs && (
          <div className="h-[2px] bg-white/10 rounded-full mt-0.5 overflow-hidden"><div className="h-full bg-purple-500 rounded-full" style={{ width: `${(v.lastPosition / v.durationSecs) * 100}%` }} /></div>
        )}
        <div className="mt-2 px-0.5">
          <p className="text-[11px] text-white/85 font-medium leading-tight line-clamp-2">{v.fileName}</p>
          <p className="text-[9px] text-white/30 mt-1">{v.size} · {v.folder}</p>
        </div>
      </button>
    );
  }
  return (
    <button onClick={() => onPlay(v.id)} className="text-left w-full group btn-press flex gap-3.5 items-start">
      <div className="relative">
        <Thumb grad={v.grad} icon={v.icon} dur={v.duration} fmt={v.format} res={v.resLabel} fav={v.isFavorite} cls="w-36 min-w-[144px] aspect-video" />
        {v.lastPosition !== undefined && v.lastPosition > 0 && v.lastPosition < v.durationSecs && (
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 overflow-hidden"><div className="h-full bg-purple-500" style={{ width: `${(v.lastPosition / v.durationSecs) * 100}%` }} /></div>
        )}
      </div>
      <div className="flex-1 py-0.5 min-w-0">
        <p className="text-[12px] text-white/85 font-medium leading-snug line-clamp-2">{v.fileName}</p>
        <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
          <span className="text-[9px] text-white/35 bg-white/5 px-1.5 py-0.5 rounded font-medium">{v.format}</span>
          <span className="text-[9px] text-white/35 bg-white/5 px-1.5 py-0.5 rounded font-medium">{v.codec}</span>
          <span className="text-[9px] text-white/30">{v.resLabel}</span>
        </div>
        <p className="text-[9px] text-white/25 mt-1">{v.size} · {v.folder}</p>
        {v.lastPlayed && <p className="text-[9px] text-white/20 mt-0.5">▶ {v.lastPlayed}{v.playCount > 1 ? ` · ${v.playCount}×` : ''}</p>}
      </div>
    </button>
  );
}
