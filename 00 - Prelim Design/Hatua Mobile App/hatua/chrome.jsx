// chrome.jsx — Phone frame, status bar, bottom nav, and header components

// ─── iOS Status Bar ───────────────────────────────────────────────────────────
function StatusBar({ dark=false }) {
  const c = dark ? '#fff' : HT.text;
  return (
    <div style={{height:54,display:'flex',alignItems:'flex-end',justifyContent:'space-between',
      padding:'0 24px 10px',flexShrink:0,position:'relative',zIndex:10}}>
      <span style={{fontFamily:'-apple-system,system-ui',fontWeight:590,fontSize:15,color:c}}>9:41</span>
      <div style={{display:'flex',alignItems:'center',gap:6}}>
        <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="4" width="3" height="7" rx="1" fill={c}/><rect x="4.5" y="2.5" width="3" height="8.5" rx="1" fill={c}/><rect x="9" y="1" width="3" height="10" rx="1" fill={c}/><rect x="13.5" y="0" width="3" height="11" rx="1" fill={c} opacity=".3"/></svg>
        <svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 2.8c2 0 3.8.8 5.1 2.1l1-1C12 2.2 9.9 1.2 7.5 1.2S3 2.2 1.4 3.9l1 1C3.7 3.6 5.5 2.8 7.5 2.8z" fill={c}/><path d="M7.5 5.8c1.1 0 2.1.4 2.8 1.1l1-1a5.2 5.2 0 00-3.8-1.6A5.2 5.2 0 004.7 5.9l1 1C6.4 6.2 7.4 5.8 7.5 5.8z" fill={c}/><circle cx="7.5" cy="9.5" r="1.5" fill={c}/></svg>
        <svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" stroke={c} strokeOpacity=".35"/><rect x="2" y="2" width="18" height="8" rx="2" fill={c}/><path d="M23 4v4a2 2 0 000-4z" fill={c} opacity=".4"/></svg>
      </div>
    </div>
  );
}
window.StatusBar = StatusBar;

// ─── Dynamic Island ───────────────────────────────────────────────────────────
function DynamicIsland() {
  return (
    <div style={{position:'absolute',top:12,left:'50%',transform:'translateX(-50%)',
      width:120,height:34,borderRadius:20,background:'#000',zIndex:50}}/>
  );
}
window.DynamicIsland = DynamicIsland;

// ─── Home indicator ───────────────────────────────────────────────────────────
function HomeIndicator({ dark=false }) {
  return (
    <div style={{height:30,display:'flex',justifyContent:'center',alignItems:'center',flexShrink:0}}>
      <div style={{width:130,height:5,borderRadius:99,background:dark?'rgba(255,255,255,.5)':'rgba(0,0,0,.2)'}}/>
    </div>
  );
}
window.HomeIndicator = HomeIndicator;

// ─── Phone Frame ─────────────────────────────────────────────────────────────
function HatuaFrame({ children, dark=false }) {
  return (
    <div style={{width:390,height:844,borderRadius:50,overflow:'hidden',
      position:'relative',background:dark?'#111':'#F8FAFC',flexShrink:0,
      boxShadow:'0 0 0 1px rgba(0,0,0,0.15),0 40px 80px rgba(0,0,0,0.35),0 20px 40px rgba(0,0,0,0.2)'}}>
      <DynamicIsland/>
      {children}
    </div>
  );
}
window.HatuaFrame = HatuaFrame;

// ─── 4-Tab Bottom Navigation ──────────────────────────────────────────────────
const TABS = [
  { key:'feed',   label:'Feed',   icon:'home' },
  { key:'growth', label:'Growth', icon:'sprout' },
  { key:'inbox',  label:'Inbox',  icon:'inbox' },
  { key:'school', label:'School', icon:'school' },
];

