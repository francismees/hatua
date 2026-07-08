// screens-school.jsx — School tab + Family & Privacy screens

function SchoolHub({ nav }) {
  // Action cards — NO fees, NO billing, all icons in Primary/Secondary tones
  const actions = [
    {icon:'megaphone',label:'Announcements',sub:'School updates & news',iconBg:HT.p50,iconColor:HT.primary,screen:'announcements'},
    {icon:'calendar',label:'Schedule',sub:'Term dates & events',iconBg:HT.s50,iconColor:HT.secondary,screen:'schedule'},
    {icon:'users',label:'Family & Permissions',sub:'Guardians & sharing',iconBg:HT.p50,iconColor:HT.primary,screen:'family'},
    {icon:'car',label:'Pickup Auth.',sub:'Pre-authorised contacts',iconBg:HT.s50,iconColor:HT.secondary,screen:'pickup'},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      {/* Header — Hatua logo + "School Hub" + bell */}
      <div style={{background:HT.surface,padding:'54px 20px 14px',borderBottom:`1px solid ${HT.border}`,flexShrink:0,
        display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <img src="hatua/logos/hatua-icon-gradient.svg" style={{width:32,height:32,borderRadius:8}}/>
          <span style={{fontFamily:HT.font,fontWeight:700,fontSize:20,color:HT.text,letterSpacing:'-.01em'}}>School Hub</span>
        </div>
        <button style={{position:'relative',width:40,height:40,borderRadius:'50%',background:HT.p50,
          border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <HIcon name="bell" size={20} color={HT.primary}/>
          <div style={{position:'absolute',top:8,right:9,width:8,height:8,
            borderRadius:'50%',background:HT.danger,border:'1.5px solid #fff'}}/>
        </button>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'16px 20px'}}>
        {/* School identity card */}
        <Card style={{padding:'16px',marginBottom:12,display:'flex',gap:14,alignItems:'flex-start'}}>
          <div style={{width:54,height:54,borderRadius:14,border:`1.5px solid ${HT.border}`,
            display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,background:HT.s50}}>
            <HIcon name="school" size={26} color={HT.secondary}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:HT.text,lineHeight:1.2}}>Little Explorers Nursery</div>
            <div style={{fontFamily:HT.font,fontSize:13,color:HT.text2,marginTop:4}}>Class: Sunflowers (Pre-K)</div>
            <div style={{display:'flex',alignItems:'center',gap:6,marginTop:5}}>
              <Avatar initial="S" size={18} bg={HT.secondary} fg="#fff"/>
              <span style={{fontFamily:HT.font,fontSize:13,color:HT.text2,fontWeight:500}}>Teacher: Ms. Sarah</span>
            </div>
          </div>
        </Card>
        {/* Safeguarding notice */}
        <div style={{background:HT.canvas,border:`1px solid ${HT.border}`,borderRadius:12,
          padding:'10px 14px',display:'flex',gap:9,alignItems:'center',marginBottom:16}}>
          <HIcon name="shield-check" size={16} color={HT.text3} style={{flexShrink:0}}/>
          <span style={{fontFamily:HT.font,fontSize:13,color:HT.text3,lineHeight:1.4}}>
            Communication is visible to school director for safeguarding.
          </span>
        </div>
        {/* Recent messages */}
        <Card style={{padding:'16px',marginBottom:16}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
            <span style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text}}>Recent Messages</span>
            <button onClick={()=>nav.goInbox('home')} style={{fontFamily:HT.font,fontWeight:600,
              fontSize:13,color:HT.secondary,background:'none',border:'none',cursor:'pointer'}}>View All</button>
          </div>
          <button onClick={()=>nav.goInbox('thread')} style={{width:'100%',background:'none',border:'none',cursor:'pointer',
            display:'flex',alignItems:'center',gap:12,textAlign:'left',marginBottom:12}}>
            <div style={{position:'relative',flexShrink:0}}>
              <Avatar initial="S" size={40} bg={HT.p100} fg={HT.primary}/>
              <div style={{position:'absolute',top:-1,right:-1,width:10,height:10,
                borderRadius:'50%',background:HT.danger,border:'2px solid #fff'}}/>
            </div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:3}}>
                <span style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text}}>Ms. Sarah</span>
                <span style={{fontFamily:HT.font,fontSize:12,color:HT.text3}}>10:42 AM</span>
              </div>
              <span style={{fontFamily:HT.font,fontSize:13,color:HT.text2,
                overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',display:'block'}}>
                Reminder: Tomorrow is we…
              </span>
            </div>
          </button>
          <button onClick={()=>nav.goInbox('thread')} style={{width:'100%',height:44,borderRadius:12,
            border:`1.5px dashed ${HT.borderStrong}`,background:'transparent',cursor:'pointer',
            display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
            <HIcon name="edit-2" size={16} color={HT.text2}/>
            <span style={{fontFamily:HT.font,fontWeight:600,fontSize:14,color:HT.text2}}>Message Teacher</span>
          </button>
        </Card>
        {/* Action cards grid — NO fees card, all icons Primary/Secondary */}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:8}}>
          {actions.map(a=>(
            <Card key={a.label} onClick={()=>nav.goSchool(a.screen)} style={{padding:'16px',cursor:'pointer'}}>
              <div style={{width:44,height:44,borderRadius:12,background:a.iconBg,
                display:'flex',alignItems:'center',justifyContent:'center',marginBottom:10}}>
                <HIcon name={a.icon} size={22} color={a.iconColor}/>
              </div>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text}}>{a.label}</div>
              <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3,marginTop:3}}>{a.sub}</div>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav active="school" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function AnnouncementsList({ nav }) {
  const items = [
    {title:'Wear Yellow Day — Tomorrow',date:'Today',preview:'Tomorrow is our special "Wear Yellow Day" as part of our sunshine theme week.',unread:true},
    {title:'Parent Meeting — 28 October',date:'Monday',preview:'We warmly invite all Sunflowers parents to join us for our mid-term catch-up.'},
    {title:'Holiday dates confirmed',date:'Oct 10',preview:'Term ends Friday 8 November. Term 2 begins Monday 13 January 2027.'},
    {title:'New fire drill — 20 October',date:'Oct 8',preview:'We will be conducting our routine fire drill on Monday 20 October at 10:00 AM.'},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Announcements" onBack={()=>nav.goSchool('hub')}/>
      <div style={{flex:1,overflowY:'auto',padding:'8px 20px 24px'}}>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {items.map((a,i)=>(
            <Card key={i} onClick={()=>nav.goSchool('announcement-detail')} style={{padding:'16px',display:'flex',gap:12,alignItems:'flex-start'}}>
              <div style={{width:42,height:42,borderRadius:12,background:HT.p50,flexShrink:0,
                display:'flex',alignItems:'center',justifyContent:'center'}}>
                <HIcon name="megaphone" size={20} color={HT.primary}/>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:8,marginBottom:4}}>
                  <span style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text,lineHeight:1.2}}>{a.title}</span>
                  <span style={{fontFamily:HT.font,fontSize:12,color:HT.text3,flexShrink:0}}>{a.date}</span>
                </div>
                <p style={{fontFamily:HT.font,fontSize:13.5,color:HT.text2,lineHeight:1.45,margin:0,
                  overflow:'hidden',textOverflow:'ellipsis',display:'-webkit-box',
                  WebkitLineClamp:2,WebkitBoxOrient:'vertical'}}>{a.preview}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav active="school" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function Schedule({ nav }) {
  const events = [
    {date:'22 Oct',day:'Wed',title:'Wear Yellow Day',type:'fun',icon:'sun'},
    {date:'28 Oct',day:'Tue',title:'Parent Mid-Term Meeting',type:'meeting',icon:'users'},
    {date:'8 Nov',day:'Fri',title:'Last day of Term 1',type:'term',icon:'calendar'},
    {date:'11 Nov',day:'Mon',title:'School closed — Remembrance',type:'holiday',icon:'lock'},
    {date:'13 Jan',day:'Mon',title:'First day of Term 2',type:'term',icon:'sparkles'},
  ];
  const typeColor = {fun:HT.secondary,meeting:HT.primary,term:HT.success,holiday:HT.warning};
  const typeBg = {fun:HT.s50,meeting:HT.p50,term:HT.successBg,holiday:HT.warningBg};
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Schedule" onBack={()=>nav.goSchool('hub')}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        <div style={{background:HT.p50,borderRadius:14,padding:'12px 16px',marginBottom:16,
          display:'flex',gap:10,alignItems:'flex-start'}}>
          <HIcon name="info" size={16} color={HT.primary} style={{flexShrink:0,marginTop:1}}/>
          <span style={{fontFamily:HT.font,fontSize:13,color:HT.primary,lineHeight:1.45}}>
            Term 1: 9 September – 8 November 2026 · Sunflowers Class
          </span>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {events.map((e,i)=>(
            <Card key={i} style={{padding:'14px 16px',display:'flex',gap:12,alignItems:'center'}}>
              <div style={{textAlign:'center',minWidth:44}}>
                <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text}}>{e.date.split(' ')[0]}</div>
                <div style={{fontFamily:HT.font,fontSize:11,color:HT.text3,fontWeight:500}}>{e.date.split(' ')[1]}</div>
              </div>
              <div style={{width:1,height:36,background:HT.border}}/>
              <div style={{width:36,height:36,borderRadius:10,background:typeBg[e.type]||HT.s50,
                display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <HIcon name={e.icon} size={18} color={typeColor[e.type]||HT.secondary}/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontWeight:600,fontSize:15,color:HT.text}}>{e.title}</div>
                <div style={{fontFamily:HT.font,fontSize:12,color:HT.text3,marginTop:2}}>{e.day}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav active="school" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function PickupAuth({ nav }) {
  const contacts = [
    {name:'Sarah Mwangi',role:'Mother',relation:'Primary account',initial:'S',canPickup:true,primary:true},
    {name:'David Mwangi',role:'Father',relation:'Full access',initial:'D',canPickup:true},
    {name:'Fatuma Mwangi',role:'Grandmother',relation:'View only',initial:'F',canPickup:false},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Pickup Authorisations" onBack={()=>nav.goSchool('hub')}
        right={<button onClick={()=>nav.goSchool('add-pickup')} style={{width:36,height:36,borderRadius:'50%',
          background:HT.secondary,border:'none',cursor:'pointer',display:'flex',
          alignItems:'center',justifyContent:'center'}}>
          <HIcon name="plus" size={18} color="#fff"/>
        </button>}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        <div style={{background:HT.s50,border:`1px solid ${HT.s100}`,borderRadius:14,
          padding:'12px 16px',marginBottom:16,display:'flex',gap:10}}>
          <HIcon name="shield-check" size={16} color={HT.secondary} style={{flexShrink:0,marginTop:1}}/>
          <span style={{fontFamily:HT.font,fontSize:13,color:HT.s700,lineHeight:1.45}}>
            Only people on this list may collect Leo. The school gate team will verify photo ID.
          </span>
        </div>
        <h3 style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text,marginBottom:10}}>Authorised contacts</h3>
        <Card style={{marginBottom:16}}>
          {contacts.map((c,i)=>(
            <div key={i} style={{padding:'14px 16px',display:'flex',gap:12,alignItems:'center',
              borderBottom:i<contacts.length-1?`1px solid ${HT.border}`:'none'}}>
              <Avatar initial={c.initial} size={44} bg={c.primary?HT.secondary:HT.p100}
                fg={c.primary?'#fff':HT.primary}/>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text}}>{c.name}</div>
                <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3}}>{c.role} · {c.relation}</div>
              </div>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                <Chip variant={c.canPickup?'secondary':'primary'} small>
                  {c.canPickup?'Can collect':'View only'}
                </Chip>
                {!c.primary&&<HIcon name="more-vertical" size={18} color={HT.text3}/>}
              </div>
            </div>
          ))}
        </Card>
        <Btn variant="outline" full onClick={()=>nav.goSchool('add-pickup')}>
          <HIcon name="plus" size={18} color={HT.text2}/> Add pickup contact
        </Btn>
      </div>
      <BottomNav active="school" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function PickupRequest({ nav }) {
  const [acked, setAcked] = React.useState(false);
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Pickup Request" onBack={()=>nav.goInbox('home')}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        <div style={{background:HT.warningBg,border:`1.5px solid ${HT.warning}`,borderRadius:18,
          padding:'16px',marginBottom:16,display:'flex',gap:12,alignItems:'flex-start'}}>
          <HIcon name="alert-triangle" size={22} color={HT.warning} style={{flexShrink:0,marginTop:1}}/>
          <div>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.warning}}>Live pickup request</div>
            <div style={{fontFamily:HT.font,fontSize:13,color:HT.text2,marginTop:3}}>The school gate requires your confirmation now.</div>
          </div>
        </div>
        <Card style={{padding:'18px',marginBottom:14}}>
          <div style={{fontFamily:HT.font,fontWeight:700,fontSize:18,color:HT.text,marginBottom:14}}>Who is collecting Leo?</div>
          <div style={{display:'flex',gap:12,alignItems:'center',marginBottom:14}}>
            <Avatar initial="F" size={48} bg={HT.t300} fg={HT.primary}/>
            <div>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text}}>Fatuma Mwangi</div>
              <div style={{fontFamily:HT.font,fontSize:13,color:HT.text3}}>Grandmother · Authorised contact</div>
            </div>
          </div>
          <div style={{height:1,background:HT.border,marginBottom:14}}/>
          <div style={{display:'flex',justifyContent:'space-between'}}>
            <div><div style={{fontFamily:HT.font,fontSize:12,color:HT.text3}}>Requested by</div>
              <div style={{fontFamily:HT.font,fontSize:14,color:HT.text,fontWeight:600}}>Ms. Sarah (Gate)</div></div>
            <div><div style={{fontFamily:HT.font,fontSize:12,color:HT.text3}}>Time</div>
              <div style={{fontFamily:HT.font,fontSize:14,color:HT.text,fontWeight:600}}>4:02 PM</div></div>
          </div>
        </Card>
        {!acked ? (
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            <Btn variant="primary" full onClick={()=>setAcked(true)}>
              <HIcon name="check" size={18} color="#fff"/> Confirm this pickup
            </Btn>
            <Btn variant="danger" full>
              <HIcon name="x" size={18} color="#fff"/> Deny — contact school
            </Btn>
          </div>
        ) : (
          <div style={{background:HT.successBg,border:`1px solid ${HT.success}`,borderRadius:16,
            padding:'16px',display:'flex',gap:12,alignItems:'center'}}>
            <HIcon name="check-circle" size={24} color={HT.success}/>
            <div>
              <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.success}}>Pickup confirmed</div>
              <div style={{fontFamily:HT.font,fontSize:13,color:HT.text2,marginTop:2}}>The school gate has been notified.</div>
            </div>
          </div>
        )}
      </div>
      <BottomNav active="school" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function FamilyPrivacy({ nav }) {
  const [shareMilestones, setShareMilestones] = React.useState(true);
  const [photoConsent, setPhotoConsent] = React.useState(false);
  const [shareLocation, setShareLocation] = React.useState(true);
  const guardians = [
    {name:'You (Mother)',role:'Primary Account · Full Access',initial:'Y',primary:true},
    {name:'David Mwangi',role:'Father · Full Access',initial:'D'},
    {name:'Fatuma Mwangi',role:'Grandmother · View Only',initial:'F'},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Family & Privacy" onBack={()=>nav.goSchool('hub')}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        {/* Privacy banner */}
        <div style={{background:HT.p50,border:`1px solid ${HT.p100}`,borderRadius:16,
          padding:'14px 16px',marginBottom:16,display:'flex',gap:12,alignItems:'flex-start'}}>
          <HIcon name="shield" size={20} color={HT.primary} style={{flexShrink:0,marginTop:1}}/>
          <div>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.primary}}>Your Privacy is Protected</div>
            <div style={{fontFamily:HT.font,fontSize:13,color:HT.text2,marginTop:4,lineHeight:1.45}}>
              Hatua ensures your child's data is only visible to authorised family members and school staff for safeguarding purposes. We never share your data.
            </div>
          </div>
        </div>
        {/* Family Circle */}
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
          <div>
            <div style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:HT.text}}>Family Circle</div>
            <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3,marginTop:2}}>Manage who can see Leo's updates</div>
          </div>
          <button onClick={()=>nav.goSchool('guardian-invite')} style={{fontFamily:HT.font,fontWeight:600,fontSize:13,
            color:HT.secondary,background:HT.s50,border:'none',borderRadius:99,
            padding:'7px 14px',cursor:'pointer',display:'flex',alignItems:'center',gap:5}}>
            <HIcon name="plus" size={14} color={HT.secondary}/> Add
          </button>
        </div>
        <Card style={{marginBottom:16}}>
          {guardians.map((g,i)=>(
            <div key={i} style={{padding:'14px 16px',display:'flex',gap:12,alignItems:'center',
              borderBottom:i<guardians.length-1?`1px solid ${HT.border}`:'none'}}>
              <Avatar initial={g.initial} size={44} bg={g.primary?HT.secondary:HT.p100}
                fg={g.primary?'#fff':HT.primary}/>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontWeight:700,fontSize:15,color:HT.text}}>{g.name}</div>
                <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3}}>{g.role}</div>
              </div>
              {!g.primary&&<HIcon name="more-vertical" size={18} color={HT.text3}/>}
            </div>
          ))}
        </Card>
        {/* Permissions & Sharing */}
        <div style={{fontFamily:HT.font,fontWeight:700,fontSize:17,color:HT.secondary,marginBottom:12}}>
          Permissions & Sharing
        </div>
        <Card style={{marginBottom:16}}>
          {[
            {label:'Share Milestones',sub:'Allow extended family to see growth milestones',val:shareMilestones,set:setShareMilestones},
            {label:'School Photo Consent',sub:'Allow child to appear in group photos on other parents\' feeds',val:photoConsent,set:setPhotoConsent},
            {label:'Share Daily Updates',sub:'Allow co-parents to receive push notifications',val:shareLocation,set:setShareLocation},
          ].map((t,i,arr)=>(
            <div key={t.label} style={{padding:'14px 16px',display:'flex',alignItems:'center',gap:12,
              borderBottom:i<arr.length-1?`1px solid ${HT.border}`:'none'}}>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontWeight:600,fontSize:15,color:HT.text}}>{t.label}</div>
                <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3,marginTop:3,lineHeight:1.4}}>{t.sub}</div>
              </div>
              <Toggle on={t.val} onChange={t.set}/>
            </div>
          ))}
        </Card>
        <button onClick={()=>nav.goSchool('audit')} style={{fontFamily:HT.font,fontWeight:600,fontSize:14,
          color:HT.text2,background:'none',border:'none',cursor:'pointer',
          display:'flex',alignItems:'center',gap:6,padding:'4px 0'}}>
          <HIcon name="history" size={16} color={HT.text2}/> View family audit log
        </button>
      </div>
      <BottomNav active="school" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function GuardianInvite({ nav }) {
  const [rel, setRel] = React.useState('');
  const [caps, setCaps] = React.useState({view:true,msg:false,pickup:false});
  const relations = ['Father','Grandfather','Grandmother','Co-parent','Aunt','Uncle','Nanny','Other'];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Invite a Guardian" onBack={()=>nav.goSchool('family')}/>
      <div style={{flex:1,overflowY:'auto',padding:'0 20px 24px'}}>
        <div style={{fontFamily:HT.font,fontSize:14,color:HT.text2,lineHeight:1.55,marginBottom:20}}>
          The invitation link will be sent to their WhatsApp. They'll be able to view Leo's updates based on the permissions you set below.
        </div>
        <div style={{marginBottom:16}}>
          <div style={{fontFamily:HT.font,fontWeight:600,fontSize:14,color:HT.text,marginBottom:8}}>Relationship</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
            {relations.map(r=>(
              <button key={r} onClick={()=>setRel(r)} style={{fontFamily:HT.font,fontSize:13,fontWeight:600,
                padding:'7px 14px',borderRadius:999,border:'none',cursor:'pointer',
                background:rel===r?HT.primary:HT.surface,color:rel===r?'#fff':HT.text2,
                boxShadow:HT.shadowXs}}>{r}</button>
            ))}
          </div>
        </div>
        <div style={{fontFamily:HT.font,fontWeight:600,fontSize:14,color:HT.text,marginBottom:10}}>Capabilities</div>
        <Card style={{marginBottom:20}}>
          {[
            {key:'view',label:'View stories & milestones',sub:'Can see Leo\'s daily feed and growth'},
            {key:'msg',label:'Message teachers',sub:'Can send and receive teacher messages'},
            {key:'pickup',label:'Collect Leo',sub:'Appears on the pickup authorisation list'},
          ].map((c,i,arr)=>(
            <div key={c.key} style={{padding:'14px 16px',display:'flex',gap:12,alignItems:'center',
              borderBottom:i<arr.length-1?`1px solid ${HT.border}`:'none'}}>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontWeight:600,fontSize:15,color:HT.text}}>{c.label}</div>
                <div style={{fontFamily:HT.font,fontSize:12.5,color:HT.text3,marginTop:3}}>{c.sub}</div>
              </div>
              <Toggle on={caps[c.key]} onChange={v=>setCaps({...caps,[c.key]:v})}/>
            </div>
          ))}
        </Card>
        <Btn variant="gradient" full>
          <HIcon name="send" size={17} color="#fff"/> Send invitation via WhatsApp
        </Btn>
      </div>
      <BottomNav active="school" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function AuditLog({ nav }) {
  const log = [
    {icon:'user-plus',text:'You invited Fatuma Mwangi as Grandmother',date:'Oct 14, 2:10 PM',color:HT.secondary},
    {icon:'check',text:'Fatuma Mwangi accepted the invitation',date:'Oct 14, 3:45 PM',color:HT.success},
    {icon:'sliders',text:'You changed David Mwangi\'s permissions',date:'Oct 12, 9:30 AM',color:HT.primary},
    {icon:'share-2',text:'You shared Leo\'s milestone with the family circle',date:'Oct 10, 4:12 PM',color:HT.secondary},
    {icon:'user-plus',text:'You invited David Mwangi as Father',date:'Sep 5, 11:00 AM',color:HT.secondary},
  ];
  return (
    <div style={{height:'100%',display:'flex',flexDirection:'column',background:HT.canvas}}>
      <NavHeader title="Family Audit Log" onBack={()=>nav.goSchool('family')}/>
      <div style={{flex:1,overflowY:'auto',padding:'8px 20px 24px'}}>
        <div style={{fontFamily:HT.font,fontSize:13.5,color:HT.text2,lineHeight:1.5,marginBottom:14}}>
          A full record of all family access changes, for your transparency and security.
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {log.map((l,i)=>(
            <div key={i} style={{background:HT.surface,borderRadius:14,padding:'12px 14px',
              display:'flex',gap:12,alignItems:'flex-start',boxShadow:HT.shadowCard}}>
              <div style={{width:34,height:34,borderRadius:10,background:HT.canvas,
                display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <HIcon name={l.icon} size={16} color={l.color}/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontSize:14,color:HT.text,lineHeight:1.4}}>{l.text}</div>
                <div style={{fontFamily:HT.font,fontSize:12,color:HT.text3,marginTop:4}}>{l.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="school" onChange={nav.setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function SchoolScreen({ state, nav }) {
  if (state.schoolScreen==='announcements') return <AnnouncementsList nav={nav}/>;
  if (state.schoolScreen==='announcement-detail') return <NotificationDetail nav={nav}/>;
  if (state.schoolScreen==='schedule') return <Schedule nav={nav}/>;
  if (state.schoolScreen==='pickup') return <PickupAuth nav={nav}/>;
  if (state.schoolScreen==='pickup-request') return <PickupRequest nav={nav}/>;
  if (state.schoolScreen==='family') return <FamilyPrivacy nav={nav}/>;
  if (state.schoolScreen==='guardian-invite') return <GuardianInvite nav={nav}/>;
  if (state.schoolScreen==='audit') return <AuditLog nav={nav}/>;
  return <SchoolHub nav={nav}/>;
}
window.SchoolScreen = SchoolScreen;
