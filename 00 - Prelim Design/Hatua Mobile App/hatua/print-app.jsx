// print-app.jsx — Static print layout rendering all key Hatua screens

const NOOP = ()=>{};
const NAV = {
  nextStep:NOOP, prevStep:NOOP, skipToApp:NOOP,
  setTab:NOOP, goFeed:NOOP, goGrowth:NOOP,
  goInbox:NOOP, goSchool:NOOP,
  openProfile:NOOP, closeProfile:NOOP, goProfile:NOOP
};

function PrintPage({ children, dark=false, label, index }) {
  return (
    <div style={{
      width:'210mm', height:'297mm',
      display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center',
      background: dark ? '#0A1428' : '#E2ECF5',
      pageBreakBefore: index===0 ? 'auto' : 'always',
      breakBefore: index===0 ? 'auto' : 'page',
      gap:18, flexShrink:0,
    }}>
      <HatuaFrame dark={dark}>
        <div style={{height:'100%', display:'flex', flexDirection:'column'}}>
          {children}
        </div>
      </HatuaFrame>
      <div style={{
        fontFamily:HT.font, fontSize:11, fontWeight:600,
        color: dark ? 'rgba(255,255,255,.35)' : 'rgba(21,41,79,.35)',
        letterSpacing:'.08em', textTransform:'uppercase'
      }}>{label}</div>
    </div>
  );
}

const SCREENS = [
  { label:'01 · Welcome',        dark:true,
    el: <OnboardingScreen step={0} nav={NAV}/> },
  { label:'02 · Sign In',        dark:true,
    el: <OnboardingScreen step={1} nav={NAV}/> },
  { label:'03 · Verify OTP',     dark:true,
    el: <OnboardingScreen step={2} nav={NAV}/> },
  { label:'04 · Confirm Child',  dark:true,
    el: <OnboardingScreen step={3} nav={NAV}/> },
  { label:'05 · Free Trial',     dark:true,
    el: <OnboardingScreen step={5} nav={NAV}/> },
  { label:'06 · Mobile Money',   dark:false,
    el: <OnboardingScreen step={6} nav={NAV}/> },
  { label:'07 · Setup Complete', dark:true,
    el: <OnboardingScreen step={7} nav={NAV}/> },
  { label:'08 · Feed — Loaded',  dark:false,
    el: <FeedScreen state={{tab:'feed',feedScreen:'home',feedState:'loaded'}} nav={NAV}/> },
  { label:'09 · Feed — Empty',   dark:false,
    el: <FeedScreen state={{tab:'feed',feedScreen:'home',feedState:'empty'}} nav={NAV}/> },
  { label:'10 · Story View',     dark:true,
    el: <FeedScreen state={{tab:'feed',feedScreen:'story'}} nav={NAV}/> },
  { label:'11 · Growth Overview',dark:false,
    el: <GrowthScreen state={{tab:'growth',growthScreen:'overview'}} nav={NAV}/> },
  { label:'12 · Milestone Detail',dark:false,
    el: <GrowthScreen state={{tab:'growth',growthScreen:'milestone'}} nav={NAV}/> },
  { label:'13 · Dev Area Detail', dark:false,
    el: <GrowthScreen state={{tab:'growth',growthScreen:'devarea'}} nav={NAV}/> },
  { label:'14 · Inbox Home',     dark:false,
    el: <InboxScreen state={{tab:'inbox',inboxScreen:'home'}} nav={NAV}/> },
  { label:'15 · Message Thread', dark:false,
    el: <InboxScreen state={{tab:'inbox',inboxScreen:'thread'}} nav={NAV}/> },
  { label:'16 · Incident Report',dark:false,
    el: <InboxScreen state={{tab:'inbox',inboxScreen:'incident'}} nav={NAV}/> },
  { label:'17 · School Hub',     dark:false,
    el: <SchoolScreen state={{tab:'school',schoolScreen:'hub'}} nav={NAV}/> },
  { label:'18 · Schedule',       dark:false,
    el: <SchoolScreen state={{tab:'school',schoolScreen:'schedule'}} nav={NAV}/> },
  { label:'19 · Family & Privacy',dark:false,
    el: <SchoolScreen state={{tab:'school',schoolScreen:'family'}} nav={NAV}/> },
  { label:'20 · Live Pickup',    dark:false,
    el: <SchoolScreen state={{tab:'school',schoolScreen:'pickup-request'}} nav={NAV}/> },
  { label:'21 · Billing',        dark:false,
    el: <BillingScreen nav={NAV}/> },
  { label:'22 · Settings',       dark:false,
    el: <SettingsScreen nav={NAV}/> },
];

function PrintApp() {
  return (
    <div>
      {SCREENS.map((s, i) => (
        <PrintPage key={i} index={i} dark={s.dark} label={s.label}>
          {s.el}
        </PrintPage>
      ))}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<PrintApp/>);

// Auto-print: wait for fonts + React to finish painting all 22 screens
document.fonts.ready.then(() => {
  requestAnimationFrame(() => {
    setTimeout(() => window.print(), 800);
  });
});