function BottomNav({ active='feed', onChange, unreadInbox=2 }) {
  return (
    <div style={{flexShrink:0,background:'rgba(255,255,255,.97)',
      borderTop:`1px solid ${HT.border}`,display:'flex',padding:'8px 8px 0'}}>
      {TABS.map(t => {
        const on = t.key===active;
        return (
          <button key={t.key} onClick={()=>onChange&&onChange(t.key)} style={{flex:1,border:'none',
            background:'none',cursor:'pointer',display:'flex',flexDirection:'column',
            alignItems:'center',gap:4,padding:'6px 0 10px',position:'relative'}}>
            <div style={{padding:'4px 16px',borderRadius:999,
              background:on?HT.s50:'transparent',position:'relative'}}>
              <HIcon name={t.icon} size={24} color={on?HT.secondary:HT.p300}
                strokeWidth={on?2.5:2}/>
              {t.key==='inbox'&&unreadInbox>0&&!on&&(
                <div style={{position:'absolute',top:-2,right:10,width:8,height:8,
                  borderRadius:'50%',background:HT.danger,border:'1.5px solid #fff'}}/>
              )}
            </div>
            <span style={{fontFamily:HT.font,fontWeight:600,fontSize:11,
              color:on?HT.secondary:HT.p300}}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
window.BottomNav = BottomNav;

// ─── Feed Home Header (logo + child switcher + bell) ─────────────────────────
function FeedHeader({ childName='Leo', onBell, onChild, onAvatar, badge=true }) {
  return (
    <div style={{padding:'54px 20px 12px',display:'flex',alignItems:'center',
      justifyContent:'space-between',flexShrink:0}}>
      <img src="hatua/logos/hatua-lockup-primary.svg" style={{height:28}}/>
      <div style={{display:'flex',alignItems:'center',gap:10}}>
        <button onClick={onChild} style={{display:'flex',alignItems:'center',gap:8,
          background:HT.p50,border:'none',borderRadius:999,padding:'7px 12px 7px 8px',cursor:'pointer'}}>
          <Avatar initial={childName[0]} size={28} bg={HT.primary} fg="#fff"/>
          <span style={{fontFamily:HT.font,fontWeight:600,fontSize:14,color:HT.primary}}>{childName}</span>
          <HIcon name="chevron-down" size={14} color={HT.primary}/>
        </button>
        <button onClick={onBell} style={{position:'relative',width:40,height:40,borderRadius:'50%',
          background:HT.p50,border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <HIcon name="bell" size={20} color={HT.primary}/>
          {badge&&<div style={{position:'absolute',top:8,right:9,width:8,height:8,
            borderRadius:'50%',background:HT.danger,border:'1.5px solid #F2F5FA'}}/>}
        </button>
      </div>
    </div>
  );
}
window.FeedHeader = FeedHeader;

// ─── Simple title header (back button + title + optional right) ───────────────
function NavHeader({ title, onBack, right, dark=false, transparent=false }) {
  const tc = dark ? '#fff' : HT.text;
  const bg = transparent ? 'transparent' : (dark ? 'transparent' : HT.surface);
  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',
      padding:'54px 16px 12px',background:bg,flexShrink:0,gap:8}}>
      <button onClick={onBack} style={{width:40,height:40,borderRadius:'50%',border:'none',
        background:dark?'rgba(255,255,255,.15)':'rgba(30,60,114,.08)',cursor:'pointer',
        display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
        <HIcon name="chevron-left" size={20} color={dark?'#fff':HT.primary}/>
      </button>
      <span style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:tc,flex:1,
        textAlign:'center',letterSpacing:'-.01em'}}>{title}</span>
      <div style={{width:40,height:40,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
        {right}
      </div>
    </div>
  );
}
window.NavHeader = NavHeader;

// ─── Growth/Inbox/School tab header ──────────────────────────────────────────
function TabHeader({ title, childName, onBell, onAvatar, badge=false, subtitle }) {
  return (
    <div style={{padding:'54px 20px 12px',display:'flex',alignItems:'center',
      justifyContent:'space-between',flexShrink:0,background:HT.surface,
      borderBottom:`1px solid ${HT.border}`}}>
      <div style={{flex:1}}>
        {childName&&<span style={{fontFamily:HT.font,fontSize:12,color:HT.text3,fontWeight:500}}>
          {subtitle||'Viewing growth for'}</span>}
        <div style={{display:'flex',alignItems:'center',gap:8,marginTop:childName?2:0}}>
          {childName&&<Avatar initial={childName[0]} size={24} bg={HT.primary} fg="#fff"/>}
          <span style={{fontFamily:HT.font,fontWeight:700,fontSize:19,color:HT.text,
            letterSpacing:'-.015em'}}>{childName||title}</span>
          {childName&&<HIcon name="chevron-down" size={16} color={HT.primary}/>}
        </div>
      </div>
      <button onClick={onBell} style={{width:40,height:40,borderRadius:'50%',background:HT.p50,
        border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',position:'relative'}}>
        <HIcon name="bell" size={20} color={HT.primary}/>
        {badge&&<div style={{position:'absolute',top:8,right:9,width:8,height:8,
          borderRadius:'50%',background:HT.danger,border:'1.5px solid #fff'}}/>}
      </button>
    </div>
  );
}
window.TabHeader = TabHeader;
