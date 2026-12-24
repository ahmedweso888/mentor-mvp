import{useEffect,useState}from'react';import arrowAsset from'../assets/mentor-arrow.png';import{motion}from'framer-motion';import{ArrowRight,Eye,EyeOff,Globe,Lock,Mail,Sparkles,CheckCircle2}from'lucide-react';import{users,DemoUser}from'../data/demo';import{Logo,Button}from'../components/UI';
export function Splash({onDone}:{onDone:()=>void}) {
  const [finished,setFinished] = useState(false);

  useEffect(()=>{
    const timer=setTimeout(()=>{
      setFinished(true);
      setTimeout(onDone,1100);
    },1500);

    return ()=>clearTimeout(timer);
  },[onDone]);

  return (
    <motion.div
      className="splash"
      initial={{y:0}}
      animate={{y:finished?"-110vh":0}}
      transition={{
        duration:1.1,
        ease:[0.76,0,0.24,1]
      }}
    >
      <div className="splash-logo">
        <div className="splash-circle"/>

        <motion.img
          src={arrowAsset}
          initial={{y:0}}
          animate={{y:finished?-260:-0}}
          transition={{
            duration:finished?1.1:0,
            ease:"easeIn"
          }}
        />

        <div className="splash-word">MENTOR</div>
      </div>

      
    </motion.div>
  );
}
export function Login({onLogin,lang,setLang}:{onLogin:(u:DemoUser)=>void,lang:string,setLang:(v:any)=>void}){const[email,setEmail]=useState(''),[password,setPassword]=useState(''),[show,setShow]=useState(false),[remember,setRemember]=useState(true),[error,setError]=useState('');function submit(){const u=users.find(x=>x.email===email&&password==='Mentor123!');if(u)onLogin(u);else setError('Email or password is incorrect. Try one of the demo accounts below.')}return <div className="login-page"><div className="login-brand"><Logo large/><span>MENTOR</span></div><button className="language-toggle" onClick={()=>setLang(lang==='en'?'ar':'en')}><Globe size={16}/>{lang==='en'?'العربية':'English'}</button><div className="login-layout"><div className="login-promo"><h1>Discover your voice.<br/><em>Build your influence.</em></h1><p>A clearer path to your personal brand, your content, and the impact you want to make.</p><div className="promo-points"><span><CheckCircle2/> Discover your niche</span><span><CheckCircle2/> Build your identity</span><span><CheckCircle2/> Grow your influence</span></div><div className="promo-orbit"><Logo large/></div></div><div className="login-card"><span className="eyebrow">WELCOME TO MENTOR</span><h2>Sign in to your space</h2><p>Use a demo account to explore the full experience.</p><div className="login-field"><label>Email address</label><div><Mail/><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></div></div><div className="login-field"><label>Password</label><div><Lock/><input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/><button onClick={()=>setShow(!show)}>{show?<EyeOff/>:<Eye/>}</button></div></div><label className="remember"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/> Remember me</label>{error&&<div className="error-message">{error}</div>}<Button full onClick={submit}>Sign In <ArrowRight size={17}/></Button><div className="demo-divider"><span/> QUICK DEMO ACCESS <span/></div><button className="demo-user" onClick={()=>onLogin(users[0])}><span className="avatar">A</span><span><b>Continue as Ahmed</b><small>Content Creator · Technology</small></span><ArrowRight/></button><button className="demo-user" onClick={()=>onLogin(users[1])}><span className="avatar sara">S</span><span><b>Continue as Sara</b><small>Educational Creator · Education</small></span><ArrowRight/></button><small className="demo-note">Demo password: <b>Mentor123!</b></small></div></div><footer className="login-footer">© 2026 MENTOR · A space to discover, build, and influence.</footer></div>}
