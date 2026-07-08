// onboarding.jsx — All 8 onboarding screens for Hatua Parent App

function WelcomeScreen({ nav }) {
  return (
    <div style={{height:'100%',background:HT.grad,display:'flex',flexDirection:'column',
      alignItems:'center',justifyContent:'space-between',padding:'0 28px 0',overflowY:'auto'}}>
      <StatusBar dark/>
      <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',
        justifyContent:'center',gap:28,paddingTop:8,paddingBottom:8}}>
        {/* Logo glass card */}
        <GlassCard style={{padding:20,borderRadius:28,display:'flex',flexDirection:'column',alignItems:'center',gap:10}}>
          <img src="hatua/logos/hatua-icon-gradient.svg" style={{width:72,height:72,borderRadius:16}}/>
          <span style={{fontFamily:HT.font,fontWeight:700,fontSize:13,color:'rgba(255,255,255,.9)',letterSpacing:'.02em'}}>HATUA</span>
        </GlassCard>
        {/* Headline */}
        <div style={{textAlign:'center'}}>
          <h1 style={{fontFamily:HT.font,fontWeight:700,fontSize:34,color:'#fff',lineHeight:1.15,letterSpacing:'-.02em',margin:0}}>
            Welcome to<br/>Hatua
          </h1>
          <p style={{fontFamily:HT.font,fontWeight:400,fontSize:16,color:'rgba(255,255,255,.75)',marginTop:12,lineHeight:1.55,maxWidth:280}}>
            Your private window into your child's day. Safe, secure, and always connected.
          </p>
        </div>
        {/* Feature cards */}
        <div style={{display:'flex',flexDirection:'column',gap:10,width:'100%'}}>
          {[
            {icon:'shield-check',title:'Private & Secure',body:'Only approved family members have access'},
            {icon:'heart',title:'Daily Connection',body:'Share the joy of their daily discoveries'},
            {icon:'sprout',title:'Growth Tracking',body:'Watch every milestone, step by step'},
          ].map(f=>(
            <GlassCard key={f.title} style={{padding:'14px 16px',display:'flex',alignItems:'center',gap:14}}>
              <div style={{width:40,height:40,borderRadius:'50%',background:'rgba(255,255,255,.18)',
                display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <HIcon name={f.icon} size={20} color="#fff"/>
              </div>
              <div>
                <div style={{fontFamily:HT.font,fontWeight:600,fontSize:14,color:'#fff'}}>{f.title}</div>
                <div style={{fontFamily:HT.font,fontSize:12.5,color:'rgba(255,255,255,.7)',marginTop:2}}>{f.body}</div>
              </div>
            </GlassCard>
          ))}
        </div>
        <div style={{display:'flex',alignItems:'center',gap:6}}>
          <HIcon name="lock" size={12} color="rgba(255,255,255,.5)"/>
          <span style={{fontFamily:HT.font,fontSize:12,color:'rgba(255,255,255,.5)'}}>
            Safeguarded communication overseen by school directors.
          </span>
        </div>
      </div>
      {/* CTA */}
      <div style={{padding:'0 0 28px',width:'100%'}}>
        <Btn variant="white" full onClick={nav.nextStep} style={{height:56,fontSize:17}}>
          Continue to Login <HIcon name="arrow-right" size={18} color={HT.primary}/>
        </Btn>
      </div>
    </div>
  );
}

