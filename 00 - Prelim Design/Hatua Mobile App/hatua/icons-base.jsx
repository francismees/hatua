// icons-base.jsx — Design tokens, icons, and base components for Hatua Parent App

// ─── Design Tokens ────────────────────────────────────────────────────────────
const HT = {
  primary:'#1E3C72', p900:'#0E1E3C', p800:'#15294F', p600:'#2A4E8C', p500:'#3A609F',
  p300:'#8AA0C4', p200:'#C2CFE3', p100:'#E5EBF3', p50:'#F2F5FA',
  secondary:'#3B93B0', s800:'#246076', s700:'#2D7691', s500:'#56A6BF',
  s300:'#9ACBDA', s100:'#DCEDF2', s50:'#EFF7F9',
  tertiary:'#F7DBBC', t700:'#E9B98A', t600:'#F2CBA1', t300:'#FBEAD7', t100:'#FEF6EE',
  canvas:'#F8FAFC', surface:'#FFFFFF', surfaceTint:'#EFF7F9',
  border:'#E3E9F1', borderStrong:'#CDD7E5',
  text:'#15294F', text2:'#4A5C78', text3:'#6B7A93',
  onDark:'#FFFFFF', onTertiary:'#1E3C72',
  success:'#2E8B6F', successBg:'#E6F2EE',
  warning:'#C98A3C', warningBg:'#FBF0DF',
  danger:'#C0492F', dangerBg:'#F8E7E2',
  info:'#3B93B0', infoBg:'#EFF7F9',
  grad:'linear-gradient(135deg,#1E3C72 0%,#3B93B0 100%)',
  gradV:'linear-gradient(180deg,#1E3C72 0%,#3B93B0 100%)',
  gradSoft:'linear-gradient(135deg,rgba(30,60,114,.10) 0%,rgba(59,147,176,.10) 100%)',
  shadowCard:'0 2px 10px rgba(21,41,79,.06)',
  shadowMd:'0 4px 12px rgba(21,41,79,.08)',
  shadowLg:'0 10px 24px rgba(21,41,79,.10)',
  font:"'Poppins',system-ui,-apple-system,sans-serif",
};
window.HT = HT;

