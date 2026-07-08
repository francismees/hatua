// screens-growth.jsx — Growth tab: Overview, Milestone Detail, Dev Area Detail, All Milestones

function GrowthOverview({ nav }) {
  const devAreas = [
    {icon:'message-circle',title:'Language',sub:'Expressive & Receptive',focus:'Expanding vocabulary',progress:72,note:'Leo is using full sentences to describe his artwork.'},
    {icon:'users',title:'Social Skills',sub:'Collaboration & Empathy',focus:'Peer play',progress:58,note:'Practising block play with friends.'},
    {icon:'edit-2',title:'Fine Motor',sub:'Hand & Finger Control',focus:'Pencil grip',progress:65,note:'Holding crayon with tripod grip.'},
    {icon:'palette',title:'Creativity',sub:'Art & Expression',focus:'Self-expression',progress:80,note:'Choosing colours intentionally.'},
  ];
  const milestones = [
    {icon:'star',label:'Fine Motor Skills',title:'First Letter Tracing',date:'Oct 15',teacher:'Ms. Sarah'},
    {icon:'message-circle',label:'Language',title:'Twenty-word count',date:'Oct 12',teacher:'Ms. Sarah'},
    {icon:'award',label:'Social Skills',title:'Led morning circle song',date:'Oct 10',teacher:'Mrs. Ndono'},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <TabHeader childName="Leo" subtitle="Viewing growth for" onBell={()=>nav.setTab('inbox')}/>
      <div style={{flex:1,overflowY:'auto',paddingBottom:8}}>
        {/* This Week's Highlights */}
        <div style={{padding:'20px 20px 0'}}>
          <h2 style={{fontFamily:HT.font,fontWeight:700,fontSize:19,color:HT.text,marginBottom:12,letterSpacing:'-.01em'}}>
            This Week's Highlights
          </h2>
          {/* Arctic Gradient card — identity moment for growth highlights */}
          <div onClick={()=>nav.goGrowth('milestone')} style={{background:HT.grad,borderRadius:22,padding:'20px',
            cursor:'pointer',boxShadow:HT.shadowMd,marginBottom:20}}>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14}}>
              <div style={{width:40,height:40,borderRadius:'50%',background:'rgba(255,255,255,.18)',
                display:'flex',alignItems:'center',justifyContent:'center'}}>
                <HIcon name="star" size={20} color="#fff"/>
              </div>
              <span style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:'#fff'}}>Growing Confidence</span>
            </div>
            <p style={{fontFamily:HT.font,fontSize:14.5,color:'rgba(255,255,255,.9)',lineHeight:1.6,margin:'0 0 16px'}}>
              Leo has been showing incredible initiative during morning circle time, volunteering to lead the weather song twice this week!
            </p>
            <div style={{height:1,background:'rgba(255,255,255,.2)',marginBottom:14}}/>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <span style={{fontFamily:HT.font,fontSize:13,color:'rgba(255,255,255,.7)'}}>Observed by Ms. Sarah</span>
              <span style={{fontFamily:HT.font,fontSize:13,color:'rgba(255,255,255,.7)'}}>Oct 12–16</span>
            </div>
          </div>
        </div>
        {/* Development Areas */}
        <div style={{padding:'0 20px'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
            <h2 style={{fontFamily:HT.font,fontWeight:700,fontSize:19,color:HT.text,letterSpacing:'-.01em'}}>Development Areas</h2>
            <button onClick={()=>nav.goGrowth('milestones')} style={{fontFamily:HT.font,fontWeight:600,
              fontSize:13,color:HT.secondary,background:'none',border:'none',cursor:'pointer'}}>View all</button>
          </div>
          <div style={{display:'flex',gap:10,overflowX:'auto',paddingBottom:4}}>
            {devAreas.map((a,i)=>(
              <Card key={i} onClick={()=>nav.goGrowth('devarea')} style={{minWidth:168,maxWidth:168,padding:'16px'}}>
                <div style={{width:40,height:40,borderRadius:12,background:HT.s50,
                  display:'flex',alignItems:'center',justifyContent:'center',marginBottom:10}}>
                  <HIcon name={a.icon} size={20} color={HT.secondary}/>
                </div>
                <div style={{fontFamily:HT.font,fontWeight:700,fontSize:14.5,color:HT.text}}>{a.title}</div>
                <div style={{fontFamily:HT.font,fontSize:12,color:HT.text3,marginTop:2,marginBottom:10}}>{a.sub}</div>
                <div style={{fontFamily:HT.font,fontSize:11,color:HT.text3,marginBottom:4,fontWeight:500}}>Current Focus</div>
                <div style={{fontFamily:HT.font,fontWeight:600,fontSize:13,color:HT.secondary,marginBottom:8}}>{a.focus}</div>
                <div style={{height:4,background:HT.s100,borderRadius:99}}>
                  <div style={{height:'100%',width:`${a.progress}%`,background:HT.secondary,borderRadius:99}}/>
                </div>
                <div style={{fontFamily:HT.font,fontSize:12,color:HT.text2,marginTop:8,lineHeight:1.4}}>{a.note}</div>
              </Card>
            ))}
          </div>
        </div>
        {/* Recent Milestones */}
        <div style={{padding:'20px 20px 24px'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
            <h2 style={{fontFamily:HT.font,fontWeight:700,fontSize:19,color:HT.text,letterSpacing:'-.01em'}}>Recent Milestones</h2>
            <button onClick={()=>nav.goGrowth('milestones')} style={{fontFamily:HT.font,fontWeight:600,
              fontSize:13,color:HT.secondary,background:'none',border:'none',cursor:'pointer'}}>See all</button>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            {milestones.map((m,i)=>(
              <Card key={i} onClick={()=>nav.goGrowth('milestone')} style={{padding:'14px 16px',display:'flex',gap:12,alignItems:'flex-start'}}>
                <div style={{width:42,height:42,borderRadius:12,background:HT.t100,flexShrink:0,
                  display:'flex',alignItems:'center',justifyContent:'center'}}>
                  <HIcon name={m.icon} size={20} color={HT.primary}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:4}}>
                    <Chip small>{m.label}</Chip>
                  </div>
                  <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text}}>{m.title}</div>
                  <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3,marginTop:3}}>{m.teacher} · {m.date}</div>
                </div>
                <HIcon name="chevron-right" size={18} color={HT.p300}/>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="growth" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function MilestoneDetail({ nav }) {
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Milestone Detail" onBack={()=>nav.goGrowth('overview')}
        right={<HIcon name="more-vertical" size={20} color={HT.text2}/>}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        <Card style={{padding:'18px 18px 20px',marginBottom:16}}>
          <div style={{display:'flex',alignItems:'flex-start',gap:12,marginBottom:16}}>
            {/* Primary/Secondary icon — NOT purple */}
            <div style={{width:52,height:52,borderRadius:14,background:HT.p50,flexShrink:0,
              display:'flex',alignItems:'center',justifyContent:'center'}}>
              <HIcon name="edit-2" size={24} color={HT.primary}/>
            </div>
            <div style={{flex:1}}>
              {/* Tertiary chip with navy text — the correct pattern */}
              <Chip style={{marginBottom:6}}>Fine Motor Skills</Chip>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:20,color:HT.text,lineHeight:1.2}}>First Letter Tracing</div>
            </div>
          </div>
          <div style={{display:'flex',gap:16,alignItems:'center'}}>
            <div style={{display:'flex',alignItems:'center',gap:7}}>
              <HIcon name="calendar" size={15} color={HT.text3}/>
              <span style={{fontFamily:HT.font,fontSize:13,color:HT.text2}}>October 15, 2026</span>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:7}}>
              <Avatar initial="S" size={20} bg={HT.secondary} fg="#fff"/>
              <span style={{fontFamily:HT.font,fontSize:13,color:HT.text2}}>Ms. Sarah</span>
            </div>
          </div>
        </Card>
        {/* Teacher's Note */}
        <div style={{marginBottom:16}}>
          <h3 style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:HT.text,marginBottom:10}}>Teacher's Note</h3>
          <Card style={{padding:'16px 18px'}}>
            <p style={{fontFamily:HT.font,fontSize:15,color:HT.text2,lineHeight:1.65,margin:0}}>
              Leo showed wonderful concentration today during our writing station activities. He successfully held his pencil with a proper tripod grip and traced the 'L' for his name completely independently. He was so proud to show his friends!
            </p>
          </Card>
        </div>
        {/* Photo */}
        <Card style={{overflow:'hidden',marginBottom:16}}>
          <NurseryPhoto type="art" height={200}/>
          <div style={{position:'absolute',bottom:10,right:10,background:'rgba(21,41,79,.6)',
            borderRadius:8,padding:'4px 10px',display:'flex',gap:6,alignItems:'center'}}>
            <HIcon name="image" size={13} color="#fff"/>
            <span style={{fontFamily:HT.font,fontSize:11,color:'#fff',fontWeight:600}}>1 Photo</span>
          </div>
        </Card>
        {/* Linked area */}
        <div>
          <h3 style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:HT.text,marginBottom:10}}>Development Area</h3>
          <Card onClick={()=>nav.goGrowth('devarea')} style={{padding:'14px 16px',display:'flex',
            alignItems:'center',gap:12}}>
            <div style={{width:40,height:40,borderRadius:12,background:HT.s50,
              display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
              <HIcon name="edit-2" size={20} color={HT.secondary}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text}}>Fine Motor Skills</div>
              <div style={{fontFamily:HT.font,fontSize:13,color:HT.text3}}>Hand & Finger Control · 3 milestones this term</div>
            </div>
            <HIcon name="chevron-right" size={18} color={HT.p300}/>
          </Card>
        </div>
      </div>
      <BottomNav active="growth" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function DevAreaDetail({ nav }) {
  const obs = [
    {date:'Oct 15',note:'Traced first letter independently.',teacher:'Ms. Sarah'},
    {date:'Oct 10',note:'Used scissors to cut along a straight line.',teacher:'Ms. Sarah'},
    {date:'Oct 5',note:'Threaded 8 beads onto a lace without help.',teacher:'Mrs. Ndono'},
    {date:'Sep 28',note:'Built a 10-block tower with careful placement.',teacher:'Ms. Sarah'},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Fine Motor Skills" onBack={()=>nav.goGrowth('overview')}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        <Card style={{padding:'18px',marginBottom:16}}>
          <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:14}}>
            <div style={{width:44,height:44,borderRadius:12,background:HT.s50,
              display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
              <HIcon name="edit-2" size={22} color={HT.secondary}/>
            </div>
            <div>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:HT.text}}>Fine Motor Skills</div>
              <div style={{fontFamily:HT.font,fontSize:13,color:HT.text3}}>Hand & Finger Control</div>
            </div>
          </div>
          <div style={{marginBottom:8}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
              <span style={{fontFamily:HT.font,fontSize:13,color:HT.text2,fontWeight:600}}>Term progress</span>
              <span style={{fontFamily:HT.font,fontSize:13,color:HT.secondary,fontWeight:700}}>65%</span>
            </div>
            <div style={{height:8,background:HT.s50,borderRadius:99}}>
              <div style={{height:'100%',width:'65%',background:HT.secondary,borderRadius:99}}/>
            </div>
          </div>
          <div style={{fontFamily:HT.font,fontSize:13,color:HT.text2,lineHeight:1.5}}>
            Current focus: <span style={{fontWeight:600,color:HT.secondary}}>Pencil grip and letter formation</span>
          </div>
        </Card>
        <h3 style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:HT.text,marginBottom:12}}>Observations this term</h3>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {obs.map((o,i)=>(
            <Card key={i} style={{padding:'14px 16px',display:'flex',gap:12}}>
              <div style={{width:4,background:HT.secondary,borderRadius:99,alignSelf:'stretch',flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontSize:13,color:HT.text3,marginBottom:4}}>{o.date} · {o.teacher}</div>
                <div style={{fontFamily:HT.font,fontSize:14.5,color:HT.text,lineHeight:1.5}}>{o.note}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav active="growth" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function AllMilestones({ nav }) {
  const all = [
    {date:'Oct 15',cat:'Fine Motor Skills',title:'First Letter Tracing',teacher:'Ms. Sarah'},
    {date:'Oct 12',cat:'Language',title:'Counted to twenty independently',teacher:'Ms. Sarah'},
    {date:'Oct 10',cat:'Social Skills',title:'Led morning circle song',teacher:'Mrs. Ndono'},
    {date:'Oct 3',cat:'Creativity',title:'Mixed primary colours to make orange',teacher:'Ms. Sarah'},
    {date:'Sep 28',cat:'Language',title:'Used a full sentence unprompted',teacher:'Mrs. Ndono'},
    {date:'Sep 20',cat:'Fine Motor',title:'Tied a simple bow',teacher:'Ms. Sarah'},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="All Milestones" onBack={()=>nav.goGrowth('overview')}/>
      <div style={{flex:1,overflowY:'auto',padding:'12px 20px 24px'}}>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {all.map((m,i)=>(
            <Card key={i} onClick={()=>nav.goGrowth('milestone')} style={{padding:'14px 16px',display:'flex',gap:12,alignItems:'flex-start'}}>
              <div style={{width:42,height:42,borderRadius:12,background:HT.t100,flexShrink:0,
                display:'flex',alignItems:'center',justifyContent:'center'}}>
                <HIcon name="award" size={20} color={HT.primary}/>
              </div>
              <div style={{flex:1}}>
                <Chip small style={{marginBottom:5}}>{m.cat}</Chip>
                <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text,marginTop:4}}>{m.title}</div>
                <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3,marginTop:3}}>{m.teacher} · {m.date}</div>
              </div>
              <HIcon name="chevron-right" size={18} color={HT.p300}/>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav active="growth" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function GrowthScreen({ state, nav }) {
  if (state.growthScreen==='milestone') return <MilestoneDetail nav={nav}/>;
  if (state.growthScreen==='devarea') return <DevAreaDetail nav={nav}/>;
  if (state.growthScreen==='milestones') return <AllMilestones nav={nav}/>;
  return <GrowthOverview nav={nav}/>;
}
window.GrowthScreen = GrowthScreen;