function LoginScreen({ nav }) {
  const [phone, setPhone] = React.useState('');
  return (
    <div style={{height:'100%',background:HT.grad,display:'flex',flexDirection:'column',padding:'0 28px'}}>
      <StatusBar dark/>
      <button onClick={nav.prevStep} style={{marginTop:16,width:42,height:42,borderRadius:'50%',
        background:'rgba(255,255,255,.15)',border:'none',cursor:'pointer',display:'flex',
        alignItems:'center',justifyContent:'center'}}>
        <HIcon name="arrow-left" size={20} color="#fff"/>
      </button>
      <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'center',gap:32}}>
        <div>
          <h1 style={{fontFamily:HT.font,fontWeight:700,fontSize:30,color:'#fff',letterSpacing:'-.02em',margin:0}}>Sign in to Hatua</h1>
          <p style={{fontFamily:HT.font,fontSize:15,color:'rgba(255,255,255,.7)',marginTop:10,lineHeight:1.5}}>
            Enter your mobile number to receive a one-time code.
          </p>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:12}}>
          <label style={{fontFamily:HT.font,fontWeight:600,fontSize:13,color:'rgba(255,255,255,.8)'}}>Mobile number</label>
          <div style={{display:'flex',gap:10}}>
            <GlassCard style={{padding:'14px 16px',borderRadius:14,display:'flex',alignItems:'center',gap:8,flexShrink:0}}>
              <span style={{fontFamily:HT.font,fontWeight:600,fontSize:15,color:'#fff'}}>🇹🇿 +255</span>
            </GlassCard>
            <GlassCard style={{flex:1,padding:'14px 16px',borderRadius:14}}>
              <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="712 345 678"
                style={{background:'transparent',border:'none',outline:'none',width:'100%',
                fontFamily:HT.font,fontSize:16,color:'#fff',fontWeight:500}}/>
            </GlassCard>
          </div>
        </div>
        <GlassCard style={{padding:'12px 16px',borderRadius:14,display:'flex',gap:10,alignItems:'flex-start'}}>
          <HIcon name="shield-check" size={16} color="rgba(255,255,255,.7)" style={{marginTop:1,flexShrink:0}}/>
          <span style={{fontFamily:HT.font,fontSize:13,color:'rgba(255,255,255,.7)',lineHeight:1.45}}>
            Your number is only used to verify your identity. We never share it.
          </span>
        </GlassCard>
      </div>
      <div style={{padding:'0 0 32px'}}>
        <Btn variant="white" full onClick={nav.nextStep} style={{height:56,fontSize:17}}>
          Send code <HIcon name="arrow-right" size={18} color={HT.primary}/>
        </Btn>
      </div>
    </div>
  );
}

function OTPScreen({ nav }) {
  const [digits, setDigits] = React.useState(['','','','','','']);
  const refs = Array.from({length:6},()=>React.useRef(null));
  const setDigit = (i, v) => {
    const d=[...digits]; d[i]=v.slice(-1); setDigits(d);
    if(v&&i<5) refs[i+1].current?.focus();
  };
  return (
    <div style={{height:'100%',background:HT.grad,display:'flex',flexDirection:'column',padding:'0 28px'}}>
      <StatusBar dark/>
      <button onClick={nav.prevStep} style={{marginTop:16,width:42,height:42,borderRadius:'50%',
        background:'rgba(255,255,255,.15)',border:'none',cursor:'pointer',display:'flex',
        alignItems:'center',justifyContent:'center'}}>
        <HIcon name="arrow-left" size={20} color="#fff"/>
      </button>
      <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'center',gap:32}}>
        <div>
          <h1 style={{fontFamily:HT.font,fontWeight:700,fontSize:30,color:'#fff',letterSpacing:'-.02em',margin:0}}>Enter the code</h1>
          <p style={{fontFamily:HT.font,fontSize:15,color:'rgba(255,255,255,.7)',marginTop:10,lineHeight:1.5}}>
            We sent a 6-digit code to <strong style={{color:'#fff'}}>+255 712 345 678</strong>
          </p>
        </div>
        <div style={{display:'flex',gap:10,justifyContent:'space-between'}}>
          {digits.map((d,i)=>(
            <input key={i} ref={refs[i]} value={d} onChange={e=>setDigit(i,e.target.value)}
              maxLength={1} inputMode="numeric"
              style={{width:48,height:58,borderRadius:14,textAlign:'center',fontSize:24,
                fontWeight:700,fontFamily:HT.font,color:'#fff',
                background:d?'rgba(255,255,255,.25)':'rgba(255,255,255,.12)',
                border:d?'2px solid rgba(255,255,255,.6)':'1.5px solid rgba(255,255,255,.2)',
                outline:'none',caretColor:'#fff'}}/>
          ))}
        </div>
        <div style={{textAlign:'center'}}>
          <span style={{fontFamily:HT.font,fontSize:14,color:'rgba(255,255,255,.6)'}}>Didn't receive it? </span>
          <button style={{fontFamily:HT.font,fontSize:14,fontWeight:600,color:'#fff',
            background:'none',border:'none',cursor:'pointer'}}>Resend code</button>
        </div>
      </div>
      <div style={{padding:'0 0 32px'}}>
        <Btn variant="white" full onClick={nav.nextStep} style={{height:56,fontSize:17}}>
          Verify <HIcon name="check" size={18} color={HT.primary}/>
        </Btn>
      </div>
    </div>
  );
}