// ─── Icons (Lucide-style SVG) ─────────────────────────────────────────────────
const ICONS = {
  home:<g><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></g>,
  sprout:<g><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 00-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></g>,
  inbox:<g><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/></g>,
  school:<g><path d="M14 22v-4a2 2 0 00-4 0v4"/><path d="M18 10L21.45 11.72a1 1 0 01.55.9V20a2 2 0 01-2 2H4a2 2 0 01-2-2v-7.38a1 1 0 01.55-.9L6 10"/><path d="m4 6 7.1-3.55a2 2 0 011.8 0L20 6"/><circle cx="12" cy="9" r="2"/></g>,
  bell:<g><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></g>,
  'chevron-right':<g><polyline points="9 18 15 12 9 6"/></g>,
  'chevron-left':<g><polyline points="15 18 9 12 15 6"/></g>,
  'chevron-down':<g><polyline points="6 9 12 15 18 9"/></g>,
  x:<g><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></g>,
  check:<g><polyline points="20 6 9 17 4 12"/></g>,
  'check-check':<g><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></g>,
  plus:<g><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></g>,
  'more-vertical':<g><circle cx="12" cy="5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="19" r="1" fill="currentColor"/></g>,
  'arrow-right':<g><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></g>,
  'arrow-left':<g><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></g>,
  heart:<g><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></g>,
  bookmark:<g><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></g>,
  'share-2':<g><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></g>,
  users:<g><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></g>,
  send:<g><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></g>,
  paperclip:<g><path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/></g>,
  'shield-check':<g><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></g>,
  shield:<g><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></g>,
  lock:<g><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></g>,
  user:<g><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></g>,
  settings:<g><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></g>,
  'log-out':<g><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></g>,
  calendar:<g><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></g>,
  clock:<g><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></g>,
  'map-pin':<g><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></g>,
  'edit-2':<g><path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></g>,
  camera:<g><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></g>,
  image:<g><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></g>,
  star:<g><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></g>,
  sparkles:<g><path d="M9.937 15.5A2 2 0 008.5 14.063l-6.135-1.582a.5.5 0 010-.962L8.5 9.936A2 2 0 009.937 8.5l1.582-6.135a.5.5 0 01.962 0L14.063 8.5A2 2 0 0015.5 9.937l6.135 1.581a.5.5 0 010 .964L15.5 14.063a2 2 0 00-1.437 1.437l-1.582 6.135a.5.5 0 01-.962 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></g>,
  sun:<g><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></g>,
  'cloud-off':<g><path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 009 19h8.5a4.5 4.5 0 001.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0017.5 9h-1.79A7.008 7.008 0 0010 5.07"/></g>,
  'refresh-cw':<g><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></g>,
  megaphone:<g><path d="M3 11l19-9-9 19-2-8-8-2z"/></g>,
  'file-text':<g><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></g>,
  wallet:<g><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 14h.01"/><path d="M2 10h20"/></g>,
  sliders:<g><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></g>,
  palette:<g><circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></g>,
  'book-open':<g><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></g>,
  'scan-line':<g><path d="M3 7V5a2 2 0 012-2h2"/><path d="M17 3h2a2 2 0 012 2v2"/><path d="M21 17v2a2 2 0 01-2 2h-2"/><path d="M7 21H5a2 2 0 01-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></g>,
  'message-circle':<g><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></g>,
  'alert-triangle':<g><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></g>,
  info:<g><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></g>,
  'check-circle':<g><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></g>,
  'user-plus':<g><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></g>,
  history:<g><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></g>,
  download:<g><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></g>,
  'help-circle':<g><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></g>,
  globe:<g><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></g>,
  award:<g><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></g>,
  'car':<g><path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v9a2 2 0 01-2 2h-2"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></g>,
  phone:<g><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-5-5 19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/></g>,
};

function HIcon({ name, size=24, color='currentColor', strokeWidth=2, style={} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {ICONS[name] || null}
    </svg>
  );
}
window.HIcon = HIcon;

// ─── Avatar ───────────────────────────────────────────────────────────────────
function Avatar({ initial='A', size=40, bg, fg, src }) {
  const b = bg || HT.p100;
  const f = fg || HT.primary;
  return (
    <div style={{width:size,height:size,borderRadius:'50%',background:b,
      display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,overflow:'hidden'}}>
      {src ? <img src={src} style={{width:'100%',height:'100%',objectFit:'cover'}}/> :
        <span style={{fontFamily:HT.font,fontWeight:700,fontSize:size*0.4,color:f,lineHeight:1}}>{initial}</span>}
    </div>
  );
}
window.Avatar = Avatar;

// ─── Chip (category pill — Tertiary fill + navy text) ─────────────────────────
function Chip({ children, variant='tertiary', small=false }) {
  const variants = {
    tertiary:{bg:HT.tertiary,color:HT.onTertiary},
    secondary:{bg:HT.s50,color:HT.secondary},
    primary:{bg:HT.p50,color:HT.primary},
    success:{bg:HT.successBg,color:HT.success},
    warning:{bg:HT.warningBg,color:HT.warning},
    danger:{bg:HT.dangerBg,color:HT.danger},
  };
  const v = variants[variant] || variants.tertiary;
  return (
    <span style={{display:'inline-block',background:v.bg,color:v.color,
      fontFamily:HT.font,fontWeight:600,fontSize:small?11:12,
      padding:small?'2px 8px':'4px 11px',borderRadius:999,lineHeight:1.5}}>
      {children}
    </span>
  );
}
window.Chip = Chip;

