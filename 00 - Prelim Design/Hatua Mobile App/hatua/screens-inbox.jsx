// screens-inbox.jsx — Inbox tab: Home, Message Thread, Incident Report, Empty

function InboxHome({ nav }) {
  const items = [
    {type:'message',avatar:'S',name:'Ms. Sarah',time:'10:42 AM',preview:'He went down very easily today! Sleeping soundly right now.',unread:true,dot:HT.secondary},
    {type:'pickup',avatar:null,icon:'car',iconBg:HT.warningBg,iconColor:HT.warning,name:'Pickup Notice',time:'9:50 AM',preview:'Request to authorise Fatuma Mwangi to collect Leo today at 4:00 PM.',unread:true,dot:HT.warning},
    {type:'announcement',avatar:null,icon:'megaphone',iconBg:HT.p50,iconColor:HT.primary,name:'Little Explorers Nursery',time:'8:30 AM',preview:'Reminder: Tomorrow is Wear Yellow Day for our sunshine theme week.',unread:true,dot:HT.secondary},
    {type:'billing',avatar:null,icon:'info',iconBg:HT.s50,iconColor:HT.secondary,name:'Hatua Subscription',time:'Yesterday',preview:'Your free trial ends in 25 days. Set up mobile money to continue.'},
    {type:'message',avatar:'N',name:'Mrs. Ndono',time:'Mon',preview:'Leo did such a wonderful job in the garden this morning.'},
    {type:'system',avatar:null,icon:'check-circle',iconBg:HT.successBg,iconColor:HT.success,name:'System',time:'Mon',preview:'Your family settings were updated successfully.'},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <TabHeader title="Inbox" onBell={()=>{}} badge={false}/>
      <div style={{flex:1,overflowY:'auto'}}>
        {/* Unread section */}
        <div style={{padding:'14px 20px 4px'}}>
          <div style={{fontFamily:HT.font,fontWeight:600,fontSize:11,color:HT.text3,
            letterSpacing:'.06em',textTransform:'uppercase',marginBottom:10}}>NEW</div>
        </div>
        {items.map((item,i)=>(
          <button key={i} onClick={()=>{
            if(item.type==='message') nav.goInbox('thread');
            else if(item.type==='pickup') nav.goSchool('pickup-request');
            else if(item.type==='announcement') nav.goInbox('notification');
            else if(item.type==='billing') nav.goProfile('billing');
          }} style={{width:'100%',background:item.unread?HT.surface:'transparent',border:'none',cursor:'pointer',
            padding:'14px 20px',display:'flex',gap:12,alignItems:'flex-start',textAlign:'left',
            borderBottom:`1px solid ${HT.border}`}}>
            {/* Avatar or icon */}
            {item.avatar ? (
              <div style={{position:'relative',flexShrink:0}}>
                <Avatar initial={item.avatar} size={46} bg={HT.p100} fg={HT.primary}/>
                {item.unread&&<div style={{position:'absolute',top:0,right:0,width:10,height:10,
                  borderRadius:'50%',background:item.dot,border:'2px solid #fff'}}/>}
              </div>
            ) : (
              <div style={{position:'relative',flexShrink:0}}>
                <div style={{width:46,height:46,borderRadius:14,background:item.iconBg,
                  display:'flex',alignItems:'center',justifyContent:'center'}}>
                  <HIcon name={item.icon} size={20} color={item.iconColor}/>
                </div>
                {item.unread&&<div style={{position:'absolute',top:-2,right:-2,width:10,height:10,
                  borderRadius:'50%',background:item.dot,border:'2px solid #fff'}}/>}
              </div>
            )}
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:3}}>
                <span style={{fontFamily:HT.font,fontWeight:item.unread?700:600,fontSize:15,color:HT.text}}>{item.name}</span>
                <span style={{fontFamily:HT.font,fontSize:12,color:HT.text3,flexShrink:0,marginLeft:8}}>{item.time}</span>
              </div>
              <div style={{fontFamily:HT.font,fontSize:13.5,color:item.unread?HT.text2:HT.text3,
                lineHeight:1.4,overflow:'hidden',textOverflow:'ellipsis',
                display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical'}}>{item.preview}</div>
            </div>
          </button>
        ))}
        <div style={{padding:'12px 20px 24px',textAlign:'center'}}>
          <SafeguardNote center/>
        </div>
      </div>
      <BottomNav active="inbox" onChange={nav.setTab} unreadInbox={0}/>
      <HomeIndicator/>
    </div>
  );
}