function ConfirmChildScreen({ nav }) {
  const [selected, setSelected] = React.useState(0);
  const children = [
    {name:'Leo Mwangi',class:'Pre-K · Butterflies Class',initial:'L',bg:HT.s50,accent:HT.secondary},
    {name:'Maya Mwangi',class:'Toddler · Sunbeam Class',initial:'M',bg:HT.t100,accent:HT.t700},
  ];
  return (
    <div style={{height:'100%',background:HT.grad,display:'flex',flexDirection:'column',padding:'0 28px'}}>
      <StatusBar dark/>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:16}}>
        <button onClick={nav.prevStep} style={{width:42,height:42,borderRadius:'50%',
          background:'rgba(255,255,255,.15)',border:'none',cursor:'pointer',display:'flex',
          alignItems:'center',justifyContent:'center'}}>
          <HIcon name="arrow-left" size={20} color="#fff"/>
        </button>
        <div style={{display:'flex',gap:7}}>
          {[0,1].map(i=><div key={i} style={{width:i===0?22:8,height:8,borderRadius:99,
            background:i===0?'#fff':'rgba(255,255,255,.35)'}}/>)}
        </div>
        <button onClick={nav.skipToApp} style={{fontFamily:HT.font,fontWeight:600,fontSize:15,
          color:'rgba(255,255,255,.75)',background:'none',border:'none',cursor:'pointer'}}>Skip</button>
      </div>
      <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'center',gap:24}}>
        <div>
          <h1 style={{fontFamily:HT.font,fontWeight:700,fontSize:28,color:'#fff',letterSpacing:'-.02em',margin:0}}>Hello, Sarah</h1>
          <p style={{fontFamily:HT.font,fontSize:15,color:'rgba(255,255,255,.72)',marginTop:10,lineHeight:1.5}}>
            Please confirm your child's profile to continue setting up your family connection.
          </p>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {children.map((c,i)=>(
            <button key={i} onClick={()=>setSelected(i)} style={{background:selected===i?'rgba(255,255,255,.22)':'rgba(255,255,255,.10)',
              border:selected===i?'2px solid rgba(255,255,255,.6)':'1.5px solid rgba(255,255,255,.2)',
              borderRadius:18,padding:'16px',cursor:'pointer',display:'flex',alignItems:'center',gap:14,
              textAlign:'left'}}>
              {/* Child avatar - initials only (NOT adult headshots) */}
              <div style={{width:56,height:56,borderRadius:'50%',background:c.bg,
                display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,
                boxShadow:'0 2px 8px rgba(0,0,0,.1)'}}>
                <span style={{fontFamily:HT.font,fontWeight:700,fontSize:22,color:c.accent}}>{c.initial}</span>
              </div>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:'#fff'}}>{c.name}</div>
                <div style={{fontFamily:HT.font,fontSize:13,color:'rgba(255,255,255,.65)',marginTop:3}}>{c.class}</div>
              </div>
              <div style={{width:26,height:26,borderRadius:'50%',
                background:selected===i?'rgba(255,255,255,.9)':'rgba(255,255,255,.15)',
                display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                {selected===i&&<HIcon name="check" size={14} color={HT.primary}/>}
              </div>
            </button>
          ))}
        </div>
        <GlassCard style={{padding:'12px 16px',borderRadius:14,display:'flex',gap:10}}>
          <HIcon name="shield" size={16} color="rgba(255,255,255,.65)" style={{flexShrink:0,marginTop:1}}/>
          <span style={{fontFamily:HT.font,fontSize:13,color:'rgba(255,255,255,.65)',lineHeight:1.45}}>
            Your family data is private. Profiles are visible only to approved family members and school directors for safeguarding.
          </span>
        </GlassCard>
      </div>
      <div style={{padding:'0 0 32px'}}>
        <Btn variant="white" full onClick={nav.nextStep} style={{height:56,fontSize:17}}>
          Next step <HIcon name="arrow-right" size={18} color={HT.primary}/>
        </Btn>
      </div>
    </div>
  );
}