// ─── Card ─────────────────────────────────────────────────────────────────────
function Card({ children, style={}, onClick }) {
  return (
    <div onClick={onClick} style={{background:HT.surface,borderRadius:20,
      boxShadow:HT.shadowCard,overflow:'hidden',cursor:onClick?'pointer':undefined,...style}}>
      {children}
    </div>
  );
}
window.Card = Card;

// ─── Toggle (iOS-style) ───────────────────────────────────────────────────────
function Toggle({ on=false, onChange }) {
  return (
    <div onClick={()=>onChange&&onChange(!on)} style={{width:51,height:31,borderRadius:999,
      background:on?HT.secondary:'#E5E5EA',position:'relative',cursor:'pointer',
      transition:'background .2s',flexShrink:0}}>
      <div style={{position:'absolute',top:2,left:on?22:2,width:27,height:27,
        borderRadius:'50%',background:'#fff',boxShadow:'0 2px 6px rgba(0,0,0,.2)',
        transition:'left .2s'}}/>
    </div>
  );
}
window.Toggle = Toggle;

// ─── Button ───────────────────────────────────────────────────────────────────
function Btn({ children, variant='primary', full=false, onClick, style={}, disabled=false }) {
  const V = {
    primary:{background:HT.primary,color:'#fff',border:'none'},
    secondary:{background:HT.secondary,color:'#fff',border:'none'},
    white:{background:'#fff',color:HT.primary,border:'none'},
    ghost:{background:'transparent',color:HT.secondary,border:`1.5px solid ${HT.s100}`},
    gradient:{background:HT.grad,color:'#fff',border:'none'},
    outline:{background:'transparent',color:HT.text2,border:`1.5px solid ${HT.border}`},
    danger:{background:HT.danger,color:'#fff',border:'none'},
  }[variant] || {background:HT.primary,color:'#fff',border:'none'};
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width:full?'100%':'auto',height:52,padding:'0 24px',borderRadius:999,
      ...V,fontFamily:HT.font,fontWeight:600,fontSize:16,cursor:'pointer',
      display:'flex',alignItems:'center',justifyContent:'center',gap:8,
      opacity:disabled?.5:1,...style}}>
      {children}
    </button>
  );
}
window.Btn = Btn;

// ─── Glass card (for gradient backgrounds) ────────────────────────────────────
function GlassCard({ children, style={} }) {
  return (
    <div style={{background:'rgba(255,255,255,0.13)',border:'1px solid rgba(255,255,255,.2)',
      borderRadius:20,backdropFilter:'blur(8px)',...style}}>
      {children}
    </div>
  );
}
window.GlassCard = GlassCard;

// ─── Nursery photo placeholder ────────────────────────────────────────────────
const SCENES = {
  outdoor:{bg:'linear-gradient(145deg,#B8D4DF 0%,#E5F3F8 55%,#9ACBDA 100%)',icon:'sun',label:'Outdoor play'},
  art:{bg:'linear-gradient(145deg,#F7DBBC 0%,#FEF6EE 55%,#F2CBA1 100%)',icon:'palette',label:'Art time'},
  blocks:{bg:'linear-gradient(145deg,#C2CFE3 0%,#EFF7F9 55%,#DCEDF2 100%)',icon:'sparkles',label:'Building'},
  circle:{bg:'linear-gradient(145deg,#DCEDF2 0%,#F2F5FA 55%,#B8D4DF 100%)',icon:'book-open',label:'Circle time'},
  lunch:{bg:'linear-gradient(145deg,#FBEAD7 0%,#FEF6EE 55%,#F7DBBC 100%)',icon:'heart',label:'Lunch'},
  garden:{bg:'linear-gradient(145deg,#C2D5C3 0%,#EFF7F9 55%,#B8D4DF 100%)',icon:'sprout',label:'Garden'},
};

