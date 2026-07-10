import { Glass, Circle, BackBtn, SettingRow, SectionLabel } from './UI';
import { useApp } from '../context/AppContext';
import { SUPPORTED_VIDEO, SUPPORTED_AUDIO, SUPPORTED_SUBS, SPEEDS } from '../data/videos';
import type { AppSettings } from '../context/AppContext';

type Size = 'small' | 'medium' | 'large';

function SizeSlider({ label, value, onChange, icon }: { label: string; value: Size; onChange: (v: Size) => void; icon: string }) {
  const opts: Size[] = ['small','medium','large'];
  return (
    <Glass className="px-5 py-5">
      <div className="flex items-center gap-4 mb-4">
        <Circle className="w-9 h-9 flex items-center justify-center text-sm shrink-0">{icon}</Circle>
        <div className="text-center flex-1">
          <p className="text-[13px] text-white/85 font-medium">{label}</p>
          <p className="text-[10px] text-white/35 mt-0.5 capitalize">{value}</p>
        </div>
        <div className="w-9"/>
      </div>
      <div className="px-1">
        <input type="range" min="0" max="2" step="1" value={opts.indexOf(value)} onChange={e => onChange(opts[parseInt(e.target.value)])} className="range-lux w-full"/>
        <div className="flex justify-between mt-2">
          {opts.map(o => (
            <button key={o} onClick={() => onChange(o)} className={`text-[10px] font-semibold capitalize px-3 py-1 rounded-full transition-colors btn-press ${value === o ? 'text-white bg-white/8' : 'text-white/25'}`}>{o}</button>
          ))}
        </div>
      </div>
    </Glass>
  );
}

