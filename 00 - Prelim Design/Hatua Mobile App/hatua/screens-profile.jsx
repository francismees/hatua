// screens-profile.jsx — Profile sheet, Billing, Settings, Subscription screens

function ProfileSheet({ state, nav }) {
  const items = [
    {icon:'wallet',label:'Billing & Subscription',screen:'billing'},
    {icon:'settings',label:'Settings',screen:'settings'},
    {icon:'users',label:'Switch child',screen:null,action:()=>nav.closeProfile()},
    {icon:'help-circle',label:'Help & support',screen:null},
    {icon:'log-out',label:'Sign out',screen:null,danger:true},
  ];
  return (
    <div style={{position:'absolute',inset:0,zIndex:100,display:'flex',
      flexDirection:'column',justifyContent:'flex-end'}}>
      {/* Backdrop */}
      <div onClick={nav.closeProfile} style={{position:'absolute',inset:0,
        background:'rgba(14,30,60,.55)'}}/>
      {/* Sheet */}
      <div style={{position:'relative',background:HT.surface,borderRadius:'28px 28px 0 0',
        boxShadow:'0 -10px 40px rgba(21,41,79,.18)',animation:'slideUp .28s ease forwards'}}>
        {/* Handle */}
        <div style={{display:'flex',justifyContent:'center',padding:'12px 0 4px'}}>
          <div style={{width:36,height:4,borderRadius:99,background:HT.border}}/>
        </div>
        {/* Profile */}
        <div style={{padding:'16px 20px 20px',display:'flex',alignItems:'center',gap:14,
          borderBottom:`1px solid ${HT.border}`}}>
          <div style={{position:'relative'}}>
            <Avatar initial="S" size={58} bg={HT.secondary} fg="#fff"/>
            <div style={{position:'absolute',bottom:2,right:2,width:14,height:14,borderRadius:'50%',
              background:HT.successBg,border:'2px solid #fff',
              display:'flex',alignItems:'center',justifyContent:'center'}}>
              <div style={{width:6,height:6,borderRadius:'50%',background:HT.success}}/>
            </div>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:18,color:HT.text}}>Sarah Mwangi</div>
            <div style={{fontFamily:HT.font,fontSize:13,color:HT.text3,marginTop:2}}>sarah.mwangi@gmail.com</div>
            <div style={{display:'flex',alignItems:'center',gap:6,marginTop:6}}>
              <div style={{background:HT.t100,borderRadius:99,padding:'3px 10px',
                display:'flex',alignItems:'center',gap:5}}>
                <HIcon name="clock" size={12} color={HT.primary}/>
                <span style={{fontFamily:HT.font,fontSize:11,fontWeight:600,color:HT.primary}}>Trial — 25 days left</span>
              </div>
            </div>
          </div>
        </div>
        {/* Nav items */}
        <div style={{padding:'8px 0 0'}}>
          {items.map((item,i)=>(
            <button key={i} onClick={()=>{
              if(item.action){item.action();return;}
              if(item.screen){nav.goProfile(item.screen);}
            }} style={{width:'100%',display:'flex',gap:14,alignItems:'center',padding:'14px 20px',
              background:'none',border:'none',cursor:'pointer',
              borderBottom:i<items.length-1?`1px solid ${HT.border}`:'none',textAlign:'left'}}>
              <div style={{width:38,height:38,borderRadius:12,flexShrink:0,
                background:item.danger?HT.dangerBg:HT.p50,
                display:'flex',alignItems:'center',justifyContent:'center'}}>
                <HIcon name={item.icon} size={18} color={item.danger?HT.danger:HT.primary}/>
              </div>
              <span style={{fontFamily:HT.font,fontWeight:600,fontSize:15,
                color:item.danger?HT.danger:HT.text,flex:1}}>{item.label}</span>
              {!item.danger&&<HIcon name="chevron-right" size={16} color={HT.p300}/>}
            </button>
          ))}
        </div>
        <HomeIndicator/>
      </div>
    </div>
  );
}
window.ProfileSheet = ProfileSheet;