function NotificationsScreen({ nav }) {
  const [wa, setWa] = React.useState(true);
  const [push, setPush] = React.useState(true);
  return (
    <div style={{height:'100%',background:HT.grad,display:'flex',flexDirection:'column',padding:'0 28px'}}>
      <StatusBar dark/>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:16}}>
        <button onClick={nav.prevStep} style={{width:42,height:42,borderRadius:'50%',
          background:'rgba(255,255,255,.15)',border:'none',cursor:'pointer',display:'flex',
          alignItems:'center',justifyContent:'center'}}>
          <HIcon name="arrow-left" size={20} color="#fff"/>
        </button>
        <div style={{display:'flex',gap:7}}>
          {[0,1].map(i=><div key={i} style={{width:i===1?22:8,height:8,borderRadius:99,
            background:i===1?'#fff':'rgba(255,255,255,.35)'}}/>)}
        </div>
        <button onClick={nav.skipToApp} style={{fontFamily:HT.font,fontWeight:600,fontSize:15,
          color:'rgba(255,255,255,.75)',background:'none',border:'none',cursor:'pointer'}}>Skip</button>
      </div>
      <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'center',gap:28}}>
        <div style={{textAlign:'center'}}>
          <div style={{width:72,height:72,borderRadius:'50%',background:'rgba(255,255,255,.18)',
            display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px'}}>
            <HIcon name="bell" size={32} color="#fff"/>
          </div>
          <h1 style={{fontFamily:HT.font,fontWeight:700,fontSize:28,color:'#fff',letterSpacing:'-.02em',margin:0}}>Stay Connected</h1>
          <p style={{fontFamily:HT.font,fontSize:15,color:'rgba(255,255,255,.72)',marginTop:12,lineHeight:1.55,maxWidth:290,margin:'12px auto 0'}}>
            Get notified when Leo's nursery shares a new story or important update.
          </p>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {[
            {icon:'message-circle',title:'WhatsApp Alerts',body:'Instant messages for new stories and urgent school updates.',val:wa,set:setWa,accent:'#25D366'},
            {icon:'bell',title:'App Notifications',body:'Standard push notifications on your device.',val:push,set:setPush,accent:'rgba(255,255,255,.7)'},
          ].map(n=>(
            <GlassCard key={n.title} style={{padding:'16px',display:'flex',alignItems:'center',gap:14}}>
              <div style={{width:44,height:44,borderRadius:'50%',background:'rgba(255,255,255,.15)',
                display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <HIcon name={n.icon} size={22} color={n.accent}/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontWeight:600,fontSize:15,color:'#fff'}}>{n.title}</div>
                <div style={{fontFamily:HT.font,fontSize:12.5,color:'rgba(255,255,255,.65)',marginTop:3,lineHeight:1.4}}>{n.body}</div>
              </div>
              <Toggle on={n.val} onChange={n.set}/>
            </GlassCard>
          ))}
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8,justifyContent:'center'}}>
          <HIcon name="sliders" size={14} color="rgba(255,255,255,.55)"/>
          <span style={{fontFamily:HT.font,fontSize:13,color:'rgba(255,255,255,.55)'}}>You control what you receive. Change anytime.</span>
        </div>
      </div>
      <div style={{padding:'0 0 32px'}}>
        <Btn variant="white" full onClick={nav.nextStep} style={{height:56,fontSize:17}}>
          Complete setup <HIcon name="check" size={18} color={HT.primary}/>
        </Btn>
      </div>
    </div>
  );
}