export default function Settings({ onBack }: { onBack: () => void }) {
  const { settings, set } = useApp();

  const toggle = <K extends keyof AppSettings>(k: K) => {
    set(k, !settings[k] as AppSettings[K]);
  };

  return (
    <div className="space-y-4 pb-6">
      <BackBtn onClick={onBack} />

      {/* Header */}
      <Glass className="px-6 py-6 text-center">
        <Circle className="w-14 h-14 flex items-center justify-center text-2xl mx-auto mb-3">⚙️</Circle>
        <h2 className="text-base text-white font-semibold">Settings</h2>
        <p className="text-[10px] text-white/35 mt-1.5">Customize your player experience</p>
      </Glass>

      {/* Offline status */}
      <Glass className="px-5 py-4">
        <div className="flex items-center gap-3.5">
          <Circle className="w-9 h-9 flex items-center justify-center text-sm shrink-0">🔒</Circle>
          <div className="flex-1">
            <p className="text-[13px] text-white/80 font-medium">100% Offline</p>
            <p className="text-[9px] text-white/30 mt-0.5">No internet access. All videos from local storage.</p>
          </div>
          <span className="w-2 h-2 rounded-full bg-green-400 shadow-lg shadow-green-400/50 shrink-0"/>
        </div>
      </Glass>

      {/* Display */}
      <SectionLabel>Display & Accessibility</SectionLabel>
      <SizeSlider label="Text Size" value={settings.textSize} onChange={v => set('textSize', v)} icon="🔤"/>
      <SizeSlider label="UI Scale" value={settings.uiScale} onChange={v => set('uiScale', v)} icon="📐"/>
      <SizeSlider label="Icon Size" value={settings.iconSize} onChange={v => set('iconSize', v)} icon="🎯"/>

      <Glass className="px-5 py-4">
        <SettingRow icon="🎨" label="Theme" detail={settings.theme} onClick={() => set('theme', settings.theme === 'amoled' ? 'dark' : settings.theme === 'dark' ? 'midnight' : 'amoled')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🌐" label="Language" detail={settings.language} />
      </Glass>

      {/* Playback */}
      <SectionLabel>Playback</SectionLabel>
      <Glass className="px-5 py-4">
        <SettingRow icon="⏩" label="Default Speed" detail={`${settings.defaultSpeed}×`} onClick={() => {
          const i = SPEEDS.indexOf(settings.defaultSpeed);
          set('defaultSpeed', SPEEDS[(i + 1) % SPEEDS.length]);
        }}/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🔁" label="Repeat Mode" detail={settings.repeatMode} onClick={() => set('repeatMode', settings.repeatMode === 'off' ? 'one' : settings.repeatMode === 'one' ? 'all' : 'off')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="⏭️" label="Auto Next Video" toggle toggled={settings.autoNext} onClick={() => toggle('autoNext')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="📐" label="Aspect Ratio" detail={settings.aspectMode} onClick={() => {
          const m = ['fit','fill','crop','stretch','16:9','4:3'] as const;
          const i = m.indexOf(settings.aspectMode); set('aspectMode', m[(i+1)%m.length]);
        }}/>
      </Glass>

      {/* Gestures */}
      <SectionLabel>Gesture Controls</SectionLabel>
      <Glass className="px-5 py-4">
        <SettingRow icon="👆" label="Double Tap Seek" toggle toggled={settings.gestureDoubleTap} onClick={() => toggle('gestureDoubleTap')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="👈" label="Swipe Seek" toggle toggled={settings.gestureSwipeSeek} onClick={() => toggle('gestureSwipeSeek')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="☀️" label="Brightness Gesture" toggle toggled={settings.gestureBrightness} onClick={() => toggle('gestureBrightness')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🔊" label="Volume Gesture" toggle toggled={settings.gestureVolume} onClick={() => toggle('gestureVolume')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🤏" label="Pinch to Zoom" toggle toggled={settings.gesturePinchZoom} onClick={() => toggle('gesturePinchZoom')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="👇" label="Long Press 2× Speed" toggle toggled={settings.gestureLongPress} onClick={() => toggle('gestureLongPress')} />
      </Glass>

      {/* Decoder */}
      <SectionLabel>Decoder System</SectionLabel>
      <Glass className="px-5 py-4">
        <SettingRow icon="🔧" label="Decoder" detail={settings.decoder} onClick={() => {
          const d = ['auto','hardware','hardware+','software'] as const;
          const i = d.indexOf(settings.decoder); set('decoder', d[(i+1)%d.length]);
        }}/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="⚡" label="Hardware Acceleration" toggle toggled={settings.hwAccel} onClick={() => toggle('hwAccel')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🎮" label="GPU Rendering" toggle toggled={settings.gpuRender} onClick={() => toggle('gpuRender')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="✨" label="HDR Support" toggle toggled={settings.hdr} onClick={() => toggle('hdr')} />
      </Glass>

      {/* Subtitle */}
      <SectionLabel>Subtitles</SectionLabel>
      <Glass className="px-5 py-4">
        <SettingRow icon="📏" label="Font Size" detail={`${settings.subtitleStyle.fontSize}px`} onClick={() => {
          const s = settings.subtitleStyle;
          set('subtitleStyle', { ...s, fontSize: s.fontSize >= 36 ? 16 : s.fontSize + 2 });
        }}/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🎨" label="Font Color" detail={settings.subtitleStyle.color} onClick={() => {
          const colors = ['#ffffff','#ffff00','#00ff00','#00ffff','#ff69b4'];
          const i = colors.indexOf(settings.subtitleStyle.color);
          set('subtitleStyle', { ...settings.subtitleStyle, color: colors[(i+1)%colors.length] });
        }}/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="📝" label="Font Style" detail={settings.subtitleStyle.fontStyle} onClick={() => {
          const fs = ['normal','bold','italic'] as const;
          const i = fs.indexOf(settings.subtitleStyle.fontStyle);
          set('subtitleStyle', { ...settings.subtitleStyle, fontStyle: fs[(i+1)%fs.length] });
        }}/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🔲" label="Background" detail={`${Math.round(settings.subtitleStyle.bgOpacity * 100)}%`} onClick={() => {
          set('subtitleStyle', { ...settings.subtitleStyle, bgOpacity: settings.subtitleStyle.bgOpacity >= 1 ? 0 : settings.subtitleStyle.bgOpacity + 0.25 });
        }}/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="⭕" label="Outline" toggle toggled={settings.subtitleStyle.outline} onClick={() => {
          set('subtitleStyle', { ...settings.subtitleStyle, outline: !settings.subtitleStyle.outline });
        }}/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="📍" label="Position" detail={settings.subtitleStyle.position} onClick={() => {
          set('subtitleStyle', { ...settings.subtitleStyle, position: settings.subtitleStyle.position === 'bottom' ? 'top' : 'bottom' });
        }}/>
      </Glass>

      {/* Audio */}
      <SectionLabel>Audio</SectionLabel>
      <Glass className="px-5 py-4">
        <SettingRow icon="🔊" label="Audio Boost" toggle toggled={settings.audioBoost} onClick={() => toggle('audioBoost')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🎧" label="Virtual Surround" toggle toggled={settings.virtualSurround} onClick={() => toggle('virtualSurround')} />
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🔇" label="Background Playback" toggle toggled={settings.bgPlayback} onClick={() => toggle('bgPlayback')} />
      </Glass>

      {/* Files */}
      <SectionLabel>File Management</SectionLabel>
      <Glass className="px-5 py-4">
        <SettingRow icon="📂" label="Scan Folders" detail="6 folders"/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🔍" label="Min File Size" detail="1 MB"/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="👁️" label="Show Hidden Files" toggle toggled={settings.scanHidden} onClick={() => toggle('scanHidden')} />
      </Glass>

      {/* Storage */}
      <SectionLabel>Storage</SectionLabel>
      <Glass className="px-5 py-4">
        <div className="flex items-center gap-3.5 mb-3">
          <Circle className="w-9 h-9 flex items-center justify-center text-sm shrink-0">💾</Circle>
          <div className="flex-1">
            <p className="text-[13px] text-white/80 font-medium">Internal Storage</p>
            <p className="text-[9px] text-white/25 mt-0.5">74.2 GB used of 128 GB</p>
          </div>
        </div>
        <div className="stor-bar"><div className="stor-fill" style={{ width: '58%' }}/></div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[['Videos','17.8 GB','from-purple-500 to-blue-500'],['Apps','28.2 GB','from-pink-500 to-orange-400'],['Other','28.2 GB','from-green-400 to-cyan-400']].map(([l,s,g]) => (
            <div key={l} className="text-center">
              <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${g} mx-auto mb-1`}/>
              <p className="text-[9px] text-white/40">{l}</p>
              <p className="text-[9px] text-white/20">{s}</p>
            </div>
          ))}
        </div>
      </Glass>

      {/* Privacy */}
      <SectionLabel>Privacy & Security</SectionLabel>
      <Glass className="px-5 py-4">
        <SettingRow icon="🔐" label="Private Folder PIN" detail="••••"/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🛡️" label="Data Collection" detail="None"/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🌐" label="Network Access" detail="Disabled"/>
      </Glass>

      {/* Supported formats */}
      <SectionLabel>Supported Formats</SectionLabel>
      <Glass className="px-5 py-4">
        <p className="text-[10px] text-white/30 uppercase tracking-widest font-semibold mb-2">Video</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {SUPPORTED_VIDEO.map(f => <span key={f} className="text-[9px] text-white/45 bg-white/5 px-2 py-1 rounded-lg font-medium">{f}</span>)}
        </div>
        <p className="text-[10px] text-white/30 uppercase tracking-widest font-semibold mb-2">Audio</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {SUPPORTED_AUDIO.map(f => <span key={f} className="text-[9px] text-white/45 bg-white/5 px-2 py-1 rounded-lg font-medium">{f}</span>)}
        </div>
        <p className="text-[10px] text-white/30 uppercase tracking-widest font-semibold mb-2">Subtitles</p>
        <div className="flex flex-wrap gap-1.5">
          {SUPPORTED_SUBS.map(f => <span key={f} className="text-[9px] text-white/45 bg-white/5 px-2 py-1 rounded-lg font-medium">{f}</span>)}
        </div>
      </Glass>

      {/* About */}
      <SectionLabel>About</SectionLabel>
      <Glass className="px-5 py-4">
        <SettingRow icon="📱" label="App Version" detail="v3.5.0"/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🧠" label="Decoder Engine" detail={settings.decoder}/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="⚡" label="Performance" detail="Optimized"/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="🔋" label="Battery Mode" detail="Efficient"/>
        <div className="h-px bg-white/5 my-3"/>
        <SettingRow icon="💾" label="Cache" detail="Auto-managed"/>
      </Glass>
    </div>
  );
}
