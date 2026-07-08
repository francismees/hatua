// app.jsx — Main Hatua Parent App: navigation state + device frame rendering

const FEED_STATE_LABELS = ['Loaded','Empty','Loading','Offline'];

function ScreenNav({ state, update }) {
  const [open, setOpen] = React.useState(false);
  const screens = [
    {section:'Onboarding', items:[
      {label:'Welcome',s:{phase:'onboarding',step:0}},
      {label:'Login',s:{phase:'onboarding',step:1}},
      {label:'OTP',s:{phase:'onboarding',step:2}},
      {label:'Confirm child',s:{phase:'onboarding',step:3}},
      {label:'Notifications',s:{phase:'onboarding',step:4}},
      {label:'Trial start',s:{phase:'onboarding',step:5}},
      {label:'Mobile money',s:{phase:'onboarding',step:6}},
      {label:'Complete',s:{phase:'onboarding',step:7}},
    ]},
    {section:'Feed', items:[
      {label:'Feed — Loaded',s:{phase:'main',tab:'feed',feedScreen:'home',feedState:'loaded'}},
      {label:'Feed — Empty',s:{phase:'main',tab:'feed',feedScreen:'home',feedState:'empty'}},
      {label:'Feed — Loading',s:{phase:'main',tab:'feed',feedScreen:'home',feedState:'loading'}},
      {label:'Feed — Offline',s:{phase:'main',tab:'feed',feedScreen:'home',feedState:'offline'}},
      {label:'Story view',s:{phase:'main',tab:'feed',feedScreen:'story'}},
    ]},
    {section:'Growth', items:[
      {label:'Growth overview',s:{phase:'main',tab:'growth',growthScreen:'overview'}},
      {label:'Milestone detail',s:{phase:'main',tab:'growth',growthScreen:'milestone'}},
      {label:'Dev area detail',s:{phase:'main',tab:'growth',growthScreen:'devarea'}},
      {label:'All milestones',s:{phase:'main',tab:'growth',growthScreen:'milestones'}},
    ]},
    {section:'Inbox (NEW)', items:[
      {label:'Inbox home',s:{phase:'main',tab:'inbox',inboxScreen:'home'}},
      {label:'Message thread',s:{phase:'main',tab:'inbox',inboxScreen:'thread'}},
      {label:'Notification detail',s:{phase:'main',tab:'inbox',inboxScreen:'notification'}},
      {label:'Incident report',s:{phase:'main',tab:'inbox',inboxScreen:'incident'}},
      {label:'Inbox empty',s:{phase:'main',tab:'inbox',inboxScreen:'empty'}},
    ]},
    {section:'School', items:[
      {label:'School hub',s:{phase:'main',tab:'school',schoolScreen:'hub'}},
      {label:'Announcements',s:{phase:'main',tab:'school',schoolScreen:'announcements'}},
      {label:'Schedule',s:{phase:'main',tab:'school',schoolScreen:'schedule'}},
      {label:'Pickup auth.',s:{phase:'main',tab:'school',schoolScreen:'pickup'}},
      {label:'Pickup request (live)',s:{phase:'main',tab:'school',schoolScreen:'pickup-request',inboxScreen:'home'}},
      {label:'Family & Privacy',s:{phase:'main',tab:'school',schoolScreen:'family'}},
      {label:'Guardian invite',s:{phase:'main',tab:'school',schoolScreen:'guardian-invite'}},
      {label:'Audit log',s:{phase:'main',tab:'school',schoolScreen:'audit'}},
    ]},
    {section:'Profile & Billing', items:[
      {label:'Profile sheet',s:{phase:'main',tab:'feed',feedScreen:'home',feedState:'loaded',profileOpen:true,profileScreen:'main'}},
      {label:'Billing',s:{phase:'main',tab:'feed',profileOpen:true,profileScreen:'billing'}},
      {label:'Settings',s:{phase:'main',tab:'feed',profileOpen:true,profileScreen:'settings'}},
    ]},
  ];
  const jump = (s) => { update(prev=>({...prev,...s})); setOpen(false); };
  return (
    <React.Fragment>
      {/* Toggle button */}
      <button onClick={()=>setOpen(!open)} style={{
        position:'fixed',bottom:24,right:24,zIndex:9999,
        background:open?HT.primary:HT.secondary,color:'#fff',
        fontFamily:HT.font,fontWeight:700,fontSize:13,
        padding:'10px 16px',borderRadius:999,border:'none',cursor:'pointer',
        boxShadow:'0 4px 16px rgba(0,0,0,.3)',display:'flex',gap:8,alignItems:'center'}}>
        <HIcon name={open?'x':'layout-grid'||'settings'} size={16} color="#fff"/>
        {open?'Close':'All screens'}
      </button>
      {open&&(
        <div style={{position:'fixed',inset:0,zIndex:9998,display:'flex',
          alignItems:'flex-end',justifyContent:'flex-end',
          background:'rgba(10,20,48,.55)',padding:'24px'}}>
          <div onClick={e=>e.stopPropagation()} style={{
            background:'#fff',borderRadius:20,padding:'20px',width:280,
            maxHeight:'80vh',overflowY:'auto',boxShadow:'0 20px 60px rgba(0,0,0,.4)'}}>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text,marginBottom:16}}>
              Screen navigator
            </div>
            {screens.map(sec=>(
              <div key={sec.section} style={{marginBottom:16}}>
                <div style={{fontFamily:HT.font,fontWeight:600,fontSize:10,color:HT.text3,
                  letterSpacing:'.06em',textTransform:'uppercase',marginBottom:6}}>{sec.section}</div>
                <div style={{display:'flex',flexDirection:'column',gap:4}}>
                  {sec.items.map(item=>(
                    <button key={item.label} onClick={()=>jump(item.s)}
                      style={{fontFamily:HT.font,fontSize:13,fontWeight:500,color:HT.primary,
                        background:HT.p50,border:'none',borderRadius:8,
                        padding:'8px 12px',cursor:'pointer',textAlign:'left'}}>
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </React.Fragment>
  );
}

function App() {
  const [state, setState] = React.useState({
    phase:'onboarding',
    step:0,
    tab:'feed',
    feedScreen:'home',
    feedState:'loaded',
    growthScreen:'overview',
    inboxScreen:'home',
    schoolScreen:'hub',
    profileOpen:false,
    profileScreen:'main',
  });

  const update = React.useCallback((fn) => setState(fn), []);

  const nav = React.useMemo(() => ({
    nextStep: () => setState(s => s.step>=7
      ? {...s,phase:'main',profileOpen:false}
      : {...s,step:s.step+1}),
    prevStep: () => setState(s => ({...s,step:Math.max(0,s.step-1)})),
    skipToApp: () => setState(s => ({...s,phase:'main',profileOpen:false})),
    setTab: (tab) => setState(s => ({...s,tab,profileOpen:false,
      feedScreen:'home',growthScreen:'overview',inboxScreen:'home',schoolScreen:'hub'})),
    goFeed: (screen, extra={}) => setState(s => ({...s,feedScreen:screen,...extra})),
    goGrowth: (screen) => setState(s => ({...s,growthScreen:screen})),
    goInbox: (screen) => setState(s => ({...s,inboxScreen:screen,tab:'inbox'})),
    goSchool: (screen) => setState(s => ({...s,schoolScreen:screen,tab:'school'})),
    openProfile: () => setState(s => ({...s,profileOpen:true,profileScreen:'main'})),
    closeProfile: () => setState(s => ({...s,profileOpen:false})),
    goProfile: (screen) => setState(s => ({...s,profileOpen:true,profileScreen:screen})),
  }), []);

  const renderContent = () => {
    if (state.phase==='onboarding') {
      return <OnboardingScreen step={state.step} nav={nav}/>;
    }
    // Profile full screens (non-sheet)
    if (state.profileOpen && (state.profileScreen==='billing'||state.profileScreen==='settings')) {
      return (
        <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
          <StatusBar/>
          <div style={{flex:1,overflow:'hidden',display:'flex',flexDirection:'column'}}>
            <ProfileScreen state={state} nav={nav}/>
          </div>
          <HomeIndicator/>
        </div>
      );
    }
    // Main tabbed app
    const tabContent = () => {
      if (state.tab==='feed') return <FeedScreen state={state} nav={nav}/>;
      if (state.tab==='growth') return <GrowthScreen state={state} nav={nav}/>;
      if (state.tab==='inbox') return <InboxScreen state={state} nav={nav}/>;
      if (state.tab==='school') return <SchoolScreen state={state} nav={nav}/>;
      return null;
    };
    return (
      <div style={{height:'100%',position:'relative'}}>
        {tabContent()}
        {/* Profile sheet overlay */}
        {state.profileOpen&&state.profileScreen==='main'&&(
          <ProfileSheet state={state} nav={nav}/>
        )}
      </div>
    );
  };

  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:20}}>
      {/* Header outside phone */}
      <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
        <img src="hatua/logos/hatua-lockup-reverse.svg" style={{height:26,opacity:.9}}/>
        <span style={{fontFamily:HT.font,fontSize:12,color:'rgba(255,255,255,.4)',fontWeight:500}}>
          Parent App · Interactive Prototype
        </span>
      </div>
      {/* Feed state switcher (when on feed home) */}
      {state.phase==='main'&&state.tab==='feed'&&state.feedScreen==='home'&&(
        <div style={{display:'flex',gap:6,flexWrap:'wrap',justifyContent:'center'}}>
          {['loaded','empty','loading','offline'].map((s,i)=>(
            <button key={s} onClick={()=>setState(prev=>({...prev,feedState:s}))}
              style={{fontFamily:HT.font,fontWeight:600,fontSize:12,
                padding:'5px 12px',borderRadius:99,border:'none',cursor:'pointer',
                background:state.feedState===s?HT.secondary:'rgba(255,255,255,.12)',
                color:state.feedState===s?'#fff':'rgba(255,255,255,.6)'}}>
              {FEED_STATE_LABELS[i]}
            </button>
          ))}
        </div>
      )}
      {/* The phone */}
      <HatuaFrame dark={state.phase==='onboarding'||
        (state.tab==='feed'&&state.feedScreen==='story')}>
        <div style={{height:'100%',display:'flex',flexDirection:'column',
          background: state.phase==='onboarding'?HT.grad:HT.canvas}}>
          {renderContent()}
        </div>
      </HatuaFrame>
      <ScreenNav state={state} update={update}/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
