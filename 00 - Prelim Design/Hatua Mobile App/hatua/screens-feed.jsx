// screens-feed.jsx — Feed tab screens: Home (loaded/empty/loading/offline) + Story View

function FeedHomeLoaded({ nav }) {
  const stories = [
    {label:'Today',state:'new',type:'art'},
    {label:'Yesterday',state:'seen',type:'outdoor'},
    {label:'Mon',state:'seen',type:'blocks'},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <FeedHeader childName="Leo" onAvatar={nav.openProfile}
        onBell={()=>nav.setTab('inbox')} badge/>
      <div style={{flex:1,overflowY:'auto'}}>
        {/* Story circles */}
        <div style={{display:'flex',gap:8,padding:'4px 20px 18px',overflowX:'auto'}}>
          {stories.map(s=>(
            <StoryCircle key={s.label} label={s.label} state={s.state} type={s.type}
              onClick={s.state==='new'?()=>nav.goFeed('story'):undefined}/>
          ))}
        </div>
        {/* Today's Story section */}
        <div style={{padding:'0 20px'}}>
          <h2 style={{fontFamily:HT.font,fontWeight:700,fontSize:20,color:HT.text,marginBottom:14,letterSpacing:'-.01em'}}>
            Today's Story
          </h2>
          {/* Hero story card */}
          <Card onClick={()=>nav.goFeed('story')} style={{marginBottom:8}}>
            <div style={{position:'relative'}}>
              <NurseryPhoto type="art" height={210}/>
              <div style={{position:'absolute',top:12,left:12}}>
                <Chip>Creative Play</Chip>
              </div>
              <div style={{position:'absolute',bottom:0,left:0,right:0,
                background:'linear-gradient(to top,rgba(21,41,79,.7) 0%,transparent 100%)',
                padding:'28px 14px 14px'}}>
                <div style={{fontFamily:HT.font,fontWeight:700,fontSize:20,color:'#fff',lineHeight:1.2}}>
                  Leo built a tall tower today!
                </div>
              </div>
            </div>
            <div style={{padding:'14px 16px 16px',display:'flex',flexDirection:'column',gap:12}}>
              <Attribution initial="S" teacher="Ms. Sarah" time="2 hours ago" activity="Building blocks"/>
              {/* View Story CTA — Arctic Gradient is permitted on this button per brief */}
              <button onClick={e=>{e.stopPropagation();nav.goFeed('story');}} style={{
                width:'100%',height:50,borderRadius:999,border:'none',cursor:'pointer',
                background:HT.grad,color:'#fff',fontFamily:HT.font,fontWeight:600,fontSize:16,
                display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
                View Story <HIcon name="arrow-right" size={17} color="#fff"/>
              </button>
              <SafeguardNote/>
            </div>
          </Card>
        </div>
        {/* Earlier this week */}
        <div style={{padding:'18px 20px 0'}}>
          <h2 style={{fontFamily:HT.font,fontWeight:700,fontSize:20,color:HT.text,marginBottom:14,letterSpacing:'-.01em'}}>
            Earlier this week
          </h2>
          <div style={{display:'flex',flexDirection:'column',gap:12,paddingBottom:24}}>
            {[
              {type:'outdoor',title:'Morning in the garden',teacher:'Mrs. Ndono',time:'10:42 AM',act:'Outdoor play',initial:'N',text:'Leo watered the bean seedlings and counted six new leaves all by himself.'},
              {type:'circle',title:'Circle time storytelling',teacher:'Ms. Sarah',time:'9:15 AM',act:'Circle time',initial:'S',text:'During the story about the clever hare, Leo pointed out every animal by name.'},
            ].map((c,i)=>(
              <Card key={i}>
                <div style={{position:'relative'}}>
                  <NurseryPhoto type={c.type} height={170}/>
                  <div style={{position:'absolute',top:12,left:12}}>
                    <Chip>{i===0?'Outdoor Play':'Language'}</Chip>
                  </div>
                </div>
                <div style={{padding:'12px 16px 16px'}}>
                  <div style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text,marginBottom:8}}>{c.title}</div>
                  <Attribution initial={c.initial} teacher={c.teacher} time={c.time} activity={c.act}/>
                  <div style={{fontFamily:HT.font,fontSize:14,color:HT.text2,marginTop:10,lineHeight:1.5}}>{c.text}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
        <div style={{padding:'0 20px 28px',textAlign:'center'}}>
          <SafeguardNote center/>
        </div>
      </div>
      <BottomNav active="feed" onChange={nav.setTab} unreadInbox={2}/>
      <HomeIndicator/>
    </div>
  );
}

function FeedHomeEmpty({ nav }) {
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <div style={{background:HT.surface,padding:'54px 20px 16px',
        display:'flex',alignItems:'center',justifyContent:'space-between',flexShrink:0,
        borderBottom:`1px solid ${HT.border}`}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <Avatar initial="S" size={36} bg={HT.secondary} fg="#fff"/>
          <div>
            <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3,fontWeight:500}}>Good morning,</div>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:HT.text}}>Sarah</div>
          </div>
        </div>
        <button style={{width:40,height:40,borderRadius:'50%',background:HT.p50,border:'none',
          cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <HIcon name="bell" size={20} color={HT.primary}/>
        </button>
      </div>
      <div style={{flex:1,overflowY:'auto',display:'flex',flexDirection:'column'}}>
        {/* Soft gradient empty state wash */}
        <div style={{flex:1,background:HT.gradSoft,display:'flex',flexDirection:'column',
          alignItems:'center',justifyContent:'center',padding:'32px 28px',textAlign:'center'}}>
          <div style={{width:80,height:80,borderRadius:'50%',background:'rgba(59,147,176,.1)',
            display:'flex',alignItems:'center',justifyContent:'center',marginBottom:20}}>
            <HIcon name="sun" size={38} color={HT.secondary} strokeWidth={1.75}/>
          </div>
          <div style={{fontFamily:HT.font,fontWeight:700,fontSize:22,color:HT.text,lineHeight:1.2,marginBottom:12}}>
            No story yet today
          </div>
          <div style={{fontFamily:HT.font,fontSize:15,color:HT.text2,lineHeight:1.6,maxWidth:288,marginBottom:24}}>
            Teachers usually post the first updates after morning snack time around 10:30 AM. We'll notify you when Leo's day begins!
          </div>
          <button onClick={()=>nav.goSchool('schedule')} style={{display:'flex',alignItems:'center',
            gap:8,height:48,padding:'0 20px',borderRadius:999,background:HT.surface,
            border:`1.5px solid ${HT.border}`,cursor:'pointer',fontFamily:HT.font,
            fontWeight:600,fontSize:14,color:HT.primary,boxShadow:HT.shadowCard}}>
            <HIcon name="calendar" size={18} color={HT.primary}/>
            View today's schedule
          </button>
        </div>
        <div style={{padding:'20px 20px 8px',background:HT.canvas}}>
          <div style={{fontFamily:HT.font,fontWeight:600,fontSize:11,color:HT.text3,
            letterSpacing:'.06em',textTransform:'uppercase',marginBottom:12}}>QUICK ACTIONS</div>
          <div style={{display:'flex',gap:10,overflowX:'auto',paddingBottom:4}}>
            {[
              {icon:'message-circle',label:'Message',sub:'Ms. Sarah',tab:'inbox',sc:'thread'},
              {icon:'calendar',label:'Schedule',sub:'Today\'s plan',tab:'school',sc:'schedule'},
              {icon:'users',label:'Family',sub:'All guardians',tab:'school',sc:'family'},
            ].map(a=>(
              <button key={a.label} onClick={()=>{nav.setTab(a.tab);if(a.sc&&a.tab==='school')nav.goSchool(a.sc);if(a.sc&&a.tab==='inbox')nav.goInbox(a.sc);}}
                style={{background:HT.surface,border:`1.5px solid ${HT.border}`,borderRadius:16,
                padding:'14px 14px',cursor:'pointer',textAlign:'left',minWidth:110,
                boxShadow:HT.shadowCard,display:'flex',flexDirection:'column',gap:8}}>
                <HIcon name={a.icon} size={24} color={HT.secondary}/>
                <div>
                  <div style={{fontFamily:HT.font,fontWeight:700,fontSize:14,color:HT.text}}>{a.label}</div>
                  <div style={{fontFamily:HT.font,fontSize:12,color:HT.text3,marginTop:2}}>{a.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div style={{padding:'8px 20px 0',textAlign:'center'}}>
          <SafeguardNote center/>
        </div>
      </div>
      <BottomNav active="feed" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function FeedHomeLoading({ nav }) {
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <FeedHeader childName="Leo" badge={false}/>
      <div style={{padding:'0 20px',marginBottom:16}}>
        <div style={{display:'flex',gap:14}}>
          {[0,1,2].map(i=><div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:7}}>
            <Skel w={64} h={64} r={999}/>
            <Skel w={48} h={10}/>
          </div>)}
        </div>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px',display:'flex',flexDirection:'column',gap:16}}>
        {[0,1].map(i=>(
          <div key={i} style={{background:HT.surface,borderRadius:20,overflow:'hidden',boxShadow:HT.shadowCard}}>
            <Skel w="100%" h={200} r={0}/>
            <div style={{padding:16,display:'flex',flexDirection:'column',gap:10}}>
              <div style={{display:'flex',gap:9,alignItems:'center'}}>
                <Skel w={30} h={30} r={99}/>
                <Skel w={160} h={12}/>
              </div>
              <Skel w="92%" h={12}/>
              <Skel w="75%" h={12}/>
              <Skel w="100%" h={44} r={99}/>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="feed" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function FeedHomeOffline({ nav }) {
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <FeedHeader childName="Leo"/>
      <div style={{padding:'0 20px 12px'}}>
        {/* Offline banner */}
        <div style={{background:HT.p50,border:`1px solid ${HT.p100}`,borderRadius:14,
          padding:'12px 14px',display:'flex',gap:11,alignItems:'flex-start'}}>
          <HIcon name="cloud-off" size={20} color={HT.primary} style={{flexShrink:0,marginTop:1}}/>
          <div>
            <div style={{fontFamily:HT.font,fontWeight:600,fontSize:14,color:HT.primary}}>You're offline</div>
            <div style={{fontFamily:HT.font,fontSize:13,color:HT.text2,lineHeight:1.4,marginTop:2}}>
              Showing Leo's day from your last visit. New moments will load when you reconnect.
            </div>
          </div>
        </div>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px',display:'flex',flexDirection:'column',gap:14,paddingBottom:24}}>
        <div style={{fontFamily:HT.font,fontWeight:600,fontSize:12,color:HT.text3,letterSpacing:'.04em',textTransform:'uppercase'}}>CACHED — Yesterday</div>
        <Card>
          <NurseryPhoto type="outdoor" height={180}/>
          <div style={{padding:'14px 16px 16px'}}>
            <Chip style={{marginBottom:10}}>Outdoor Play</Chip>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text,marginBottom:10,marginTop:8}}>
              Leo in the garden
            </div>
            <Attribution initial="N" teacher="Mrs. Ndono" time="10:42 AM" activity="Outdoor play"/>
          </div>
        </Card>
      </div>
      <BottomNav active="feed" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function StoryView({ nav }) {
  const [slide, setSlide] = React.useState(0);
  const total = 4;
  return (
    <div style={{height:'100%',background:'#0D1A33',display:'flex',flexDirection:'column',
      position:'relative',overflow:'hidden'}}>
      {/* Full bleed nursery photo */}
      <NurseryPhoto type="art" height="100%" style={{position:'absolute',inset:0,height:'100%',width:'100%',zIndex:0}}/>
      <div style={{position:'absolute',inset:0,background:'linear-gradient(to bottom,rgba(0,0,0,.35) 0%,rgba(0,0,0,.1) 40%,rgba(0,0,0,.7) 70%,rgba(0,0,0,.88) 100%)',zIndex:1}}/>
      {/* Progress bars */}
      <div style={{position:'relative',zIndex:10,padding:'54px 14px 0'}}>
        <div style={{display:'flex',gap:4}}>
          {Array.from({length:total}).map((_,i)=>(
            <div key={i} style={{flex:1,height:3,borderRadius:99,
              background:i<slide+1?'rgba(255,255,255,.9)':'rgba(255,255,255,.3)'}}/>
          ))}
        </div>
      </div>
      {/* Teacher header */}
      <div style={{position:'relative',zIndex:10,display:'flex',alignItems:'center',
        justifyContent:'space-between',padding:'12px 16px'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <Avatar initial="S" size={38} bg={HT.primary} fg="#fff"/>
          <div>
            <div style={{fontFamily:HT.font,fontWeight:600,fontSize:15,color:'#fff'}}>Ms. Sarah · Butterflies Class</div>
            <div style={{fontFamily:HT.font,fontSize:12.5,color:'rgba(255,255,255,.7)'}}>Today, 10:30 AM</div>
          </div>
        </div>
        <button onClick={()=>nav.goFeed('home')} style={{width:38,height:38,borderRadius:'50%',
          background:'rgba(255,255,255,.18)',border:'none',cursor:'pointer',
          display:'flex',alignItems:'center',justifyContent:'center'}}>
          <HIcon name="x" size={18} color="#fff"/>
        </button>
      </div>
      {/* Tap zones for navigation */}
      <div style={{position:'absolute',inset:0,zIndex:5,display:'flex'}}>
        <div style={{flex:1,cursor:'pointer'}} onClick={()=>setSlide(Math.max(0,slide-1))}/>
        <div style={{flex:1,cursor:'pointer'}} onClick={()=>setSlide(Math.min(total-1,slide+1))}/>
      </div>
      {/* Content */}
      <div style={{position:'relative',zIndex:10,flex:1,display:'flex',flexDirection:'column',
        justifyContent:'flex-end',padding:'0 18px'}}>
        <Chip style={{marginBottom:12}}>Creative Play</Chip>
        <h1 style={{fontFamily:HT.font,fontWeight:700,fontSize:26,color:'#fff',lineHeight:1.2,margin:'0 0 12px'}}>
          Leo built a tall tower today!
        </h1>
        <p style={{fontFamily:HT.font,fontSize:15,color:'rgba(255,255,255,.85)',lineHeight:1.6,marginBottom:16}}>
          He showed great focus and patience while balancing the blocks. A wonderful moment of fine motor skill development — he counted each layer as he went.
        </p>
        {/* Private & Secure badge */}
        <div style={{background:'rgba(21,41,79,.7)',borderRadius:12,padding:'10px 14px',
          display:'flex',gap:10,alignItems:'flex-start',marginBottom:16}}>
          <HIcon name="shield-check" size={16} color={HT.s300} style={{flexShrink:0,marginTop:1}}/>
          <div>
            <div style={{fontFamily:HT.font,fontWeight:600,fontSize:13,color:'#fff'}}>Private & Secure</div>
            <div style={{fontFamily:HT.font,fontSize:12,color:'rgba(255,255,255,.65)'}}>Visible to you and school director for safeguarding.</div>
          </div>
        </div>
      </div>
      {/* Actions */}
      <div style={{position:'relative',zIndex:10,display:'flex',gap:10,
        padding:'0 18px 16px',alignItems:'center'}}>
        <button style={{width:58,height:58,borderRadius:18,background:'rgba(255,255,255,.16)',
          border:'none',cursor:'pointer',display:'flex',flexDirection:'column',
          alignItems:'center',justifyContent:'center',gap:4}}>
          <HIcon name="heart" size={22} color="#fff"/>
          <span style={{fontFamily:HT.font,fontSize:10,color:'rgba(255,255,255,.8)',fontWeight:600}}>Love</span>
        </button>
        <button style={{width:58,height:58,borderRadius:18,background:'rgba(255,255,255,.16)',
          border:'none',cursor:'pointer',display:'flex',flexDirection:'column',
          alignItems:'center',justifyContent:'center',gap:4}}>
          <HIcon name="bookmark" size={22} color="#fff"/>
          <span style={{fontFamily:HT.font,fontSize:10,color:'rgba(255,255,255,.8)',fontWeight:600}}>Save</span>
        </button>
        <button style={{flex:1,height:58,borderRadius:18,background:'rgba(255,255,255,.95)',
          border:'none',cursor:'pointer',display:'flex',alignItems:'center',
          justifyContent:'center',gap:8}}>
          <HIcon name="users" size={20} color={HT.primary}/>
          <span style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.primary}}>Share to Family</span>
        </button>
      </div>
      <HomeIndicator dark/>
    </div>
  );
}

function FeedScreen({ state, nav }) {
  const FEED_STATES = { home:'loaded', empty:'empty', loading:'loading', offline:'offline' };
  if (state.feedScreen === 'story') return <StoryView nav={nav}/>;
  const feedState = state.feedState || 'loaded';
  if (feedState === 'empty') return <FeedHomeEmpty nav={nav}/>;
  if (feedState === 'loading') return <FeedHomeLoading nav={nav}/>;
  if (feedState === 'offline') return <FeedHomeOffline nav={nav}/>;
  return <FeedHomeLoaded nav={nav}/>;
}
window.FeedScreen = FeedScreen;
