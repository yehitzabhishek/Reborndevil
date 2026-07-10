import { useState, useEffect, useRef, useCallback } from 'react';
import { Glass, Modal } from './UI';
import { localVideos, SPEEDS, SLEEP_TIMES } from '../data/videos';
import { useApp } from '../context/AppContext';

interface Props { videoId: string; onBack: () => void; onNext: (id: string) => void; }

export default function Player({ videoId, onBack, onNext }: Props) {
  const v = localVideos.find(x => x.id === videoId)!;
  const { settings, set } = useApp();

  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(v.lastPosition ? (v.lastPosition / v.durationSecs) * 100 : 0);
  const [showControls, setShowControls] = useState(true);
  const [locked, setLocked] = useState(false);
  const [brightness, setBrightness] = useState(70);
  const [volume, setVolume] = useState(80);
  const [speed, setSpeed] = useState(settings.defaultSpeed);
  const [showSpeed, setShowSpeed] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [showSubs, setShowSubs] = useState(false);
  const [showAudio, setShowAudio] = useState(false);
  const [showSleep, setShowSleep] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [gestureOverlay, setGestureOverlay] = useState<{ type: string; value: string } | null>(null);
  const [seekPreview, setSeekPreview] = useState<string | null>(null);
  const [abRepeat, setAbRepeat] = useState<{ a: number | null; b: number | null }>({ a: null, b: null });
  const [pip, setPip] = useState(false);
  const [aspectMode, setAspectMode] = useState(settings.aspectMode);
  const [sleepMin, setSleepMin] = useState<number | null>(settings.sleepTimer);
  const [selectedAudioTrack, setSelectedAudioTrack] = useState(0);
  const [selectedSubTrack, setSelectedSubTrack] = useState(-1);
  const [bookmarked, setBookmarked] = useState(false);

  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const gestureTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const currentSecs = (progress / 100) * v.durationSecs;
  const fmt = (s: number) => { const m = Math.floor(s / 60); const sec = Math.floor(s % 60); const h = Math.floor(m / 60); return h > 0 ? `${h}:${String(m % 60).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${m}:${String(sec).padStart(2, '0')}`; };

  // Auto-hide controls after 3s
  const resetHide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setShowControls(true);
    if (playing && !locked) {
      hideTimer.current = setTimeout(() => setShowControls(false), 3000);
    }
  }, [playing, locked]);

  useEffect(() => { resetHide(); return () => { if (hideTimer.current) clearTimeout(hideTimer.current); }; }, [playing, resetHide]);

  const showGesture = (type: string, value: string) => {
    setGestureOverlay({ type, value });
    if (gestureTimer.current) clearTimeout(gestureTimer.current);
    gestureTimer.current = setTimeout(() => setGestureOverlay(null), 800);
  };

  const seek = (delta: number) => {
    const next = Math.max(0, Math.min(100, progress + (delta / v.durationSecs) * 100));
    setProgress(next);
    const s = (next / 100) * v.durationSecs;
    setSeekPreview(fmt(s));
    setTimeout(() => setSeekPreview(null), 600);
    resetHide();
  };

  const togglePlay = () => { setPlaying(p => !p); resetHide(); };

  // Get all videos in same folder for next/prev
  const playlist = localVideos.filter(x => x.folder === v.folder);
  const idx = playlist.findIndex(x => x.id === v.id);
  const prevV = playlist[idx - 1];
  const nextV = playlist[idx + 1];

  const goNext = () => { if (nextV) onNext(nextV.id); };
  const goPrev = () => { if (prevV) onNext(prevV.id); };

  // Aspect class
  const aspectCls = aspectMode === 'fill' ? 'object-cover' : aspectMode === 'stretch' ? 'object-fill' : 'object-contain';

  return (
    <div className="fixed inset-0 z-[90] bg-black flex flex-col fade-in">
      {/* Video area */}
      <div className="flex-1 relative overflow-hidden select-none"
        onClick={() => { if (!locked) { setShowControls(c => !c); resetHide(); } }}
        onDoubleClick={(e) => {
          if (locked) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          if (x < rect.width / 3) { seek(-10); showGesture('⏪', '−10s'); }
          else if (x > rect.width * 2 / 3) { seek(10); showGesture('⏩', '+10s'); }
          else togglePlay();
        }}
      >
        {/* Thumbnail as "video" */}
        <div className={`absolute inset-0 flex items-center justify-center ${aspectCls === 'object-fill' ? '' : ''}`}
          style={{ background: v.grad }}>
          <span className="text-8xl select-none drop-shadow-2xl" style={{ filter: 'drop-shadow(0 8px 32px rgba(0,0,0,.4))' }}>{v.icon}</span>
        </div>

        {/* Gesture overlay */}
        {gestureOverlay && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 fade-in">
            <div className="glass px-8 py-5 text-center scale-in">
              <p className="text-3xl mb-1">{gestureOverlay.type}</p>
              <p className="text-sm text-white/80 font-semibold">{gestureOverlay.value}</p>
            </div>
          </div>
        )}

        {/* Seek preview */}
        {seekPreview && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
            <div className="glass px-6 py-3 text-center scale-in">
              <p className="text-lg text-white font-bold tabular-nums">{seekPreview}</p>
            </div>
          </div>
        )}

        {/* Brightness / Volume vertical touch zones */}
        <div className="absolute left-0 top-0 bottom-0 w-1/4 z-10 cursor-ns-resize"
          onPointerDown={e => {
            if (locked) return;
            const startY = e.clientY; const startB = brightness;
            const move = (ev: PointerEvent) => {
              const dy = startY - ev.clientY;
              const nb = Math.max(0, Math.min(100, startB + dy * 0.5));
              setBrightness(nb);
              showGesture('☀️', `${Math.round(nb)}%`);
            };
            const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', up);
          }}
          onClick={e => e.stopPropagation()}
          onDoubleClick={e => { e.stopPropagation(); if (!locked) { seek(-10); showGesture('⏪', '−10s'); } }}
        />
        <div className="absolute right-0 top-0 bottom-0 w-1/4 z-10 cursor-ns-resize"
          onPointerDown={e => {
            if (locked) return;
            const startY = e.clientY; const startV = volume;
            const move = (ev: PointerEvent) => {
              const dy = startY - ev.clientY;
              const nv = Math.max(0, Math.min(100, startV + dy * 0.5));
              setVolume(nv);
              showGesture('🔊', `${Math.round(nv)}%`);
            };
            const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', up);
          }}
          onClick={e => e.stopPropagation()}
          onDoubleClick={e => { e.stopPropagation(); if (!locked) { seek(10); showGesture('⏩', '+10s'); } }}
        />

        {/* Horizontal seek zone */}
        <div className="absolute bottom-0 left-1/4 right-1/4 h-1/2 z-10"
          onPointerDown={e => {
            if (locked) return;
            const startX = e.clientX; const startP = progress;
            const move = (ev: PointerEvent) => {
              const dx = ev.clientX - startX;
              const dp = (dx / window.innerWidth) * 50;
              const np = Math.max(0, Math.min(100, startP + dp));
              setProgress(np);
              const s = (np / 100) * v.durationSecs;
              setSeekPreview(fmt(s));
            };
            const up = () => {
              setSeekPreview(null);
              window.removeEventListener('pointermove', move);
              window.removeEventListener('pointerup', up);
            };
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', up);
          }}
          onClick={e => e.stopPropagation()}
        />

        {/* Lock button (always visible) */}
        <button onClick={e => { e.stopPropagation(); setLocked(l => !l); }} className="absolute top-4 right-4 z-30 glass-circle w-10 h-10 flex items-center justify-center btn-press">
          <span className="text-sm">{locked ? '🔒' : '🔓'}</span>
        </button>

        {/* PiP badge */}
        {pip && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 glass-pill px-3 py-1">
            <span className="text-[10px] text-white/60 font-medium">PiP Mode</span>
          </div>
        )}

        {/* Controls overlay */}
        {showControls && !locked && (
          <div className="absolute inset-0 z-20 flex flex-col pointer-events-none fade-in" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,.5) 0%, transparent 25%, transparent 65%, rgba(0,0,0,.65) 100%)' }}>
            {/* Top bar */}
            <div className="flex items-center gap-3 px-4 pt-4 pointer-events-auto">
              <button onClick={e => { e.stopPropagation(); onBack(); }} className="glass-circle w-9 h-9 flex items-center justify-center btn-press">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
              </button>
              <div className="flex-1 min-w-0 text-center">
                <p className="text-[11px] text-white/80 font-medium truncate px-2">{v.fileName}</p>
              </div>
              <button onClick={e => { e.stopPropagation(); setShowMore(true); }} className="glass-circle w-9 h-9 flex items-center justify-center btn-press">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
              </button>
            </div>

            {/* Center controls */}
            <div className="flex-1 flex items-center justify-center gap-8 pointer-events-auto">
              <button onClick={e => { e.stopPropagation(); seek(-10); showGesture('⏪', '−10s'); }} className="glass-circle w-11 h-11 flex items-center justify-center btn-press">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><polygon points="19,20 9,12 19,4"/><line x1="5" y1="19" x2="5" y2="5" stroke="white" strokeWidth="2"/></svg>
              </button>
              <button onClick={e => { e.stopPropagation(); goPrev(); }} className="glass-circle w-10 h-10 flex items-center justify-center btn-press opacity-60">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="19,20 9,12 19,4"/><line x1="5" y1="4" x2="5" y2="20" stroke="white" strokeWidth="2"/></svg>
              </button>
              <button onClick={e => { e.stopPropagation(); togglePlay(); }} className="glass-circle w-16 h-16 flex items-center justify-center btn-press shadow-lg shadow-black/30">
                {playing ?
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> :
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><polygon points="6,3 20,12 6,21"/></svg>}
              </button>
              <button onClick={e => { e.stopPropagation(); goNext(); }} className="glass-circle w-10 h-10 flex items-center justify-center btn-press opacity-60">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5,4 15,12 5,20"/><line x1="19" y1="4" x2="19" y2="20" stroke="white" strokeWidth="2"/></svg>
              </button>
              <button onClick={e => { e.stopPropagation(); seek(10); showGesture('⏩', '+10s'); }} className="glass-circle w-11 h-11 flex items-center justify-center btn-press">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><polygon points="5,4 15,12 5,20"/><line x1="19" y1="5" x2="19" y2="19" stroke="white" strokeWidth="2"/></svg>
              </button>
            </div>

            {/* Bottom bar */}
            <div className="px-4 pb-4 pointer-events-auto">
              {/* Seek bar */}
              <input type="range" min="0" max="100" step="0.1" value={progress} onChange={e => { setProgress(Number(e.target.value)); resetHide(); }} className="seek-bar w-full" onClick={e => e.stopPropagation()} />
              <div className="flex items-center justify-between mt-1">
                <span className="text-[10px] text-white/50 tabular-nums font-medium">{fmt(currentSecs)}</span>
                <div className="flex items-center gap-2">
                  <button onClick={e => { e.stopPropagation(); setShowSpeed(true); }} className="glass-pill px-2.5 py-1 btn-press">
                    <span className="text-[10px] text-white/70 font-semibold">{speed}×</span>
                  </button>
                  <button onClick={e => { e.stopPropagation(); setShowSubs(true); }} className="glass-pill px-2.5 py-1 btn-press">
                    <span className="text-[10px] text-white/70 font-semibold">SUB</span>
                  </button>
                  <button onClick={e => { e.stopPropagation(); setShowAudio(true); }} className="glass-pill px-2.5 py-1 btn-press">
                    <span className="text-[10px] text-white/70 font-semibold">AUD</span>
                  </button>
                </div>
                <span className="text-[10px] text-white/50 tabular-nums font-medium">{v.duration}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Speed picker */}
      {showSpeed && (
        <Modal onClose={() => setShowSpeed(false)}>
          <Glass className="mx-4 mb-6 p-5">
            <p className="text-xs text-white/45 uppercase tracking-widest font-semibold text-center mb-4">Playback Speed</p>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {SPEEDS.map(s => (
                <button key={s} onClick={() => { setSpeed(s); setShowSpeed(false); }}
                  className={`py-2.5 rounded-xl text-xs font-semibold btn-press transition-colors ${speed === s ? 'bg-purple-500/30 text-purple-300 border border-purple-400/30' : 'glass-sm text-white/60 hover:bg-white/8'}`}>{s}×</button>
              ))}
            </div>
            <p className="text-[10px] text-white/30 text-center mb-2">Custom Speed</p>
            <input type="range" min="0.25" max="5" step="0.05" value={speed} onChange={e => setSpeed(Number(e.target.value))} className="range-lux w-full" />
            <p className="text-center text-sm text-purple-300 font-bold mt-2">{speed.toFixed(2)}×</p>
          </Glass>
        </Modal>
      )}

      {/* More menu */}
      {showMore && (
        <Modal onClose={() => setShowMore(false)}>
          <Glass className="mx-4 mb-6 p-4">
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold text-center mb-3">Player Options</p>
            <div className="space-y-1">
              {[
                { icon: bookmarked ? '🔖' : '📑', label: bookmarked ? 'Bookmarked' : 'Add Bookmark', action: () => setBookmarked(!bookmarked) },
                { icon: '🔁', label: `Repeat: ${settings.repeatMode}`, action: () => set('repeatMode', settings.repeatMode === 'off' ? 'one' : settings.repeatMode === 'one' ? 'all' : 'off') },
                { icon: '🔀', label: 'Shuffle', action: () => {} },
                { icon: abRepeat.a !== null ? '🅰️🅱️' : '🔄', label: abRepeat.a !== null ? `A-B Repeat (${fmt(abRepeat.a ?? 0)} → ${abRepeat.b !== null ? fmt(abRepeat.b) : '?'})` : 'Set A-B Repeat', action: () => { if (abRepeat.a === null) setAbRepeat({ a: currentSecs, b: null }); else if (abRepeat.b === null) setAbRepeat(p => ({ ...p, b: currentSecs })); else setAbRepeat({ a: null, b: null }); } },
                { icon: '🖼️', label: `Aspect: ${aspectMode}`, action: () => { const modes = ['fit','fill','crop','stretch','16:9','4:3'] as const; const i = modes.indexOf(aspectMode as any); setAspectMode(modes[(i+1) % modes.length]); } },
                { icon: '📸', label: 'Screenshot', action: () => showGesture('📸', 'Captured!') },
                { icon: pip ? '📺' : '🪟', label: pip ? 'Exit PiP' : 'Picture in Picture', action: () => setPip(!pip) },
                { icon: '⏰', label: sleepMin ? `Sleep: ${sleepMin}min` : 'Sleep Timer', action: () => { setShowMore(false); setShowSleep(true); } },
                { icon: 'ℹ️', label: 'File Info', action: () => { setShowMore(false); setShowInfo(true); } },
              ].map((item, i) => (
                <button key={i} onClick={() => { item.action(); if (!['Sleep Timer','File Info'].includes(item.label) && !item.label.startsWith('Sleep:')) setShowMore(false); }} className="w-full flex items-center gap-3.5 px-3 py-3 rounded-xl hover:bg-white/5 transition-colors btn-press">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-[12px] text-white/70 font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </Glass>
        </Modal>
      )}

      {/* Subtitle picker */}
      {showSubs && (
        <Modal onClose={() => setShowSubs(false)}>
          <Glass className="mx-4 mb-6 p-5">
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold text-center mb-4">Subtitles</p>
            <button onClick={() => { setSelectedSubTrack(-1); setShowSubs(false); }}
              className={`w-full py-3 rounded-xl text-xs font-medium btn-press mb-2 ${selectedSubTrack === -1 ? 'bg-purple-500/20 text-purple-300 border border-purple-400/30' : 'glass-sm text-white/50'}`}>None</button>
            {v.subtitleTracks.map((t, i) => (
              <button key={i} onClick={() => { setSelectedSubTrack(i); setShowSubs(false); }}
                className={`w-full py-3 rounded-xl text-xs font-medium btn-press mb-2 ${selectedSubTrack === i ? 'bg-purple-500/20 text-purple-300 border border-purple-400/30' : 'glass-sm text-white/50'}`}>{t}</button>
            ))}
            {v.subtitleTracks.length === 0 && <p className="text-[11px] text-white/25 text-center py-4">No subtitle tracks found</p>}
            <button className="w-full py-3 rounded-xl text-xs font-medium btn-press glass-sm text-white/40 mt-2">📂 Load External Subtitle</button>
          </Glass>
        </Modal>
      )}

      {/* Audio picker */}
      {showAudio && (
        <Modal onClose={() => setShowAudio(false)}>
          <Glass className="mx-4 mb-6 p-5">
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold text-center mb-4">Audio Tracks</p>
            {v.audioTracks.map((t, i) => (
              <button key={i} onClick={() => { setSelectedAudioTrack(i); setShowAudio(false); }}
                className={`w-full py-3 rounded-xl text-xs font-medium btn-press mb-2 ${selectedAudioTrack === i ? 'bg-purple-500/20 text-purple-300 border border-purple-400/30' : 'glass-sm text-white/50'}`}>{t}</button>
            ))}
          </Glass>
        </Modal>
      )}

      {/* Sleep timer */}
      {showSleep && (
        <Modal onClose={() => setShowSleep(false)}>
          <Glass className="mx-4 mb-6 p-5">
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold text-center mb-4">Sleep Timer</p>
            <button onClick={() => { setSleepMin(null); setShowSleep(false); }}
              className={`w-full py-3 rounded-xl text-xs font-medium btn-press mb-2 ${sleepMin === null ? 'bg-purple-500/20 text-purple-300 border border-purple-400/30' : 'glass-sm text-white/50'}`}>Off</button>
            {SLEEP_TIMES.map(t => (
              <button key={t} onClick={() => { setSleepMin(t); setShowSleep(false); }}
                className={`w-full py-3 rounded-xl text-xs font-medium btn-press mb-2 ${sleepMin === t ? 'bg-purple-500/20 text-purple-300 border border-purple-400/30' : 'glass-sm text-white/50'}`}>{t} minutes</button>
            ))}
          </Glass>
        </Modal>
      )}

      {/* File info */}
      {showInfo && (
        <Modal onClose={() => setShowInfo(false)}>
          <Glass className="mx-4 mb-6 p-5 max-h-[70vh] overflow-y-auto">
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold text-center mb-4">File Details</p>
            {[
              ['File Name', v.fileName], ['Location', v.path], ['Size', v.size],
              ['Duration', v.duration], ['Resolution', v.resolution + ` (${v.resLabel})`],
              ['Format', v.format], ['Codec', v.codec], ['Date Added', v.dateAdded],
              ['Play Count', String(v.playCount)], ['Audio Tracks', v.audioTracks.join(', ') || 'None'],
              ['Subtitles', v.subtitleTracks.join(', ') || 'None'],
            ].map(([l, val]) => (
              <div key={l} className="flex justify-between items-start py-2 border-b border-white/5 last:border-0">
                <span className="text-[11px] text-white/30 shrink-0">{l}</span>
                <span className="text-[11px] text-white/60 text-right ml-4 break-all">{val}</span>
              </div>
            ))}
          </Glass>
        </Modal>
      )}
    </div>
  );
}
