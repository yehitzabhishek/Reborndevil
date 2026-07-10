export interface LocalVideo {
  id: string;
  fileName: string;
  path: string;
  folder: string;
  size: string;
  sizeBytes: number;
  duration: string;
  durationSecs: number;
  resolution: string;
  resLabel: string;
  format: string;
  codec: string;
  dateAdded: string;
  dateModified: string;
  grad: string;
  icon: string;
  lastPlayed?: string;
  lastPosition?: number;
  playCount: number;
  isFavorite: boolean;
  isPrivate: boolean;
  bookmarks: number[];
  notes: { time: number; text: string }[];
  audioTracks: string[];
  subtitleTracks: string[];
}

export interface Folder {
  name: string;
  path: string;
  videoCount: number;
  totalSize: string;
  icon: string;
  hidden: boolean;
  excluded: boolean;
  isFavorite: boolean;
}

const G = [
  'linear-gradient(135deg,#667eea,#764ba2)','linear-gradient(135deg,#f093fb,#f5576c)',
  'linear-gradient(135deg,#4facfe,#00f2fe)','linear-gradient(135deg,#43e97b,#38f9d7)',
  'linear-gradient(135deg,#fa709a,#fee140)','linear-gradient(135deg,#a18cd1,#fbc2eb)',
  'linear-gradient(135deg,#fccb90,#d57eeb)','linear-gradient(135deg,#e0c3fc,#8ec5fc)',
  'linear-gradient(135deg,#f5576c,#ff6f61)','linear-gradient(135deg,#0250c5,#d43f8d)',
  'linear-gradient(135deg,#ffd89b,#19547b)','linear-gradient(135deg,#c471f5,#fa71cd)',
  'linear-gradient(135deg,#48c6ef,#6f86d6)','linear-gradient(135deg,#89f7fe,#66a6ff)',
  'linear-gradient(135deg,#9890e3,#b1f4cf)','linear-gradient(135deg,#ebc0fd,#d9ded8)',
  'linear-gradient(135deg,#f6d365,#fda085)','linear-gradient(135deg,#fbc2eb,#a6c1ee)',
  'linear-gradient(135deg,#a1c4fd,#c2e9fb)','linear-gradient(135deg,#fdcbf1,#e6dee9)',
  'linear-gradient(135deg,#d299c2,#fef9d7)','linear-gradient(135deg,#feada6,#f5efef)',
  'linear-gradient(135deg,#c3cfe2,#f5f7fa)','linear-gradient(135deg,#09203f,#537895)',
  'linear-gradient(135deg,#f83600,#f9d423)','linear-gradient(135deg,#e8198b,#c7eafd)',
  'linear-gradient(135deg,#00c9ff,#92fe9d)','linear-gradient(135deg,#fc5c7d,#6a82fb)',
];

function resLabel(r: string): string {
  const h = parseInt(r.split('x')[1] || r.split('x')[0]);
  if (h >= 4320) return '8K';
  if (h >= 2160) return '4K';
  if (h >= 1440) return '2K';
  if (h >= 1080) return '1080p';
  if (h >= 720) return '720p';
  if (h >= 480) return '480p';
  return '360p';
}

export const folders: Folder[] = [
  { name:'Camera', path:'/storage/emulated/0/DCIM/Camera', videoCount:6, totalSize:'3.2 GB', icon:'📷', hidden:false, excluded:false, isFavorite:true },
  { name:'Downloads', path:'/storage/emulated/0/Download', videoCount:7, totalSize:'6.1 GB', icon:'📥', hidden:false, excluded:false, isFavorite:false },
  { name:'Movies', path:'/storage/emulated/0/Movies', videoCount:5, totalSize:'12.8 GB', icon:'🎬', hidden:false, excluded:false, isFavorite:true },
  { name:'WhatsApp Video', path:'/storage/emulated/0/WhatsApp/Media/Video', videoCount:4, totalSize:'420 MB', icon:'💬', hidden:false, excluded:false, isFavorite:false },
  { name:'Telegram', path:'/storage/emulated/0/Telegram/Video', videoCount:3, totalSize:'1.8 GB', icon:'✈️', hidden:false, excluded:false, isFavorite:false },
  { name:'Screen Recording', path:'/storage/emulated/0/ScreenRecorder', videoCount:3, totalSize:'1.1 GB', icon:'📱', hidden:false, excluded:false, isFavorite:false },
];