function TrialScreen({ nav }) {
  return (
    <div style={{height:'100%',background:HT.grad,display:'flex',flexDirection:'column',padding:'0 28px'}}>
      <StatusBar dark/>
      <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'center',gap:28}}>
        <div style={{textAlign:'center'}}>
          <div style={{width:80,height:80,borderRadius:'50%',background:'rgba(255,255,255,.2)',
            display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px'}}>
            <HIcon name="award" size={36} color="#fff"/>
          </div>
          <h1 style={{fontFamily:HT.font,fontWeight:700,fontSize:28,color:'#fff',letterSpacing:'-.02em',margin:0}}>Your free trial begins now</h1>
          <p style={{fontFamily:HT.font,fontSize:15,color:'rgba(255,255,255,.72)',marginTop:12,lineHeight:1.55}}>
            Your free access continues for <strong style={{color:'#fff'}}>30 days.</strong> Everything included, no restrictions.
          </p>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {['Leo\'s daily stories and photos','Growth milestone tracking','Direct teacher messaging','Family sharing — up to 4 guardians','Pickup authorisation controls'].map(f=>(
            <GlassCard key={f} style={{padding:'12px 16px',display:'flex',alignItems:'center',gap:12}}>
              <div style={{width:28,height:28,borderRadius:'50%',background:'rgba(255,255,255,.2)',
                display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <HIcon name="check" size={14} color="#fff"/>
              </div>
              <span style={{fontFamily:HT.font,fontSize:14,color:'#fff',fontWeight:500}}>{f}</span>
            </GlassCard>
          ))}
        </div>
        <GlassCard style={{padding:'14px 16px',borderRadius:14}}>
          <p style={{fontFamily:HT.font,fontSize:13,color:'rgba(255,255,255,.65)',lineHeight:1.5,margin:0}}>
            This is your Hatua subscription — separate from school fees, which are paid directly to Little Explorers Nursery.
          </p>
        </GlassCard>
      </div>
      <div style={{padding:'0 0 32px',display:'flex',flexDirection:'column',gap:10}}>
        <Btn variant="white" full onClick={nav.nextStep} style={{height:56,fontSize:17}}>
          Set up mobile money <HIcon name="arrow-right" size={18} color={HT.primary}/>
        </Btn>
        <button onClick={nav.skipToApp} style={{fontFamily:HT.font,fontWeight:500,fontSize:14,
          color:'rgba(255,255,255,.6)',background:'none',border:'none',cursor:'pointer',padding:'8px'}}>
          Set up later
        </button>
      </div>
    </div>
  );
}

function MobileMoneyScreen({ nav }) {
  const [sel, setSel] = React.useState(0);
  const methods = [
    {name:'M-Pesa',number:'Vodacom Tanzania',color:'#E31837'},
    {name:'Tigo Pesa',number:'Tigo Tanzania',color:'#003087'},
    {name:'Airtel Money',number:'Airtel Tanzania',color:'#E40000'},
    {name:'Halotel',number:'Halotel Tanzania',color:'#FF6B00'},
  ];
  return (
    <div style={{height:'100%',background:HT.canvas,display:'flex',flexDirection:'column'}}>
      <div style={{background:HT.grad,padding:'0 20px 24px'}}>
        <StatusBar dark/>
        <button onClick={nav.prevStep} style={{marginTop:12,width:42,height:42,borderRadius:'50%',
          background:'rgba(255,255,255,.15)',border:'none',cursor:'pointer',display:'flex',
          alignItems:'center',justifyContent:'center'}}>
          <HIcon name="arrow-left" size={20} color="#fff"/>
        </button>
        <h1 style={{fontFamily:HT.font,fontWeight:700,fontSize:24,color:'#fff',marginTop:16,letterSpacing:'-.015em'}}>Mobile money setup</h1>
        <p style={{fontFamily:HT.font,fontSize:14,color:'rgba(255,255,255,.7)',marginTop:8,lineHeight:1.5}}>
          Choose your preferred payment method for your Hatua subscription.
        </p>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'20px 20px'}}>
        <div style={{display:'flex',flexDirection:'column',gap:10,marginBottom:20}}>
          {methods.map((m,i)=>(
            <button key={i} onClick={()=>setSel(i)} style={{background:HT.surface,
              border:sel===i?`2px solid ${HT.secondary}`:`1.5px solid ${HT.border}`,
              borderRadius:16,padding:'16px',cursor:'pointer',display:'flex',alignItems:'center',
              gap:14,textAlign:'left',boxShadow:HT.shadowCard}}>
              <div style={{width:48,height:48,borderRadius:12,background:m.color,flexShrink:0,
                display:'flex',alignItems:'center',justifyContent:'center'}}>
                <HIcon name="wallet" size={22} color="#fff"/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontFamily:HT.font,fontWeight:700,fontSize:16,color:HT.text}}>{m.name}</div>
                <div style={{fontFamily:HT.font,fontSize:13,color:HT.text3,marginTop:2}}>{m.number}</div>
              </div>
              <div style={{width:24,height:24,borderRadius:'50%',
                background:sel===i?HT.secondary:HT.border,flexShrink:0,
                display:'flex',alignItems:'center',justifyContent:'center'}}>
                {sel===i&&<HIcon name="check" size={13} color="#fff"/>}
              </div>
            </button>
          ))}
        </div>
        <div style={{background:HT.s50,borderRadius:14,padding:'12px 16px',
          display:'flex',gap:10,alignItems:'flex-start',marginBottom:20}}>
          <HIcon name="info" size={16} color={HT.secondary} style={{flexShrink:0,marginTop:1}}/>
          <span style={{fontFamily:HT.font,fontSize:13,color:HT.text2,lineHeight:1.45}}>
            You'll only be charged after your 30-day trial ends. Cancel anytime before then.
          </span>
        </div>
      </div>
      <div style={{padding:'0 20px 32px'}}>
        <Btn variant="gradient" full onClick={nav.nextStep} style={{height:56,fontSize:17}}>
          Continue <HIcon name="arrow-right" size={18} color="#fff"/>
        </Btn>
      </div>
      <HomeIndicator/>
    </div>
  );
}