function NurseryPhoto({ type='outdoor', height=200, label, style={} }) {
  const s = SCENES[type] || SCENES.outdoor;
  return (
    <div style={{height,background:s.bg,position:'relative',display:'flex',
      alignItems:'center',justifyContent:'center',overflow:'hidden',...style}}>
      <div style={{position:'absolute',top:-24,right:-24,width:90,height:90,borderRadius:'50%',background:'rgba(255,255,255,.18)'}}/>
      <div style={{position:'absolute',bottom:-12,left:18,width:56,height:56,borderRadius:'50%',background:'rgba(255,255,255,.14)'}}/>
      <HIcon name={s.icon} size={44} color="rgba(30,60,114,.16)" strokeWidth={1.4}/>
      <div style={{position:'absolute',left:12,bottom:10,background:'rgba(21,41,79,.48)',
        color:'#fff',fontFamily:HT.font,fontWeight:600,fontSize:11,padding:'3px 10px',
        borderRadius:999}}>{label||s.label}</div>
    </div>
  );
}
window.NurseryPhoto = NurseryPhoto;

// ─── Safeguard note ───────────────────────────────────────────────────────────
function SafeguardNote({ dark=false, center=false }) {
  const c = dark?'rgba(255,255,255,.7)':HT.text3;
  return (
    <div style={{display:'flex',alignItems:'center',gap:6,justifyContent:center?'center':'flex-start'}}>
      <HIcon name="shield-check" size={14} color={c}/>
      <span style={{fontFamily:HT.font,fontWeight:500,fontSize:12,color:c}}>
        Visible to school director for safeguarding
      </span>
    </div>
  );
}
window.SafeguardNote = SafeguardNote;

// ─── Attribution line ─────────────────────────────────────────────────────────
function Attribution({ initial, teacher, time, activity, color }) {
  const c = color || HT.text2;
  return (
    <div style={{display:'flex',alignItems:'center',gap:9}}>
      <Avatar initial={initial} size={30} bg={HT.primary} fg="#fff"/>
      <div style={{fontFamily:HT.font,fontSize:13,color:c,lineHeight:1.3}}>
        <span style={{fontWeight:600,color:color||HT.text}}>{teacher}</span>
        {time && <span style={{color:c}}> · {time}</span>}
        {activity && <span style={{color:c}}> · {activity}</span>}
      </div>
    </div>
  );
}
window.Attribution = Attribution;

// ─── Story circle ─────────────────────────────────────────────────────────────
function StoryCircle({ label, state='new', type='outdoor', onClick }) {
  const ring = state==='new' ? `2.5px solid ${HT.secondary}` : `1.5px solid ${HT.border}`;
  const S = SCENES[type] || SCENES.outdoor;
  return (
    <div onClick={onClick} style={{display:'flex',flexDirection:'column',alignItems:'center',
      gap:6,cursor:onClick?'pointer':'default',userSelect:'none'}}>
      <div style={{width:64,height:64,borderRadius:'50%',border:ring,padding:3,
        boxSizing:'border-box',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <div style={{width:54,height:54,borderRadius:'50%',background:S.bg,
          display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
          <HIcon name={S.icon} size={22} color="rgba(30,60,114,.4)" strokeWidth={1.5}/>
        </div>
      </div>
      <span style={{fontFamily:HT.font,fontWeight:state==='new'?600:500,fontSize:12,
        color:state==='new'?HT.text:HT.text3,maxWidth:68,overflow:'hidden',
        textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{label}</span>
    </div>
  );
}
window.StoryCircle = StoryCircle;

// ─── Skeleton shimmer ─────────────────────────────────────────────────────────
function Skel({ w='100%', h=14, r=8, style={} }) {
  return <div style={{width:w,height:h,borderRadius:r,
    background:'linear-gradient(90deg,#EEF2F7 25%,#E3E9F1 50%,#EEF2F7 75%)',
    backgroundSize:'200% 100%',animation:'shimmer 1.4s ease-in-out infinite',...style}}/>;
}
window.Skel = Skel;