function v(id:number, fn:string, path:string, folder:string, size:string, sb:number, dur:string, ds:number, res:string, fmt:string, codec:string, da:string, gi:number, ic:string, lp:string|undefined, lpos:number|undefined, pc:number, fav:boolean, priv:boolean, at:string[], st:string[]): LocalVideo {
  return { id:String(id), fileName:fn, path, folder, size, sizeBytes:sb, duration:dur, durationSecs:ds, resolution:res, resLabel:resLabel(res), format:fmt, codec, dateAdded:da, dateModified:da, grad:G[gi%G.length], icon:ic, lastPlayed:lp, lastPosition:lpos, playCount:pc, isFavorite:fav, isPrivate:priv, bookmarks:[], notes:[], audioTracks:at, subtitleTracks:st };
}

export const localVideos: LocalVideo[] = [
  // Camera (6)
  v(1,'VID_20260115_143022.mp4','/storage/emulated/0/DCIM/Camera','Camera','485 MB',485e6,'12:34',754,'1920x1080','MP4','H.264','2026-01-15',0,'📷','2 hours ago',320,3,false,false,['Audio 1 (AAC)'],[]),
  v(2,'VID_20260112_091547.mp4','/storage/emulated/0/DCIM/Camera','Camera','1.2 GB',1.2e9,'18:20',1100,'3840x2160','MP4','H.265','2026-01-12',1,'📷','Yesterday',450,1,true,false,['Audio 1 (AAC)'],[]),
  v(3,'VID_20260108_184230.mp4','/storage/emulated/0/DCIM/Camera','Camera','612 MB',612e6,'15:42',942,'1920x1080','MP4','H.264','2026-01-08',2,'📷',undefined,undefined,0,false,false,['Audio 1 (AAC)'],[]),
  v(4,'Slow_motion_sunset.mp4','/storage/emulated/0/DCIM/Camera','Camera','245 MB',245e6,'3:18',198,'1920x1080','MP4','H.264','2026-01-05',3,'🌅','3 days ago',120,5,true,false,['Audio 1 (AAC)'],[]),
  v(5,'Birthday_party_2025.mp4','/storage/emulated/0/DCIM/Camera','Camera','838 MB',838e6,'22:55',1375,'1920x1080','MP4','H.264','2025-12-28',4,'🎂','1 week ago',800,8,true,false,['Audio 1 (AAC)','Audio 2 (Stereo)'],[]),
  v(6,'Vacation_drone_4K.mp4','/storage/emulated/0/DCIM/Camera','Camera','1.8 GB',1.8e9,'8:12',492,'3840x2160','MP4','H.265','2025-12-20',27,'🚁','2 weeks ago',492,2,true,false,['Audio 1 (AAC)'],[]),
  // Downloads (7)
  v(7,'React_Advanced_Patterns.mkv','/storage/emulated/0/Download','Downloads','1.4 GB',1.4e9,'1:45:20',6320,'1920x1080','MKV','H.264','2026-01-14',5,'💻','Today',2400,2,false,false,['Audio 1 (AAC)','Audio 2 (Commentary)'],['English.srt','Spanish.srt']),
  v(8,'Cooking_Masterclass_EP3.mp4','/storage/emulated/0/Download','Downloads','890 MB',890e6,'52:18',3138,'1920x1080','MP4','H.264','2026-01-13',6,'🍳',undefined,undefined,0,false,false,['Audio 1 (AAC)'],['English.srt']),
  v(9,'Guitar_Lesson_Advanced.mp4','/storage/emulated/0/Download','Downloads','650 MB',650e6,'38:45',2325,'1280x720','MP4','H.264','2026-01-10',7,'🎸','4 days ago',1200,3,true,false,['Audio 1 (AAC)'],[]),
  v(10,'Workout_HIIT_30min.mp4','/storage/emulated/0/Download','Downloads','420 MB',420e6,'30:00',1800,'1920x1080','MP4','H.264','2026-01-09',8,'💪','Yesterday',1800,12,true,false,['Audio 1 (AAC)'],[]),
  v(11,'Python_Machine_Learning.mkv','/storage/emulated/0/Download','Downloads','1.1 GB',1.1e9,'1:22:30',4950,'1920x1080','MKV','H.264','2026-01-07',9,'🐍',undefined,undefined,0,false,false,['Audio 1 (AAC)'],['English.srt']),
  v(12,'Documentary_Deep_Ocean.mp4','/storage/emulated/0/Download','Downloads','2.2 GB',2.2e9,'1:48:15',6495,'3840x2160','MP4','H.265','2026-01-04',10,'🐋','5 days ago',3000,1,false,false,['Audio 1 (AAC)','Audio 2 (French)'],['English.srt','French.srt']),
  v(13,'Yoga_Morning_Flow.mp4','/storage/emulated/0/Download','Downloads','380 MB',380e6,'25:10',1510,'1920x1080','MP4','H.264','2026-01-02',26,'🧘',undefined,undefined,0,false,false,['Audio 1 (AAC)'],[]),
  // Movies (5)
  v(14,'The_Great_Adventure.mkv','/storage/emulated/0/Movies','Movies','3.4 GB',3.4e9,'2:15:30',8130,'1920x1080','MKV','H.265','2026-01-11',11,'🎬','2 days ago',4000,1,true,false,['Audio 1 (DTS)','Audio 2 (AAC)','Audio 3 (Commentary)'],['English.srt','Spanish.srt','French.ass']),
  v(15,'Comedy_Night_Special.mp4','/storage/emulated/0/Movies','Movies','1.8 GB',1.8e9,'1:42:00',6120,'1920x1080','MP4','H.264','2026-01-06',12,'😂',undefined,undefined,0,false,false,['Audio 1 (AAC)'],['English.srt']),
  v(16,'Sci_Fi_Chronicles_S01E01.mkv','/storage/emulated/0/Movies','Movies','2.8 GB',2.8e9,'1:58:45',7125,'3840x2160','MKV','H.265','2025-12-30',13,'🚀','1 week ago',5000,2,true,false,['Audio 1 (DTS)','Audio 2 (AAC)'],['English.srt','Japanese.ass']),
  v(17,'Thriller_Dark_Night.mp4','/storage/emulated/0/Movies','Movies','2.1 GB',2.1e9,'1:35:20',5720,'1920x1080','MP4','H.264','2025-12-25',14,'🌙',undefined,undefined,0,false,false,['Audio 1 (AAC)'],['English.srt']),
  v(18,'Animated_Journey_4K.mkv','/storage/emulated/0/Movies','Movies','4.5 GB',4.5e9,'1:52:00',6720,'3840x2160','MKV','AV1','2025-12-18',25,'✨','3 weeks ago',6720,3,true,false,['Audio 1 (FLAC)','Audio 2 (AAC)'],['English.srt','Hindi.srt','Chinese.ass']),
  // WhatsApp (4)
  v(19,'VID-20260114-WA0023.mp4','/storage/emulated/0/WhatsApp/Media/Video','WhatsApp Video','18 MB',18e6,'0:32',32,'720x1280','MP4','H.264','2026-01-14',15,'💬','Today',0,4,false,false,['Audio 1 (AAC)'],[]),
  v(20,'VID-20260112-WA0015.mp4','/storage/emulated/0/WhatsApp/Media/Video','WhatsApp Video','45 MB',45e6,'1:15',75,'1080x1920','MP4','H.264','2026-01-12',16,'💬',undefined,undefined,1,false,false,['Audio 1 (AAC)'],[]),
  v(21,'Funny_Cat_WA.mp4','/storage/emulated/0/WhatsApp/Media/Video','WhatsApp Video','12 MB',12e6,'0:18',18,'640x480','MP4','H.264','2026-01-10',17,'🐱','3 days ago',0,15,true,false,['Audio 1 (AAC)'],[]),
  v(22,'WA_Wedding_Highlights.mp4','/storage/emulated/0/WhatsApp/Media/Video','WhatsApp Video','85 MB',85e6,'3:42',222,'1920x1080','MP4','H.264','2026-01-08',22,'💒','5 days ago',0,3,false,false,['Audio 1 (AAC)'],[]),
  // Telegram (3)
  v(23,'Tech_Review_2026.mp4','/storage/emulated/0/Telegram/Video','Telegram','520 MB',520e6,'22:10',1330,'1920x1080','MP4','H.264','2026-01-13',18,'📱','Yesterday',900,1,false,false,['Audio 1 (AAC)'],[]),
  v(24,'Travel_Vlog_Japan.mp4','/storage/emulated/0/Telegram/Video','Telegram','780 MB',780e6,'28:45',1725,'1920x1080','MP4','H.265','2026-01-08',19,'✈️',undefined,undefined,0,true,false,['Audio 1 (AAC)'],['Japanese.srt']),
  v(25,'Music_Mix_January.mp4','/storage/emulated/0/Telegram/Video','Telegram','400 MB',400e6,'45:00',2700,'1280x720','MP4','H.264','2026-01-03',20,'🎵','6 days ago',2700,7,true,false,['Audio 1 (AAC)'],[]),
  // Screen Recording (3)
  v(26,'Screen_Rec_20260115.mp4','/storage/emulated/0/ScreenRecorder','Screen Recording','210 MB',210e6,'18:30',1110,'1080x2400','MP4','H.264','2026-01-15',21,'📱','Just now',1110,1,false,false,['Audio 1 (AAC)'],[]),
  v(27,'PUBG_Gameplay_Record.mp4','/storage/emulated/0/ScreenRecorder','Screen Recording','680 MB',680e6,'35:12',2112,'1080x2400','MP4','H.264','2026-01-11',23,'🎮','2 days ago',1500,3,false,false,['Audio 1 (AAC)','Audio 2 (Mic)'],[]),
  v(28,'App_Demo_Presentation.mp4','/storage/emulated/0/ScreenRecorder','Screen Recording','260 MB',260e6,'14:50',890,'1080x2400','MP4','H.264','2026-01-06',24,'📊',undefined,undefined,0,false,false,['Audio 1 (AAC)'],[]),
];

export type SortBy = 'name' | 'date' | 'size' | 'duration' | 'resolution';
export function sortVideos(arr: LocalVideo[], by: SortBy): LocalVideo[] {
  return [...arr].sort((a, b) => {
    switch (by) {
      case 'name': return a.fileName.localeCompare(b.fileName);
      case 'date': return b.dateAdded.localeCompare(a.dateAdded);
      case 'size': return b.sizeBytes - a.sizeBytes;
      case 'duration': return b.durationSecs - a.durationSecs;
      case 'resolution': return parseInt(b.resolution) - parseInt(a.resolution);
    }
  });
}

export const SUPPORTED_VIDEO = ['MP4','MKV','AVI','MOV','FLV','WMV','MPEG','MPG','TS','M2TS','3GP','WebM','OGV','ASF','RMVB','VOB','DIVX','XVID','HEVC','AVC','AV1'];
export const SUPPORTED_AUDIO = ['MP3','AAC','M4A','FLAC','WAV','OGG','OPUS','AMR'];
export const SUPPORTED_SUBS = ['SRT','ASS','SSA','SUB','VTT'];
export const SPEEDS = [0.25,0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.5,4,4.5,5];
export const SLEEP_TIMES = [10,20,30,45,60];