function MessageThread({ nav }) {
  const [msg, setMsg] = React.useState('');
  const messages = [
    {from:'teacher',text:'Hello! Just a quick reminder that tomorrow is "Wear Yellow Day" for our sunshine theme week. We hope Leo has something bright to wear!',time:'10:42 AM'},
    {from:'parent',text:'Thanks for the reminder! We\'ll make sure to find something yellow. How is Leo doing with his nap today?',time:'11:15 AM',read:true},
    {from:'teacher',text:'He went down very easily today! Sleeping soundly right now. We\'ll update the growth notes this afternoon.',time:'11:22 AM'},
  ];
  const quickReplies = ['Ask about today\'s nap','Request schedule','Running late','All good, thanks!'];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      {/* Header */}
      <div style={{background:HT.surface,padding:'54px 16px 12px',flexShrink:0,
        borderBottom:`1px solid ${HT.border}`}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <button onClick={()=>nav.goInbox('home')} style={{width:38,height:38,borderRadius:'50%',
            background:HT.p50,border:'none',cursor:'pointer',display:'flex',
            alignItems:'center',justifyContent:'center',flexShrink:0}}>
            <HIcon name="chevron-left" size={18} color={HT.primary}/>
          </button>
          <div style={{position:'relative',flexShrink:0}}>
            <Avatar initial="S" size={40} bg={HT.primary} fg="#fff"/>
            <div style={{position:'absolute',bottom:1,right:1,width:10,height:10,
              borderRadius:'50%',background:HT.success,border:'2px solid #fff'}}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text}}>Ms. Sarah</div>
            <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.success,fontWeight:600}}>Sunflowers Class Teacher · Online</div>
          </div>
          <button style={{width:38,height:38,borderRadius:'50%',background:HT.p50,border:'none',
            cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <HIcon name="info" size={18} color={HT.primary}/>
          </button>
        </div>
      </div>
      {/* Safeguarding persistent banner */}
      <div style={{background:HT.s50,borderBottom:`1px solid ${HT.s100}`,padding:'9px 16px',
        display:'flex',gap:8,alignItems:'center',flexShrink:0}}>
        <HIcon name="shield-check" size={15} color={HT.secondary} style={{flexShrink:0}}/>
        <span style={{fontFamily:HT.font,fontSize:12.5,color:HT.s700,fontWeight:500}}>
          Messages visible to school director for safeguarding
        </span>
      </div>
      {/* Messages */}
      <div style={{flex:1,overflowY:'auto',padding:'16px 16px 8px',display:'flex',flexDirection:'column',gap:12}}>
        <div style={{textAlign:'center',marginBottom:4}}>
          <span style={{fontFamily:HT.font,fontSize:12,color:HT.text3,fontWeight:500,
            background:HT.border,padding:'4px 12px',borderRadius:99}}>Today, 10:42 AM</span>
        </div>
        {messages.map((m,i)=>(
          <div key={i} style={{display:'flex',flexDirection:'column',
            alignItems:m.from==='parent'?'flex-end':'flex-start'}}>
            {/* Teacher bubble: white with border */}
            {/* Parent bubble: Arctic Gradient */}
            <div style={{maxWidth:'80%',padding:'12px 14px',borderRadius:18,
              borderBottomLeftRadius:m.from==='teacher'?4:18,
              borderBottomRightRadius:m.from==='parent'?4:18,
              background:m.from==='parent'?HT.grad:'#fff',
              border:m.from==='teacher'?`1px solid ${HT.border}`:'none',
              boxShadow:m.from==='teacher'?HT.shadowCard:'none'}}>
              <p style={{fontFamily:HT.font,fontSize:15,lineHeight:1.55,margin:0,
                color:m.from==='parent'?'#fff':HT.text}}>{m.text}</p>
            </div>
            <div style={{display:'flex',gap:5,marginTop:4,alignItems:'center'}}>
              <span style={{fontFamily:HT.font,fontSize:11,color:HT.text3}}>{m.time}</span>
              {m.from==='parent'&&m.read&&<HIcon name="check-check" size={13} color={HT.secondary}/>}
            </div>
          </div>
        ))}
      </div>
      {/* Quick replies */}
      <div style={{padding:'0 16px 8px',display:'flex',gap:8,overflowX:'auto',flexShrink:0}}>
        {quickReplies.map(r=>(
          <button key={r} onClick={()=>setMsg(r)} style={{fontFamily:HT.font,fontWeight:500,fontSize:13,
            color:HT.primary,background:HT.surface,border:`1.5px solid ${HT.border}`,
            borderRadius:999,padding:'7px 14px',cursor:'pointer',whiteSpace:'nowrap',
            boxShadow:HT.shadowXs}}>{r}</button>
        ))}
      </div>
      {/* Composer */}
      <div style={{padding:'8px 12px 12px',background:HT.surface,borderTop:`1px solid ${HT.border}`,
        display:'flex',gap:10,alignItems:'center',flexShrink:0}}>
        <button style={{width:38,height:38,borderRadius:'50%',background:HT.p50,border:'none',
          cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
          <HIcon name="paperclip" size={18} color={HT.primary}/>
        </button>
        <div style={{flex:1,background:HT.canvas,borderRadius:22,border:`1.5px solid ${HT.border}`,
          padding:'10px 14px'}}>
          <input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Message Ms. Sarah…"
            style={{width:'100%',background:'transparent',border:'none',outline:'none',
            fontFamily:HT.font,fontSize:15,color:HT.text}}/>
        </div>
        <button style={{width:40,height:40,borderRadius:'50%',background:HT.secondary,border:'none',
          cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
          <HIcon name="send" size={17} color="#fff"/>
        </button>
      </div>
      <HomeIndicator/>
    </div>
  );
}

function NotificationDetail({ nav }) {
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Announcement" onBack={()=>nav.goInbox('home')}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        <Card style={{padding:'18px 18px 20px',marginBottom:14}}>
          <div style={{display:'flex',gap:10,alignItems:'center',marginBottom:14}}>
            <div style={{width:42,height:42,borderRadius:12,background:HT.p50,
              display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
              <HIcon name="megaphone" size={20} color={HT.primary}/>
            </div>
            <div>
              <Chip variant="primary" small>School Announcement</Chip>
              <div style={{fontFamily:HT.font,fontSize:12,color:HT.text3,marginTop:3}}>Today · 8:30 AM</div>
            </div>
          </div>
          <h2 style={{fontFamily:HT.font,fontWeight:700,fontSize:20,color:HT.text,marginBottom:12,lineHeight:1.2}}>
            Wear Yellow Day — Tomorrow
          </h2>
          <p style={{fontFamily:HT.font,fontSize:15,color:HT.text2,lineHeight:1.65,margin:'0 0 14px'}}>
            Dear Sunflowers families,<br/><br/>
            Tomorrow is our special "Wear Yellow Day" as part of our sunshine and warmth theme week. We'd love all the children to come in something bright and sunny.<br/><br/>
            Don't worry if yellow isn't in the wardrobe — any warm colour is very welcome. We'll be doing sunshine-themed art and songs throughout the day.
          </p>
          <div style={{height:1,background:HT.border,marginBottom:14}}/>
          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <Avatar initial="L" size={28} bg={HT.primary} fg="#fff"/>
            <span style={{fontFamily:HT.font,fontSize:13,color:HT.text2}}>Little Explorers Nursery · Ms. Sarah, Class Teacher</span>
          </div>
        </Card>
        <SafeguardNote/>
      </div>
      <BottomNav active="inbox" onChange={nav.setTab} unreadInbox={0}/>
      <HomeIndicator/>
    </div>
  );
}

function IncidentReport({ nav }) {
  const [ack, setAck] = React.useState(false);
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Incident Report" onBack={()=>nav.goInbox('home')}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        {/* Elevated alert card */}
        <div style={{background:HT.dangerBg,border:`1.5px solid ${HT.danger}`,borderRadius:20,
          padding:'16px 18px',marginBottom:16,display:'flex',gap:12,alignItems:'flex-start'}}>
          <HIcon name="alert-triangle" size={22} color={HT.danger} style={{flexShrink:0,marginTop:2}}/>
          <div>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.danger}}>Minor incident — acknowledgement required</div>
            <div style={{fontFamily:HT.font,fontSize:13,color:HT.text2,marginTop:4}}>Today · 11:15 AM · Ms. Sarah</div>
          </div>
        </div>
        <Card style={{padding:'18px',marginBottom:14}}>
          <h2 style={{fontFamily:HT.font,fontWeight:700,fontSize:18,color:HT.text,marginBottom:8}}>Minor fall during outdoor play</h2>
          <p style={{fontFamily:HT.font,fontSize:15,color:HT.text2,lineHeight:1.65,margin:'0 0 14px'}}>
            Leo had a small trip during outdoor play at approximately 11:00 AM. He scraped his left knee on the paving. First aid was applied — the area was cleaned and a small plaster was put in place.<br/><br/>
            Leo settled quickly and rejoined his friends within a few minutes. He is comfortable and in good spirits. No further medical attention is required, but please check the area this evening.
          </p>
          <div style={{height:1,background:HT.border,marginBottom:14}}/>
          <div style={{display:'flex',gap:12}}>
            <div>
              <div style={{fontFamily:HT.font,fontSize:12,color:HT.text3,fontWeight:500,marginBottom:2}}>Reported by</div>
              <div style={{fontFamily:HT.font,fontSize:14,color:HT.text,fontWeight:600}}>Ms. Sarah</div>
            </div>
            <div style={{width:1,background:HT.border}}/>
            <div>
              <div style={{fontFamily:HT.font,fontSize:12,color:HT.text3,fontWeight:500,marginBottom:2}}>Severity</div>
              <Chip variant="warning" small>Minor</Chip>
            </div>
          </div>
        </Card>
        {/* Acknowledgement */}
        {!ack ? (
          <div>
            <p style={{fontFamily:HT.font,fontSize:13.5,color:HT.text2,lineHeight:1.55,marginBottom:14}}>
              Please acknowledge this report to confirm you have been informed. This is recorded for safeguarding purposes.
            </p>
            <Btn variant="primary" full onClick={()=>setAck(true)}>
              <HIcon name="check" size={18} color="#fff"/> I acknowledge this report
            </Btn>
          </div>
        ) : (
          <div style={{background:HT.successBg,border:`1px solid ${HT.success}`,borderRadius:16,
            padding:'14px 18px',display:'flex',gap:10,alignItems:'center'}}>
            <HIcon name="check-circle" size={20} color={HT.success}/>
            <span style={{fontFamily:HT.font,fontWeight:600,fontSize:14,color:HT.success}}>
              Acknowledged at {new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}
            </span>
          </div>
        )}
      </div>
      <BottomNav active="inbox" onChange={nav.setTab} unreadInbox={0}/>
      <HomeIndicator/>
    </div>
  );
}

function InboxEmpty({ nav }) {
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <TabHeader title="Inbox" onBell={()=>{}}/>
      <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',
        justifyContent:'center',padding:'32px 32px',textAlign:'center',
        background:HT.gradSoft}}>
        <div style={{width:80,height:80,borderRadius:'50%',background:HT.t100,
          display:'flex',alignItems:'center',justifyContent:'center',marginBottom:20}}>
          <HIcon name="check-circle" size={36} color={HT.primary}/>
        </div>
        <div style={{fontFamily:HT.font,fontWeight:700,fontSize:22,color:HT.text,marginBottom:12}}>All caught up</div>
        <p style={{fontFamily:HT.font,fontSize:15,color:HT.text2,lineHeight:1.6,maxWidth:280}}>
          No new messages or updates. When Ms. Sarah or the school sends something, it'll appear here.
        </p>
      </div>
      <BottomNav active="inbox" onChange={nav.setTab} unreadInbox={0}/>
      <HomeIndicator/>
    </div>
  );
}

function InboxScreen({ state, nav }) {
  if (state.inboxScreen==='thread') return <MessageThread nav={nav}/>;
  if (state.inboxScreen==='notification') return <NotificationDetail nav={nav}/>;
  if (state.inboxScreen==='incident') return <IncidentReport nav={nav}/>;
  if (state.inboxScreen==='empty') return <InboxEmpty nav={nav}/>;
  return <InboxHome nav={nav}/>;
}
window.InboxScreen = InboxScreen;