function BillingScreen({ nav }) {
  const history = [
    {date:'Nov 1, 2026',amount:'TZS 25,000',status:'Upcoming'},
    {date:'Oct 1, 2026',amount:'TZS 0',status:'Trial'},
    {date:'Sep 1, 2026',amount:'TZS 0',status:'Trial'},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Billing & Subscription" onBack={()=>nav.closeProfile()}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        {/* Status card */}
        <div style={{background:HT.grad,borderRadius:20,padding:'20px',marginBottom:16}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14}}>
            <div>
              <div style={{fontFamily:HT.font,fontWeight:600,fontSize:12,color:'rgba(255,255,255,.7)',
                letterSpacing:'.04em',textTransform:'uppercase',marginBottom:4}}>HATUA SUBSCRIPTION</div>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:22,color:'#fff'}}>Free Trial</div>
            </div>
            <div style={{background:'rgba(255,255,255,.18)',borderRadius:99,padding:'5px 12px'}}>
              <span style={{fontFamily:HT.font,fontWeight:600,fontSize:12,color:'#fff'}}>Active</span>
            </div>
          </div>
          <div style={{height:1,background:'rgba(255,255,255,.2)',marginBottom:14}}/>
          <div style={{display:'flex',justifyContent:'space-between'}}>
            <div>
              <div style={{fontFamily:HT.font,fontSize:12,color:'rgba(255,255,255,.65)'}}>Trial ends</div>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:'#fff'}}>1 November 2026</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontFamily:HT.font,fontSize:12,color:'rgba(255,255,255,.65)'}}>Then</div>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:'#fff'}}>TZS 25,000 / mo</div>
            </div>
          </div>
        </div>
        {/* Disclaimer */}
        <div style={{background:HT.s50,border:`1px solid ${HT.s100}`,borderRadius:14,
          padding:'12px 16px',marginBottom:16,display:'flex',gap:10}}>
          <HIcon name="info" size={16} color={HT.secondary} style={{flexShrink:0,marginTop:1}}/>
          <span style={{fontFamily:HT.font,fontSize:13,color:HT.s700,lineHeight:1.45}}>
            This is your Hatua subscription, not school fees. School fees are paid directly to Little Explorers Nursery.
          </span>
        </div>
        {/* Payment method */}
        <h3 style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text,marginBottom:10}}>Payment method</h3>
        <Card style={{padding:'14px 16px',marginBottom:16,display:'flex',gap:12,alignItems:'center'}}>
          <div style={{width:44,height:44,borderRadius:12,background:'#E31837',flexShrink:0,
            display:'flex',alignItems:'center',justifyContent:'center'}}>
            <HIcon name="wallet" size={20} color="#fff"/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text}}>M-Pesa</div>
            <div style={{fontFamily:HT.font,fontSize:13,color:HT.text3}}>+255 712 345 678</div>
          </div>
          <Chip variant="success" small>Default</Chip>
        </Card>
        {/* Payment history */}
        <h3 style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text,marginBottom:10}}>Payment history</h3>
        <Card style={{marginBottom:16}}>
          {history.map((h,i)=>(
            <div key={i} style={{padding:'14px 16px',display:'flex',justifyContent:'space-between',
              alignItems:'center',borderBottom:i<history.length-1?`1px solid ${HT.border}`:'none'}}>
              <div>
                <div style={{fontFamily:HT.font,fontWeight:600,fontSize:14,color:HT.text}}>{h.date}</div>
                <Chip variant={h.status==='Upcoming'?'secondary':h.status==='Trial'?'tertiary':'success'} small style={{marginTop:4}}>{h.status}</Chip>
              </div>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text}}>{h.amount}</div>
            </div>
          ))}
        </Card>
        {/* Contact support */}
        <Btn variant="outline" full style={{marginBottom:12}}>
          <HIcon name="help-circle" size={18} color={HT.text2}/> Contact billing support
        </Btn>
        <div style={{display:'flex',gap:10}}>
          <Btn variant="ghost" full style={{fontSize:14}}>Pause subscription</Btn>
          <button style={{fontFamily:HT.font,fontWeight:600,fontSize:14,color:HT.danger,
            background:'none',border:'none',cursor:'pointer',flex:1}}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
