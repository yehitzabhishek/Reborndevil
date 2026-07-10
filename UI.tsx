import type { ReactNode } from 'react';

/* Glass Island containers */
export function Glass({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return <div className={`glass ${className}`} onClick={onClick} role={onClick?'button':undefined} tabIndex={onClick?0:undefined}>{children}</div>;
}
export function GlassSm({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return <div className={`glass-sm ${className}`} onClick={onClick} role={onClick?'button':undefined}>{children}</div>;
}
export function Pill({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return <div className={`glass-pill ${className}`} onClick={onClick} role={onClick?'button':undefined}>{children}</div>;
}
export function Circle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`glass-circle ${className}`}>{children}</div>;
}

/* Thumbnail from gradient */
export function Thumb({ grad, icon, dur, fmt, res, fav, cls = '' }: {
  grad: string; icon: string; dur: string; fmt: string; res: string; fav?: boolean; cls?: string;
}) {
  return (
    <div className={`thumb-grad relative ${cls}`}>
      <div className="w-full h-full flex items-center justify-center" style={{ background: grad }}>
        <span className="text-3xl drop-shadow-lg select-none">{icon}</span>
      </div>
      <span className="absolute bottom-1.5 right-1.5 bg-black/70 text-[9px] font-semibold text-white px-1.5 py-0.5 rounded-md backdrop-blur-sm">{dur}</span>
      <span className="absolute top-1.5 left-1.5 bg-black/50 text-[8px] font-bold text-white/80 px-1.5 py-0.5 rounded-md uppercase backdrop-blur-sm">{fmt}</span>
      <span className="absolute bottom-1.5 left-1.5 bg-black/50 text-[8px] font-semibold text-white/70 px-1.5 py-0.5 rounded-md backdrop-blur-sm">{res}</span>
      {fav && <span className="absolute top-1.5 right-1.5 text-[10px]">❤️</span>}
    </div>
  );
}

/* Setting row */
export function SettingRow({ icon, label, detail, onClick, toggle, toggled }: {
  icon: string; label: string; detail?: string; onClick?: () => void; toggle?: boolean; toggled?: boolean;
}) {
  return (
    <button className="w-full flex items-center gap-4 py-2 btn-press text-left" onClick={onClick}>
      <Circle className="w-9 h-9 flex items-center justify-center text-sm shrink-0">{icon}</Circle>
      <span className="text-[13px] text-white/80 font-medium flex-1">{label}</span>
      {toggle !== undefined ? (
        <div className={`w-10 h-[22px] rounded-full relative transition-colors duration-200 ${toggled ? 'bg-purple-500' : 'bg-white/10'}`}>
          <div className={`absolute top-[3px] w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${toggled ? 'left-[22px]' : 'left-[3px]'}`}/>
        </div>
      ) : (
        <>
          {detail && <span className="text-[11px] text-white/35">{detail}</span>}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
        </>
      )}
    </button>
  );
}

/* Section label */
export function SectionLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <Pill className={`px-4 py-2.5 text-center ${className}`}>
      <p className="text-[10px] text-white/45 uppercase tracking-[0.15em] font-semibold">{children}</p>
    </Pill>
  );
}

/* Back button */
export function BackBtn({ onClick, label = 'Back' }: { onClick: () => void; label?: string }) {
  return (
    <Pill className="inline-flex items-center gap-2.5 px-4 py-2.5 cursor-pointer btn-press hover:bg-white/10 transition-colors" onClick={onClick}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
      <span className="text-xs text-white/75 font-medium">{label}</span>
    </Pill>
  );
}

/* Modal backdrop */
export function Modal({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-lg slide-up" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