function CompleteScreen({ nav }) {
  return (
    <div style={{height:'100%',background:HT.grad,display:'flex',flexDirection:'column',
      alignItems:'center',justifyContent:'space-between',padding:'0 28px'}}>
      <StatusBar dark/>
      <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',
        justifyContent:'center',gap:24,textAlign:'center'}}>
        <div style={{width:96,height:96,borderRadius:'50%',background:'rgba(255,255,255,.22)',
          display:'flex',alignItems:'center',justifyContent:'center',
          animation:'fadeUp .5s ease forwards'}}>
          <HIcon name="check-circle" size={48} color="#fff"/>
        </div>
        <div>
          <h1 style={{fontFamily:HT.font,fontWeight:700,fontSize:30,color:'#fff',letterSpacing:'-.02em',margin:0}}>You're all set, Sarah!</h1>
          <p style={{fontFamily:HT.font,fontSize:15,color:'rgba(255,255,255,.75)',marginTop:12,lineHeight:1.55,maxWidth:280}}>
            Leo's first story will appear in your Feed as soon as Ms. Sarah posts from school.
          </p>
        </div>
        <GlassCard style={{padding:'16px 20px',textAlign:'left',width:'100%'}}>
          <div style={{fontFamily:HT.font,fontWeight:600,fontSize:13,color:'rgba(255,255,255,.7)',
            letterSpacing:'.04em',textTransform:'uppercase',marginBottom:12}}>What's next</div>
          {['Teachers usually post after morning snack — around 10:30 AM','You\'ll get a notification the moment Leo\'s day begins','Your 30-day free trial is active'].map((t,i)=>(
            <div key={i} style={{display:'flex',gap:10,alignItems:'flex-start',marginBottom:i<2?10:0}}>
              <HIcon name="check" size={14} color="rgba(255,255,255,.7)" style={{marginTop:3,flexShrink:0}}/>
              <span style={{fontFamily:HT.font,fontSize:13.5,color:'rgba(255,255,255,.85)',lineHeight:1.45}}>{t}</span>
            </div>
          ))}
        </GlassCard>
      </div>
      <div style={{padding:'0 0 32px',width:'100%'}}>
        <Btn variant="white" full onClick={nav.skipToApp} style={{height:56,fontSize:17}}>
          Take me to Leo's day <HIcon name="arrow-right" size={18} color={HT.primary}/>
        </Btn>
      </div>
    </div>
  );
}

function OnboardingScreen({ step, nav }) {
  const screens = [WelcomeScreen, LoginScreen, OTPScreen, ConfirmChildScreen,
    NotificationsScreen, TrialScreen, MobileMoneyScreen, CompleteScreen];
  const Screen = screens[Math.min(step, screens.length-1)];
  return <Screen nav={nav}/>;
}
window.OnboardingScreen = OnboardingScreen;