window.BillingScreen = BillingScreen;

function SettingsScreen({ nav }) {
  const [notifs, setNotifs] = React.useState(true);
  const [wa, setWa] = React.useState(true);
  const [dataSharing, setDataSharing] = React.useState(false);
  const sections = [
    {title:'Notifications', items:[
      {label:'Push notifications',sub:'Story and message alerts',val:notifs,set:setNotifs},
      {label:'WhatsApp alerts',sub:'Instant updates via WhatsApp',val:wa,set:setWa},
    ]},
    {title:'Privacy', items:[
      {label:'Analytics',sub:'Help improve Hatua (anonymous)',val:dataSharing,set:setDataSharing},
    ]},
  ];
  const links = [
    {icon:'globe',label:'Language',value:'English',sub:'Swahili coming soon'},
    {icon:'download',label:'Export my data',sub:'Download a copy of all your data'},
    {icon:'help-circle',label:'Help & support',sub:'FAQs, contact, feedback'},
    {icon:'file-text',label:'Privacy policy',sub:'How we protect your family\'s data'},
    {icon:'log-out',label:'Sign out',sub:null,danger:true},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Settings" onBack={()=>nav.closeProfile()}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        {sections.map(sec=>(
          <div key={sec.title} style={{marginBottom:20}}>
            <div style={{fontFamily:HT.font,fontWeight:600,fontSize:11,color:HT.text3,
              letterSpacing:'.06em',textTransform:'uppercase',marginBottom:10}}>{sec.title.toUpperCase()}</div>
            <Card>
              {sec.items.map((it,i)=>(
                <div key={it.label} style={{padding:'14px 16px',display:'flex',gap:12,alignItems:'center',
                  borderBottom:i<sec.items.length-1?`1px solid ${HT.border}`:'none'}}>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:HT.font,fontWeight:600,fontSize:15,color:HT.text}}>{it.label}</div>
                    <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3,marginTop:2}}>{it.sub}</div>
                  </div>
                  <Toggle on={it.val} onChange={it.set}/>
                </div>
              ))}
            </Card>
          </div>
        ))}
        <div style={{fontFamily:HT.font,fontWeight:600,fontSize:11,color:HT.text3,
          letterSpacing:'.06em',textTransform:'uppercase',marginBottom:10}}>GENERAL</div>
        <Card style={{marginBottom:24}}>
          {links.map((l,i)=>(
            <div key={l.label} style={{padding:'14px 16px',display:'flex',gap:12,alignItems:'center',
              borderBottom:i<links.length-1?`1px solid ${HT.border}`:'none',cursor:'pointer'}}>
              <div style={{width:36,height:36,borderRadius:10,
                background:l.danger?HT.dangerBg:HT.p50,flexShrink:0,
                display:'flex',alignItems:'center',justifyContent:'center'}}>
                <HIcon name={l.icon} size={18} color={l.danger?HT.danger:HT.primary}/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontWeight:600,fontSize:15,
                  color:l.danger?HT.danger:HT.text}}>{l.label}</div>
                {l.sub&&<div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3,marginTop:2}}>{l.sub}</div>}
              </div>
              {l.value&&<span style={{fontFamily:HT.font,fontSize:14,color:HT.text3}}>{l.value}</span>}
              {!l.danger&&<HIcon name="chevron-right" size={16} color={HT.p300}/>}
            </div>
          ))}
        </Card>
        <div style={{textAlign:'center'}}>
          <span style={{fontFamily:HT.font,fontSize:12,color:HT.text3}}>Hatua v1.0.0 · Dar es Salaam, Tanzania</span>
        </div>
      </div>
    </div>
  );
}
window.SettingsScreen = SettingsScreen;

function ProfileScreen({ state, nav }) {
  if (state.profileScreen==='billing') return <BillingScreen nav={nav}/>;
  if (state.profileScreen==='settings') return <SettingsScreen nav={nav}/>;
  return null;
}
window.ProfileScreen = ProfileScreen;
