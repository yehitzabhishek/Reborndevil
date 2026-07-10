import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

type Size = 'small' | 'medium' | 'large';
type DecoderType = 'auto' | 'hardware' | 'hardware+' | 'software';
type AspectMode = 'fit' | 'fill' | 'crop' | 'stretch' | '16:9' | '4:3';
type RepeatMode = 'off' | 'one' | 'all';

export interface SubtitleStyle {
  fontSize: number;
  color: string;
  bgOpacity: number;
  outline: boolean;
  fontStyle: 'normal' | 'bold' | 'italic';
  position: 'bottom' | 'top';
}

export interface AppSettings {
  textSize: Size;
  uiScale: Size;
  iconSize: Size;
  decoder: DecoderType;
  hwAccel: boolean;
  gpuRender: boolean;
  hdr: boolean;
  defaultSpeed: number;
  repeatMode: RepeatMode;
  autoNext: boolean;
  gestureSwipeSeek: boolean;
  gestureBrightness: boolean;
  gestureVolume: boolean;
  gesturePinchZoom: boolean;
  gestureDoubleTap: boolean;
  gestureLongPress: boolean;
  aspectMode: AspectMode;
  subtitleStyle: SubtitleStyle;
  audioBoost: boolean;
  virtualSurround: boolean;
  bgPlayback: boolean;
  sleepTimer: number | null;
  privatePin: string;
  theme: 'amoled' | 'dark' | 'midnight';
  language: string;
  scanHidden: boolean;
  excludedFolders: string[];
}

const defaults: AppSettings = {
  textSize: 'medium', uiScale: 'medium', iconSize: 'medium',
  decoder: 'auto', hwAccel: true, gpuRender: true, hdr: true,
  defaultSpeed: 1, repeatMode: 'off', autoNext: true,
  gestureSwipeSeek: true, gestureBrightness: true, gestureVolume: true,
  gesturePinchZoom: true, gestureDoubleTap: true, gestureLongPress: true,
  aspectMode: 'fit',
  subtitleStyle: { fontSize: 24, color: '#ffffff', bgOpacity: 0.5, outline: true, fontStyle: 'normal', position: 'bottom' },
  audioBoost: false, virtualSurround: false, bgPlayback: false,
  sleepTimer: null, privatePin: '1234',
  theme: 'amoled', language: 'English',
  scanHidden: false, excludedFolders: [],
};

interface Ctx {
  settings: AppSettings;
  set: <K extends keyof AppSettings>(k: K, v: AppSettings[K]) => void;
  txt: () => string;
  head: () => string;
  sub: () => string;
  ico: () => number;
  scale: () => number;
}

const C = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(defaults);

  const set = useCallback(<K extends keyof AppSettings>(k: K, v: AppSettings[K]) => {
    setSettings(p => ({ ...p, [k]: v }));
  }, []);

  const txt = () => ({ small: 'text-xs', medium: 'text-sm', large: 'text-base' }[settings.textSize]);
  const head = () => ({ small: 'text-sm', medium: 'text-base', large: 'text-lg' }[settings.textSize]);
  const sub = () => ({ small: 'text-[10px]', medium: 'text-xs', large: 'text-sm' }[settings.textSize]);
  const ico = () => ({ small: 16, medium: 20, large: 24 }[settings.iconSize]);
  const scale = () => ({ small: 0.92, medium: 1, large: 1.08 }[settings.uiScale]);

  return <C.Provider value={{ settings, set, txt, head, sub, ico, scale }}>{children}</C.Provider>;
}

export function useApp() {
  const c = useContext(C);
  if (!c) throw new Error('useApp must be inside AppProvider');
  return c;
}
