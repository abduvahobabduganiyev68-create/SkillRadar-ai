import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity, BarChart3, Bell, BriefcaseBusiness, Check, ChevronRight,
  CircleUserRound, ClipboardCheck, Code2, Compass, Copy, Download, Flame,
  GraduationCap, LayoutDashboard, Menu, Moon, MoreHorizontal,
  Palette, Play, Rocket, Search, Send, Settings as SettingsIcon, Sparkles, Sun, Target,
  Trophy, UserRound, X, Zap
} from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Radar, RadarChart, PolarAngleAxis, PolarGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Stopwatch from './Stopwatch'

type Theme = 'light' | 'dark'
type AppState = {
  userName: string
  roadmap: boolean[]
  completedChallenges: number[]
  portfolio: { intro: string; skills: string; github: string; projects: string }
  mentorMessages: { role: 'user' | 'ai'; text: string }[]
  assessmentHistory: number[]
}

const defaultState: AppState = {
  userName: 'Ali',
  roadmap: [true, true, true, false, false, false, false, false],
  completedChallenges: [1, 4],
  portfolio: { intro: 'Aspiring frontend developer focused on accessible, polished web experiences.', skills: 'HTML, CSS, JavaScript, React', github: 'github.com', projects: 'SkillRadar AI, Weather Dashboard' },
  mentorMessages: [
    { role: 'ai', text: 'Hi Ali! I’m your learning mentor. Ask me to explain a concept or recommend your next step.' }
  ],
  assessmentHistory: [78, 84]
}

function useStoredState() {
  const [state, setState] = useState<AppState>(() => {
    try { return { ...defaultState, ...JSON.parse(localStorage.getItem('skillradar-state') || '{}') } }
    catch { return defaultState }
  })
  useEffect(() => localStorage.setItem('skillradar-state', JSON.stringify(state)), [state])
  return [state, setState] as const
}

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('skillradar-theme') as Theme) || 'light')
  useEffect(() => {
    localStorage.setItem('skillradar-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  return [theme, setTheme] as const
}

const careers = [
  { title:'Frontend Developer', skills:'HTML · CSS · React', level:'Beginner', duration:'4–6 months', desc:'Build polished, accessible interfaces users love.', icon:Palette },
  { title:'Backend Developer', skills:'Node.js · SQL · APIs', level:'Intermediate', duration:'5–7 months', desc:'Design secure systems and scalable data services.', icon:Code2 },
  { title:'Full-Stack Developer', skills:'React · APIs · Databases', level:'Intermediate', duration:'7–9 months', desc:'Create complete products from interface to infrastructure.', icon:Rocket },
  { title:'AI Engineer', skills:'Python · ML · APIs', level:'Advanced', duration:'9–12 months', desc:'Build intelligent systems that learn and assist people.', icon:Sparkles },
  { title:'Data Analyst', skills:'SQL · Excel · Tableau', level:'Beginner', duration:'4–6 months', desc:'Turn raw data into clear, useful decisions.', icon:BarChart3 },
  { title:'UI/UX Designer', skills:'Figma · Research · UX', level:'Beginner', duration:'3–5 months', desc:'Shape intuitive experiences through research and design.', icon:CircleUserRound },
  { title:'Cybersecurity Specialist', skills:'Networks · Linux · Security', level:'Advanced', duration:'8–12 months', desc:'Protect systems, people, and critical digital assets.', icon:Zap },
  { title:'Mobile Developer', skills:'React Native · Kotlin', level:'Intermediate', duration:'6–8 months', desc:'Create fast, useful applications for mobile devices.', icon:Activity },
]

const roadmap = [
  'HTML Fundamentals','CSS & Responsive Design','JavaScript Fundamentals','Advanced JavaScript','React','APIs & Data Fetching','Git & GitHub','Portfolio Projects'
]

function PublicNav({ theme, setTheme }: { theme: Theme; setTheme: (v: Theme) => void }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  return (
    <header className="glass" style={{position:'sticky',top:0,zIndex:40,height:72}}>
      <div style={{maxWidth:1180,height:'100%',margin:'0 auto',padding:'0 28px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <Link to="/" style={{display:'flex',alignItems:'center',gap:10,textDecoration:'none',color:'inherit',fontWeight:900,fontSize:19}}>
          <span style={{width:36,height:36,borderRadius:10,display:'grid',placeItems:'center',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',color:'#fff'}}><Compass size={20}/></span>
          SkillRadar <span style={{color:'#6366f1'}}>AI</span>
        </Link>
        <nav className="public-nav" style={{display:'flex',alignItems:'center',gap:24}}>
          <a href="#features">Features</a><a href="#how">How it works</a><Link to="/careers">Careers</Link><a href="#pricing">Pricing</a>
        </nav>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <button className="btn btn-secondary" style={{width:40,height:40,padding:0}} onClick={() => setTheme(theme==='light'?'dark':'light')} aria-label="Toggle theme">{theme==='light'?<Moon size={17}/>:<Sun size={17}/>}</button>
          <button className="btn btn-secondary" style={{height:40}} onClick={() => navigate('/login')}><UserRound size={16}/> Login</button>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Get Started</button>
          <button className="mobile-menu btn btn-secondary" style={{width:40,height:40,padding:0,display:'none'}} onClick={() => setOpen(!open)}>{open?<X size={18}/>:<Menu size={18}/>}</button>
        </div>
      </div>
      {open && <div className="glass" style={{position:'absolute',top:72,left:12,right:12,borderRadius:14,padding:18,display:'grid',gap:12}}>
        <Link to="/careers" onClick={()=>setOpen(false)}>Careers</Link><a href="#features" onClick={()=>setOpen(false)}>Features</a><a href="#how" onClick={()=>setOpen(false)}>How it works</a><Link to="/login" onClick={()=>setOpen(false)}>Login</Link>
      </div>}
      <style>{`.public-nav a{color:inherit;text-decoration:none;font-size:14px;font-weight:700}.public-nav a:hover{color:#6366f1}@media(max-width:820px){.public-nav{display:none!important}.mobile-menu{display:inline-flex!important}.btn-secondary:not(.mobile-menu){display:none}@media(max-width:520px){.btn-primary{display:none}}`}</style>
    </header>
  )
}

function Landing({theme,setTheme}:{theme:Theme,setTheme:(v:Theme)=>void}) {
  const navigate=useNavigate()
  const features=[
    ['AI Career Finder',<Compass/>,'Discover careers that match your interests and strengths.'],
    ['Skill Assessment',<ClipboardCheck/>,'Measure your knowledge with focused skill assessments.'],
    ['Personal Roadmap',<Target/>,'Follow a structured path built around your goals.'],
    ['AI Mentor',<Sparkles/>,'Get clear explanations and practical next steps.'],
    ['Coding Challenges',<Code2/>,'Practice with category-based programming challenges.'],
    ['Progress Analytics',<BarChart3/>,'Understand improvement across every learning area.'],
    ['Portfolio Builder',<BriefcaseBusiness/>,'Present projects, skills, and achievements beautifully.'],
    ['Project Ideas',<Rocket/>,'Receive project recommendations matched to your level.']
  ] as const
  return <div className="app-shell"><PublicNav theme={theme} setTheme={setTheme}/>
    <main>
      <section style={{maxWidth:1180,margin:'0 auto',padding:'86px 28px 76px',display:'grid',gridTemplateColumns:'1.08fr .92fr',gap:52,alignItems:'center'}}>
        <div>
          <div className="tag" style={{background:'#edeaff',color:'#635fd1',marginBottom:18}}><Sparkles size={13}/> AI-powered career guidance</div>
          <h1 style={{fontSize:'clamp(44px,6vw,72px)',lineHeight:.98,letterSpacing:'-.055em',margin:'0 0 24px',maxWidth:700}}>Discover Your Skills.<br/><span style={{color:'#6963d8'}}>Build Your Future.</span></h1>
          <p className="muted" style={{fontSize:19,lineHeight:1.7,maxWidth:600}}>Your AI-powered career companion. Discover your strengths, explore technology careers, and follow a personalized roadmap to success.</p>
          <div style={{display:'flex',gap:12,marginTop:28,flexWrap:'wrap'}}><button className="btn btn-primary" onClick={()=>navigate('/assessment')}>Start Free Assessment <ChevronRight size={17}/></button><button className="btn btn-secondary" onClick={()=>navigate('/careers')}>Explore Careers</button></div>
          <div style={{display:'flex',gap:26,marginTop:28}}><div><b style={{fontSize:20}}>12K+</b><div className="muted" style={{fontSize:12}}>Learners</div></div><div><b style={{fontSize:20}}>8</b><div className="muted" style={{fontSize:12}}>Career paths</div></div><div><b style={{fontSize:20}}>120+</b><div className="muted" style={{fontSize:12}}>Learning topics</div></div></div>
        </div>
        <DashboardPreview/>
      </section>
      <section id="features" style={{maxWidth:1180,margin:'0 auto',padding:'65px 28px'}}>
        <div style={{textAlign:'center',marginBottom:36}}><div className="tag" style={{background:'#edeaff',color:'#635fd1'}}>Everything you need</div><h2 className="page-title" style={{marginTop:12}}>A smarter way to grow</h2></div>
        <div className="grid-4">{features.map(([title,icon,desc])=><article className="card" key={title as string} style={{padding:22,transition:'transform .2s'}}><span style={{width:42,height:42,borderRadius:12,display:'grid',placeItems:'center',background:'#edeaff',color:'#6366f1'}}>{icon}</span><h3 style={{margin:'18px 0 8px'}}>{title as string}</h3><p className="muted" style={{lineHeight:1.6,fontSize:14}}>{desc as string}</p></article>)}</div>
      </section>
      <section id="how" style={{maxWidth:1180,margin:'0 auto',padding:'65px 28px'}}>
        <h2 className="page-title" style={{textAlign:'center',marginBottom:34}}>Four steps to your next level</h2>
        <div className="grid-4">{['Complete your skill assessment','Discover your career matches','Follow a personalized roadmap','Build projects and track progress'].map((text,i)=><div className="card" key={text} style={{padding:22}}><span className="tag" style={{background:'#6366f1',color:'#fff'}}>0{i+1}</span><h3 style={{margin:'16px 0 6px'}}>{text}</h3></div>)}</div>
      </section>
      <section id="pricing" style={{maxWidth:1180,margin:'0 auto',padding:'50px 28px 90px'}}>
        <div className="card" style={{padding:'44px',textAlign:'center',background:'linear-gradient(135deg,#eff0ff,#faf7ff)'}}><h2 className="page-title">Start building your future today</h2><p className="muted" style={{margin:'12px 0 24px'}}>Free demo access includes assessments, roadmaps, and progress tracking.</p><button className="btn btn-primary" onClick={()=>navigate('/dashboard')}>Create Free Profile</button></div>
      </section>
    </main>
  </div>
}

function DashboardPreview() {
  const data=[{day:'Mon',value:55},{day:'Tue',value:68},{day:'Wed',value:62},{day:'Thu',value:82},{day:'Fri',value:76},{day:'Sat',value:88},{day:'Sun',value:92}]
  return <div className="card" style={{padding:18,transform:'rotate(1deg)',maxWidth:520,margin:'0 auto'}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}><div><div className="muted" style={{fontSize:12}}>Your learning overview</div><b>Weekly progress</b></div><span className="tag" style={{background:'#e9fbf4',color:'#16805a'}}>+18%</span></div>
    <div className="grid-3" style={{gap:8}}>{[['Skill score','78',Trophy],['Match','92%',Target],['Hours','12.5',Activity]].map(([label,value,Icon])=>{const I=Icon as typeof Trophy;return <div key={label as string} style={{padding:12,borderRadius:12,background:'#f7f8fc'}}><I size={14} style={{color:'#6366f1'}}/><div style={{fontWeight:900,fontSize:18,marginTop:5}}>{value as string}</div><div className="muted" style={{fontSize:11}}>{label as string}</div></div>})}</div>
    <div style={{height:170,marginTop:14}}><ResponsiveContainer width="100%" height="100%"><AreaChart data={data}><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={.35}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/></linearGradient></defs><XAxis dataKey="day" axisLine={false} tickLine={false}/><Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fill="url(#a)"/></AreaChart></ResponsiveContainer></div>
  </div>
}

const navItems=[
  ['Dashboard','/dashboard',LayoutDashboard],['Career Finder','/careers/find',Compass],['Assessment','/assessment',ClipboardCheck],
  ['Learning Roadmap','/roadmap',Target],['AI Mentor','/mentor',Sparkles],['Challenges','/challenges',Code2],
  ['Projects','/projects',Rocket],['Analytics','/analytics',BarChart3],['Portfolio','/portfolio',BriefcaseBusiness],
]

function AppLayout({state,theme,setTheme,children}:{state:AppState,theme:Theme,setTheme:(v:Theme)=>void,children:ReactNode}) {
  const [mobile,setMobile]=useState(false)
  const location=useLocation()
  return <div className="app-shell" style={{display:'flex',minHeight:'100vh'}}>
    <aside className={mobile?'mobile-open':''} style={{width:238,position:'fixed',zIndex:50,inset:'0 auto 0 0',padding:'20px 14px',borderRight:'1px solid #e6e8ef',background:theme==='dark'?'#101627':'#fff',display:'flex',flexDirection:'column'}}>
      <Link to="/dashboard" style={{height:44,display:'flex',alignItems:'center',gap:10,padding:'0 8px',textDecoration:'none',color:'inherit',fontWeight:900,fontSize:18}}><span style={{width:34,height:34,borderRadius:9,display:'grid',placeItems:'center',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',color:'#fff'}}><Compass size={18}/></span>SkillRadar <span style={{color:'#6366f1'}}>AI</span></Link>
      <nav style={{display:'grid',gap:4,marginTop:24}}>{navItems.map(([label,path,Icon])=>{
        const I=Icon as typeof LayoutDashboard
        const active=location.pathname===path
        return <Link key={path as string} to={path as string} onClick={()=>setMobile(false)} style={{display:'flex',alignItems:'center',gap:11,padding:'10px 12px',borderRadius:9,textDecoration:'none',fontWeight:700,fontSize:13,color:active?'#fff':'inherit',background:active?'linear-gradient(135deg,#6366f1,#7c3aed)': 'transparent'}}><I size={17}/>{label as string}</Link>
      })}</nav>
      <div style={{marginTop:'auto',display:'grid',gap:6}}>
        <Link to="/settings" style={{display:'flex',alignItems:'center',gap:11,padding:'10px 12px',borderRadius:9,textDecoration:'none',color:'inherit',fontWeight:700,fontSize:13}}><SettingsIcon size={17}/>Settings</Link>
        <div style={{borderTop:'1px solid #e6e8ef',padding:'14px 8px 4px',display:'flex',alignItems:'center',gap:9}}>
          <div style={{width:36,height:36,borderRadius:'50%',display:'grid',placeItems:'center',background:'#edeaff',color:'#6366f1',fontWeight:900}}>{state.userName[0]}</div>
          <div style={{flex:1}}><b style={{fontSize:13}}>{state.userName}</b><div className="muted" style={{fontSize:11}}>Student plan</div></div>
          <button aria-label="Toggle theme" className="btn btn-secondary" style={{width:34,height:34,padding:0}} onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?<Moon size={15}/>:<Sun size={15}/>}</button>
        </div>
      </div>
    </aside>
    {mobile && <button aria-label="Close menu" onClick={()=>setMobile(false)} style={{position:'fixed',zIndex:45,inset:0,border:0,background:'rgba(2,6,23,.42)'}}/>}
    <main style={{marginLeft:238,width:'calc(100% - 238px)',minHeight:'100vh'}}>
      <header className="glass" style={{height:64,position:'sticky',top:0,zIndex:30,padding:'0 28px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <button className="mobile-toggle btn btn-secondary" onClick={()=>setMobile(!mobile)} style={{width:38,height:38,padding:0,display:'none'}}><Menu size={17}/></button>
        <div style={{position:'relative',maxWidth:430,width:'45%',marginRight:'auto'}}><Search size={16} style={{position:'absolute',left:12,top:12,color:'#98a1b2'}}/><input className="input" style={{height:40,paddingLeft:38}} placeholder="Search your learning workspace"/></div>
        <div style={{display:'flex',gap:8}}><button className="btn btn-secondary" style={{width:40,height:40,padding:0}}><Bell size={17}/></button><button className="btn btn-secondary" style={{width:40,height:40,padding:0}}><MoreHorizontal size={17}/></button></div>
      </header>
      {children}
    </main>
    <style>{`@media(max-width:820px){aside{transform:translateX(-100%);transition:.25s}aside.mobile-open{transform:translateX(0)}main{margin-left:0!important;width:100%!important}.mobile-toggle{display:inline-flex!important}.glass header{gap:10}}`}</style>
  </div>
}

function Dashboard({state}: {state:AppState}) {
  const radar=[{skill:'HTML',value:92},{skill:'CSS',value:82},{skill:'JavaScript',value:74},{skill:'React',value:68},{skill:'Python',value:45},{skill:'Problem Solving',value:80}]
  const activity=[{day:'Mon',hours:1.4},{day:'Tue',hours:2.1},{day:'Wed',hours:1.1},{day:'Thu',hours:2.8},{day:'Fri',hours:2.3},{day:'Sat',hours:3.2},{day:'Sun',hours:1.8}]
  return <div className="page-wrap">
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',marginBottom:24}}><div><div className="muted" style={{marginBottom:5}}>Monday, November 28</div><h1 className="page-title">Good morning, {state.userName} 👋</h1></div><Link className="btn btn-primary" to="/assessment" style={{textDecoration:'none'}}>Continue learning <ChevronRight size={16}/></Link></div>
    <div className="grid-4">{[
      ['Overall skill score','78','/100',Trophy,'#edeaff','#6366f1'],['Lessons completed','42','+6 this month',GraduationCap,'#e9fbf4','#13845a'],['Challenges solved','18','+3 this week',Code2,'#fff2df','#dd7a22'],['Learning streak','12','days',Flame,'#ffe9e9','#d94b57'],['Learning hours','46','hours',Activity,'#e9f3ff','#3478b9']
    ].slice(0,4).map(([label,value,sub,Icon,bg,color])=>{const I=Icon as typeof Trophy;return <div className="card" key={label as string} style={{padding:'18px'}}><div style={{display:'flex',justifyContent:'space-between'}}><div className="muted" style={{fontSize:12}}>{label as string}</div><span style={{width:34,height:34,borderRadius:10,display:'grid',placeItems:'center',background:bg as string,color:color as string}}><I size={16}/></span></div><div style={{fontSize:27,fontWeight:900,margin:'8px 0 2px'}}>{value as string}</div><div className="muted" style={{fontSize:11}}>{sub as string}</div></div>})}</div>
    <div className="grid-2" style={{marginTop:18}}>
      <div className="card" style={{padding:20}}><div style={{display:'flex',justifyContent:'space-between'}}><h3 style={{margin:0}}>Skill radar</h3><button className="btn btn-secondary" style={{height:34,padding:'0 10px',fontSize:12}}>This month</button></div><div style={{height:285}}><ResponsiveContainer width="100%" height="100%"><RadarChart data={radar}><PolarGrid/><PolarAngleAxis dataKey="skill" tick={{fontSize:11}}/><Radar dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={.28}/></RadarChart></ResponsiveContainer></div></div>
      <div className="card" style={{padding:20}}><h3 style={{margin:'0 0 18px'}}>Learning activity</h3><div style={{height:285}}><ResponsiveContainer width="100%" height="100%"><BarChart data={activity}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="hours" fill="#6366f1" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div>
    </div>
    <div className="grid-2" style={{marginTop:18}}>
      <div className="card" style={{padding:20}}><h3 style={{margin:'0 0 16px'}}>Recommended next steps</h3>{['Finish Advanced JavaScript','Complete React components assessment','Start Portfolio Projects'].map((item,i)=><div key={item} style={{display:'flex',alignItems:'center',gap:10,padding:'12px 0',borderTop:i?'1px solid #edf0f5':'none'}}><span style={{width:32,height:32,borderRadius:9,display:'grid',placeItems:'center',background:'#edeaff',color:'#6366f1'}}>{i+1}</span><b style={{fontSize:13,flex:1}}>{item}</b><ChevronRight size={16}/></div>)}</div>
      <div className="card" style={{padding:20}}><h3 style={{margin:'0 0 16px'}}>Recent activity</h3>{['React Hooks lesson','Array methods challenge','Frontend assessment','Portfolio project'].map((item,i)=><div key={item} style={{display:'flex',gap:10,padding:'10px 0',alignItems:'center'}}><span style={{width:8,height:8,borderRadius:'50%',background:['#6366f1','#22c55e','#f59e0b','#ec4899'][i]}}/><div style={{flex:1}}><b style={{fontSize:13}}>{item}</b><div className="muted" style={{fontSize:11}}>{i+1} hours ago</div></div><Check size={15} color="#22c55e"/></div>)}</div>
    </div>
  </div>
}

function Auth({mode}:{mode:'login'|'register'|'forgot'}) {
  const [show,setShow]=useState(false)
  const [loading,setLoading]=useState(false)
  const [message,setMessage]=useState('')
  const navigate=useNavigate()
  const submit=(e:FormEvent)=>{e.preventDefault();setLoading(true);setTimeout(()=>{setLoading(false);setMessage(mode==='forgot'?'Password reset instructions sent.':'Demo session created successfully.');if(mode!=='forgot')navigate('/dashboard')},700)}
  return <div className="app-shell" style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:20}}>
    <div className="card" style={{width:'min(430px,100%)',padding:34}}>
      <Link to="/" style={{display:'flex',alignItems:'center',gap:9,textDecoration:'none',color:'inherit',fontWeight:900,justifyContent:'center'}}><span style={{width:36,height:36,borderRadius:10,display:'grid',placeItems:'center',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',color:'#fff'}}><Compass size={19}/></span>SkillRadar AI</Link>
      <h1 className="page-title" style={{textAlign:'center',margin:'24px 0 6px'}}>{mode==='login'?'Welcome back':mode==='register'?'Create your account':'Reset password'}</h1>
      <p className="muted" style={{textAlign:'center',fontSize:14,marginBottom:24}}>{mode==='forgot'?'Enter your email to receive reset instructions.':'Demo mode — no real credentials are stored.'}</p>
      <form onSubmit={submit} style={{display:'grid',gap:14}}>
        {mode==='register'&&<input className="input" placeholder="Full name" required minLength={2}/>}
        <input className="input" type="email" placeholder="Email address" required/>
        {mode!=='forgot'&&<div style={{position:'relative'}}><input className="input" type={show?'text':'password'} placeholder="Password" required minLength={6}/><button type="button" onClick={()=>setShow(!show)} style={{position:'absolute',right:10,top:9,border:0,background:'transparent',color:'#697386'}}>{show?<X size={17}/>:<CircleUserRound size={17}/>}</button></div>}
        {mode==='login'&&<label style={{display:'flex',gap:8,fontSize:13}}><input type="checkbox"/>Remember me</label>}
        <button className="btn btn-primary" disabled={loading}>{loading?'Please wait…':mode==='login'?'Sign in':mode==='register'?'Create account':'Send reset link'}</button>
      </form>
      {message&&<div className="tag" style={{marginTop:14,background:'#e9fbf4',color:'#16805a',width:'100%',justifyContent:'center',padding:10}}>{message}</div>}
      <div style={{textAlign:'center',marginTop:18,fontSize:13}}>{mode==='login'?<>New here? <Link to="/register">Create account</Link></>:<Link to="/login">Back to login</Link>}</div>
    </div>
  </div>
}

function CareerExplorer({finder=false}:{finder?:boolean}) {
  const [query,setQuery]=useState('')
  const [interest,setInterest]=useState('Interfaces & design')
  const [experience,setExperience]=useState('Beginner')
  const [goal,setGoal]=useState('Build products')
  const [show,setShow]=useState(finder)
  const matches=[
    {title:'Frontend Developer',score:92,reason:'Strong alignment with visual building and interactive experiences.'},
    {title:'UI/UX Designer',score:84,reason:'Your interest in creating intuitive experiences is a strong match.'},
    {title:'Full-Stack Developer',score:78,reason:'A good fit if you want to understand complete digital products.'},
  ]
  const list=careers.filter(c=>`${c.title} ${c.skills}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="page-wrap">
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',marginBottom:24}}><div><div className="muted" style={{marginBottom:5}}>Career discovery</div><h1 className="page-title">{finder?'Find your ideal career':'Explore technology careers'}</h1></div>{finder&&<button className="btn btn-secondary" onClick={()=>setShow(!show)}>{show?'Hide questionnaire':'Retake questionnaire'}</button>}</div>
    {finder&&show&&<div className="card" style={{padding:22,marginBottom:20}}>
      <div className="grid-3"><label><b style={{fontSize:13}}>Technical interest</b><select className="input" style={{marginTop:8}} value={interest} onChange={e=>setInterest(e.target.value)}><option>Interfaces & design</option><option>Data & analysis</option><option>Systems & infrastructure</option><option>Artificial intelligence</option></select></label><label><b style={{fontSize:13}}>Experience level</b><select className="input" style={{marginTop:8}} value={experience} onChange={e=>setExperience(e.target.value)}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label><label><b style={{fontSize:13}}>Career goal</b><select className="input" style={{marginTop:8}} value={goal} onChange={e=>setGoal(e.target.value)}><option>Build products</option><option>Solve data problems</option><option>Protect systems</option><option>Work in AI</option></select></label></div>
      <div className="tag" style={{background:'#fff7d6',color:'#8a6812',marginTop:14}}>Demo recommendations are approximate educational guidance, not scientific predictions.</div>
    </div>}
    {finder&&show&&<div className="grid-3" style={{marginBottom:24}}>{matches.map((m,i)=><div className="card" key={m.title} style={{padding:20}}><div style={{display:'flex',justifyContent:'space-between'}}><span className="tag" style={{background:'#edeaff',color:'#6366f1'}}>#{i+1} match</span><b style={{color:'#6366f1',fontSize:20}}>{m.score}%</b></div><h3 style={{margin:'16px 0 8px'}}>{m.title}</h3><p className="muted" style={{fontSize:13,lineHeight:1.6}}>{m.reason}</p><Link className="btn btn-secondary" to="/roadmap" style={{width:'100%',textDecoration:'none',marginTop:14}}>View roadmap</Link></div>)}</div>}
    {!finder&&<div style={{position:'relative',maxWidth:430,marginBottom:18}}><Search size={16} style={{position:'absolute',left:12,top:12,color:'#98a1b2'}}/><input className="input" style={{paddingLeft:38}} placeholder="Search careers or skills" value={query} onChange={e=>setQuery(e.target.value)}/></div>}
    <div className="grid-4">{list.map(c=>{const Icon=c.icon;return <article className="card" key={c.title} style={{padding:20}}><span style={{width:42,height:42,borderRadius:12,display:'grid',placeItems:'center',background:'#edeaff',color:'#6366f1'}}><Icon size={20}/></span><h3 style={{margin:'16px 0 7px',fontSize:16}}>{c.title}</h3><p className="muted" style={{fontSize:12,lineHeight:1.55,minHeight:38}}>{c.desc}</p><div style={{fontSize:12,marginTop:12}}><b>{c.skills}</b></div><div style={{display:'flex',justifyContent:'space-between',marginTop:12,fontSize:11}}><span className="tag" style={{background:'#f1f3f7'}}>{c.level}</span><span className="muted">{c.duration}</span></div></article>})}</div>
  </div>
}

function Assessment({state,setState}:{state:AppState,setState:(v:AppState)=>void}) {
  const questions=[
    ['Which HTML element represents the main navigation?','<nav>','<menu>','<header>','<section>','<nav>'],
    ['Which method creates a new array by transforming each item?','filter','map','reduce','find','map'],
    ['What does useState return in React?','A state value and setter','Only a setter','A DOM element','A promise','A state value and setter'],
    ['Which CSS property controls flexible item growth?','align-self','flex-grow','grid-area','position','flex-grow'],
  ] as const
  const [i,setI]=useState(0);const [answers,setAnswers]=useState<string[]>([]);const [done,setDone]=useState(false);const [resultScore,setResultScore]=useState(0)
  const choose=(a:string)=>setAnswers(prev=>{const next=[...prev];next[i]=a;return next})
  const finish=()=>{const score=Math.round(answers.filter((a,n)=>a===questions[n][5]).length/questions.length*100);setResultScore(score);setState({...state,assessmentHistory:[...state.assessmentHistory,score]});setDone(true)}
  if(done){return <div className="page-wrap"><div className="card" style={{maxWidth:620,margin:'40px auto',padding:36,textAlign:'center'}}><div style={{width:72,height:72,borderRadius:'50%',margin:'0 auto',display:'grid',placeItems:'center',background:'#edeaff',color:'#6366f1'}}><Trophy size={34}/></div><h1 className="page-title" style={{margin:'18px 0 8px'}}>Assessment complete</h1><div style={{fontSize:54,fontWeight:900,color:'#6366f1'}}>{resultScore}%</div><p className="muted">Recommended next topics: React hooks, JavaScript arrays, and accessible CSS layout.</p><button className="btn btn-primary" style={{margin:'18px auto 8px'}} onClick={()=>{setI(0);setAnswers([]);setDone(false)}}>Retake assessment</button><Link className="btn btn-secondary" to="/roadmap" style={{textDecoration:'none',marginLeft:8}}>View roadmap</Link></div></div>}
  const q=questions[i]
  return <div className="page-wrap"><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}><div><div className="muted" style={{fontSize:12}}>General programming · Question {i+1} of {questions.length}</div><h1 className="page-title">Skill Assessment</h1></div><span className="tag" style={{background:'#edeaff',color:'#6366f1'}}>Easy</span></div><div className="progress-track" style={{marginBottom:20}}><div className="progress-fill" style={{width:`${((i+1)/questions.length)*100}%`}}/></div><div className="card" style={{maxWidth:760,padding:32}}><h2 style={{margin:'0 0 24px',fontSize:21}}>{q[0]}</h2><div style={{display:'grid',gap:10}}>{q.slice(1,5).map((a)=> <button key={a} onClick={()=>choose(a)} className="btn" style={{justifyContent:'flex-start',border:'1px solid',borderColor:answers[i]===a?'#6366f1':'#e2e5ed',background:answers[i]===a?'#f1f1ff':'transparent',color:'inherit',textAlign:'left',padding:'14px'}}><span style={{width:20,height:20,borderRadius:'50%',border:'2px solid',borderColor:answers[i]===a?'#6366f1':'#aeb4c1',display:'grid',placeItems:'center'}}>{answers[i]===a&&<span style={{width:10,height:10,borderRadius:'50%',background:'#6366f1'}}/>}</span>{a}</button>)}</div><div style={{display:'flex',justifyContent:'space-between',marginTop:26}}><button className="btn btn-secondary" disabled={i===0} onClick={()=>setI(i-1)}>Previous</button>{i<questions.length-1?<button className="btn btn-primary" disabled={!answers[i]} onClick={()=>setI(i+1)}>Next <ChevronRight size={16}/></button>:<button className="btn btn-primary" disabled={!answers[i]} onClick={finish}>Finish assessment</button>}</div></div></div>
}

function Roadmap({state,setState}:{state:AppState,setState:(v:AppState)=>void}) {
  const toggle=(n:number)=>setState({...state,roadmap:state.roadmap.map((v,i)=>i===n?!v:v)})
  const completed=state.roadmap.filter(Boolean).length
  return <div className="page-wrap">
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',marginBottom:22}}><div><div className="muted" style={{fontSize:12}}>Frontend Developer</div><h1 className="page-title">Your learning roadmap</h1></div><button className="btn btn-secondary" onClick={()=>setState({...state,roadmap:Array(8).fill(false)})}>Reset roadmap</button></div>
    <div className="card" style={{padding:18,marginBottom:18}}><div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}><b>Overall progress</b><b>{completed}/{roadmap.length} stages</b></div><div className="progress-track"><div className="progress-fill" style={{width:`${completed/roadmap.length*100}%`}}/></div></div>
    <div style={{display:'grid',gap:10}}>{roadmap.map((title,i)=>{const done=state.roadmap[i];return <div className="card" key={title} style={{padding:'14px 16px',display:'grid',gridTemplateColumns:'44px 1fr auto',alignItems:'center',gap:12,borderColor:done?'#a7d9c2':'#e8eaf1'}}><button aria-label={`Toggle ${title}`} onClick={()=>toggle(i)} style={{width:36,height:36,borderRadius:'50%',border:'2px solid',borderColor:done?'#22c55e':'#ccd2de',background:done?'#22c55e':'transparent',color:'#fff',display:'grid',placeItems:'center'}}>{done&&<Check size={17}/>}</button><div><b>{i+1}. {title}</b><div className="muted" style={{fontSize:12,marginTop:4}}>{i<4?'3 lessons · 2 exercises':'2 lessons · 1 mini project'} · 1–2 weeks</div></div><span className="tag" style={{background:done?'#e9fbf4':'#f1f3f7',color:done?'#16805a':'#697386'}}>{done?'Completed':i===completed?'Up next':'Upcoming'}</span></div>})}</div>
  </div>
}

function Mentor({state,setState}:{state:AppState,setState:(v:AppState)=>void}) {
  const [text,setText]=useState('');const [typing,setTyping]=useState(false)
  const send=(message?:string)=>{const value=(message||text).trim();if(!value)return;setText('');setTyping(true);setState({...state,mentorMessages:[...state.mentorMessages,{role:'user',text:value}]});setTimeout(()=>{const reply=value.toLowerCase().includes('hook')?'React hooks let function components remember values and react to changes. Start with useState for local state, then useEffect for synchronization.':value.toLowerCase().includes('javascript')?'JavaScript is a great next step. Practice arrays, functions, objects, and asynchronous code by building one small app at a time.':'A useful next step is to practice a small concept, explain it in your own words, and then apply it in a mini project. I’m running in clearly labeled local demo mode.';setState({...state,mentorMessages:[...state.mentorMessages,{role:'user',text:value},{role:'ai',text:reply}]});setTyping(false)},650)}
  return <div className="page-wrap" style={{maxWidth:900}}>
    <div style={{display:'flex',justifyContent:'space-between',marginBottom:18}}><div><div className="tag" style={{background:'#fff7d6',color:'#8a6812'}}>Local demo mentor</div><h1 className="page-title" style={{marginTop:8}}>AI Learning Mentor</h1></div><button className="btn btn-secondary" onClick={()=>setState({...state,mentorMessages:[{role:'ai',text:'Conversation cleared. How can I help you learn today?'}]})}>Clear conversation</button></div>
    <div className="card" style={{height:520,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <div style={{flex:1,padding:20,overflow:'auto',display:'flex',flexDirection:'column',gap:12}}>{state.mentorMessages.map((m,i)=><div key={i} style={{alignSelf:m.role==='user'?'flex-end':'flex-start',maxWidth:'78%',padding:'12px 14px',borderRadius:m.role==='user'?'14px 14px 4px 14px':'14px 14px 14px 4px',background:m.role==='user'?'#6366f1':'#f1f3f7',color:m.role==='user'?'#fff':'inherit',fontSize:14,lineHeight:1.55}}>{m.text}{m.role==='ai'&&i>0&&<button onClick={()=>navigator.clipboard.writeText(m.text)} style={{display:'block',border:0,background:'transparent',color:'#697386',marginTop:6}}><Copy size={13}/></button>}</div>)}{typing&&<div className="tag" style={{background:'#f1f3f7',color:'#697386'}}>Mentor is typing…</div>}</div>
      <div style={{padding:'12px 16px',borderTop:'1px solid #edf0f5',display:'flex',gap:8}}>{['Explain React hooks','Create a coding challenge','Recommend my next topic'].map(q=><button key={q} className="btn btn-secondary" style={{fontSize:11,padding:'7px 9px'}} onClick={()=>send(q)}>{q}</button>)}</div>
      <form onSubmit={e=>{e.preventDefault();send()}} style={{display:'flex',gap:8,padding:16,borderTop:'1px solid #edf0f5'}}><input className="input" value={text} onChange={e=>setText(e.target.value)} placeholder="Ask a learning question…"/><button className="btn btn-primary" style={{width:44,padding:0}}><Send size={17}/></button></form>
    </div>
  </div>
}

function Challenges({state,setState}:{state:AppState,setState:(v:AppState)=>void}) {
  const [query,setQuery]=useState('');const [category,setCategory]=useState('All')
  const challenges=[
    ['Array Sum','JavaScript','Easy','Return the sum of every number in an array.'],['Reverse a String','JavaScript','Easy','Return a string with its characters reversed.'],['Todo Component','React','Medium','Build a controlled React todo list.'],['Binary Search','Algorithms','Medium','Find a value in a sorted array efficiently.'],['Weather Card','HTML/CSS','Easy','Create a responsive weather card layout.'],['Async Fetch','JavaScript','Hard','Fetch data and handle loading and errors.']
  ] as const
  const list=challenges.filter(c=>(category==='All'||c[1]===category)&&c[0].toLowerCase().includes(query.toLowerCase()))
  const complete=(n:number)=>setState({...state,completedChallenges:[...new Set([...state.completedChallenges,n])]})
  return <div className="page-wrap"><div style={{display:'flex',justifyContent:'space-between',alignItems:'end',marginBottom:20}}><div><div className="muted" style={{fontSize:12}}>Educational demo mode</div><h1 className="page-title">Coding Challenges</h1></div><div className="tag" style={{background:'#e9fbf4',color:'#16805a'}}>{state.completedChallenges.length} completed</div></div>
    <div style={{display:'flex',gap:10,marginBottom:18,flexWrap:'wrap'}}><div style={{position:'relative',width:260}}><Search size={15} style={{position:'absolute',left:11,top:12}}/><input className="input" style={{paddingLeft:34}} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search challenges"/></div>{['All','JavaScript','React','Algorithms','HTML/CSS'].map(c=><button key={c} className="btn" onClick={()=>setCategory(c)} style={{background:category===c?'#6366f1':'#fff',color:category===c?'#fff':'inherit',border:'1px solid #e2e5ed'}}>{c}</button>)}</div>
    <div className="grid-3">{list.map((c)=>{const originalIndex=challenges.findIndex(x=>x[0]===c[0]);const done=state.completedChallenges.includes(originalIndex);return <div className="card" key={c[0]} style={{padding:20}}><div style={{display:'flex',justifyContent:'space-between'}}><span className="tag" style={{background:'#edeaff',color:'#6366f1'}}>{c[1]}</span><span className="tag" style={{background:c[2]==='Easy'?'#e9fbf4':c[2]==='Medium'?'#fff2df':'#ffe9e9',color:c[2]==='Easy'?'#16805a':c[2]==='Medium'?'#b26920':'#bb4444'}}>{c[2]}</span></div><h3 style={{margin:'16px 0 7px'}}>{c[0]}</h3><p className="muted" style={{fontSize:13,minHeight:40}}>{c[3]}</p><button className="btn" style={{width:'100%',marginTop:12,background:done?'#e9fbf4':'#f7f8fc',color:done?'#16805a':'inherit',border:'1px solid #e2e5ed'}} onClick={()=>complete(originalIndex)}>{done?<><Check size={16}/>Completed</>:<><Play size={16}/>Mark complete</>}</button></div>})}</div>
  </div>
}

function Projects() {
  const [filter,setFilter]=useState('All')
  const projects=[
    ['Personal Portfolio','Showcase projects and skills','Intermediate','React · CSS'],['Weather App','Visualize live weather data','Easy','JavaScript · API'],['Task Manager','Plan and organize daily work','Easy','React · LocalStorage'],['AI Chat Interface','Build a polished mentor UI','Medium','React · TypeScript'],['E-commerce Dashboard','Analyze products and orders','Advanced','Recharts · React'],['Real-time Chat','Create a message experience','Advanced','React · WebSockets']
  ] as const
  const list=projects.filter(p=>filter==='All'||p[2]==='Easy'&&filter==='Beginner'||p[2]==='Medium'&&filter==='Intermediate'||p[2]==='Advanced'&&filter==='Advanced')
  return <div className="page-wrap"><div style={{display:'flex',justifyContent:'space-between',alignItems:'end',marginBottom:20}}><div><div className="muted" style={{fontSize:12}}>Matched to your interests</div><h1 className="page-title">Project recommendations</h1></div><select className="input" style={{width:170}} value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div><div className="grid-3">{list.map((p,i)=><article className="card" key={p[0]} style={{padding:20}}><div style={{height:130,borderRadius:12,background:`linear-gradient(135deg,${['#ddd6fe','#bae6fd','#bbf7d0','#fecdd3','#fde68a','#c7d2fe'][i%6]},#f8fafc)`,display:'grid',placeItems:'center',color:'#6366f1'}}><Rocket size={38}/></div><h3 style={{margin:'16px 0 7px'}}>{p[0]}</h3><p className="muted" style={{fontSize:13}}>{p[1]}</p><b style={{display:'block',fontSize:12,margin:'12px 0'}}>{p[3]}</b><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><span className="tag" style={{background:'#f1f3f7'}}>{p[2]}</span><button className="btn btn-primary" style={{padding:'8px 11px',fontSize:12}}>Start project</button></div></article>)}</div></div>
}

function Analytics() {
  const weekly=[{day:'Mon',hours:1.4},{day:'Tue',hours:2.1},{day:'Wed',hours:1.1},{day:'Thu',hours:2.8},{day:'Fri',hours:2.3},{day:'Sat',hours:3.2},{day:'Sun',hours:1.8}]
  const skills=[{month:'Jul',score:42},{month:'Aug',score:51},{month:'Sep',score:57},{month:'Oct',score:68},{month:'Nov',score:78}]
  return <div className="page-wrap"><div style={{marginBottom:22}}><div className="muted" style={{fontSize:12}}>Your learning data</div><h1 className="page-title">Analytics</h1></div><div className="grid-4">{[['Learning time','46h',ClockIcon],['Lessons','42',GraduationCap],['Challenges','18',Code2],['Current streak','12 days',Flame]].map(([label,value,Icon])=>{const I=Icon as typeof ClockIcon;return <div className="card" key={label as string} style={{padding:18}}><I size={18} color="#6366f1"/><div style={{fontSize:24,fontWeight:900,margin:'8px 0'}}>{value as string}</div><div className="muted" style={{fontSize:12}}>{label as string}</div></div>})}</div><div className="grid-2" style={{marginTop:18}}><div className="card" style={{padding:20}}><h3 style={{margin:'0 0 16px'}}>Weekly learning activity</h3><div style={{height:260}}><ResponsiveContainer><BarChart data={weekly}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="day"/><YAxis/><Tooltip/><Bar dataKey="hours" fill="#6366f1" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div><div className="card" style={{padding:20}}><h3 style={{margin:'0 0 16px'}}>Skill improvement</h3><div style={{height:260}}><ResponsiveContainer><AreaChart data={skills}><defs><linearGradient id="skill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#8b5cf6" stopOpacity={.35}/><stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/></linearGradient></defs><XAxis dataKey="month"/><YAxis/><Tooltip/><Area dataKey="score" stroke="#8b5cf6" fill="url(#skill)" strokeWidth={3}/></AreaChart></ResponsiveContainer></div></div></div></div>
}
const ClockIcon=ClockIconFallback
function ClockIconFallback(props:{size?:number;color?:string}) { return <Activity size={props.size} color={props.color}/> }

function Portfolio({state,setState}:{state:AppState,setState:(v:AppState)=>void}) {
  const [downloaded,setDownloaded]=useState(false)
  const update=(key:keyof AppState['portfolio'],value:string)=>setState({...state,portfolio:{...state.portfolio,[key]:value}})
  const download=()=>{const html=`<!doctype html><html><head><title>${state.userName} Portfolio</title></head><body><h1>${state.userName}</h1><p>${state.portfolio.intro}</p><h2>Skills</h2><p>${state.portfolio.skills}</p><h2>Projects</h2><p>${state.portfolio.projects}</p><p>${state.portfolio.github}</p></body></html>`;const blob=new Blob([html],{type:'text/html'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='skillradar-portfolio.html';a.click();URL.revokeObjectURL(url);setDownloaded(true)}
  return <div className="page-wrap"><div style={{display:'flex',justifyContent:'space-between',alignItems:'end',marginBottom:20}}><div><div className="muted" style={{fontSize:12}}>Personal showcase</div><h1 className="page-title">Portfolio Builder</h1></div><button className="btn btn-primary" onClick={download}><Download size={16}/>Download HTML</button></div>{downloaded&&<div className="tag" style={{background:'#e9fbf4',color:'#16805a',marginBottom:14}}>Portfolio downloaded successfully.</div>}<div className="grid-2"><div className="card" style={{padding:22}}><h3 style={{marginTop:0}}>Portfolio information</h3><label style={{display:'grid',gap:7,fontSize:13,marginBottom:14}}>Introduction<textarea className="input" rows={4} value={state.portfolio.intro} onChange={e=>update('intro',e.target.value)}/></label><label style={{display:'grid',gap:7,fontSize:13,marginBottom:14}}>Skills<input className="input" value={state.portfolio.skills} onChange={e=>update('skills',e.target.value)}/></label><label style={{display:'grid',gap:7,fontSize:13,marginBottom:14}}>GitHub<input className="input" value={state.portfolio.github} onChange={e=>update('github',e.target.value)}/></label><label style={{display:'grid',gap:7,fontSize:13}}>Projects<textarea className="input" rows={3} value={state.portfolio.projects} onChange={e=>update('projects',e.target.value)}/></label></div><div className="card" style={{padding:28,background:'linear-gradient(135deg,#171d37,#252052)',color:'#fff',minHeight:430}}><div style={{width:68,height:68,borderRadius:'50%',display:'grid',placeItems:'center',background:'linear-gradient(135deg,#6366f1,#a78bfa)',fontSize:24,fontWeight:900}}>{state.userName[0]}</div><h2 style={{fontSize:28,margin:'18px 0 8px'}}>{state.userName}</h2><p style={{color:'#cbd5e1',lineHeight:1.7}}>{state.portfolio.intro}</p><h3 style={{margin:'24px 0 10px'}}>Skills</h3><div style={{display:'flex',flexWrap:'wrap',gap:7}}>{state.portfolio.skills.split(',').map(s=><span key={s} className="tag" style={{background:'rgba(255,255,255,.12)',color:'#e2e8f0'}}>{s.trim()}</span>)}</div><h3 style={{margin:'24px 0 10px'}}>Projects</h3><p style={{color:'#cbd5e1'}}>{state.portfolio.projects}</p><div style={{marginTop:24,color:'#a5b4fc',fontSize:13}}>{state.portfolio.github}</div></div></div></div>
}

function Settings({state,setState,theme,setTheme}:{state:AppState,setState:(v:AppState)=>void,theme:Theme,setTheme:(v:Theme)=>void}) {
  const [language,setLanguage]=useState(localStorage.getItem('skillradar-language')||'English')
  const [notifications,setNotifications]=useState(true)
  const [saved,setSaved]=useState(false)
  const save=()=>{localStorage.setItem('skillradar-language',language);setSaved(true);setTimeout(()=>setSaved(false),1800)}
  const reset=()=>{localStorage.removeItem('skillradar-state');setState(defaultState);setSaved(true)}
  return <div className="page-wrap" style={{maxWidth:850}}><div style={{marginBottom:22}}><div className="muted" style={{fontSize:12}}>Personal preferences</div><h1 className="page-title">Settings</h1></div>{saved&&<div className="tag" style={{background:'#e9fbf4',color:'#16805a',marginBottom:14,padding:'10px 12px'}}>Settings saved successfully.</div>}<div className="card" style={{padding:22,marginBottom:16}}><h3 style={{marginTop:0}}>Profile</h3><div className="grid-2"><label style={{fontSize:13}}>Display name<input className="input" style={{marginTop:7}} value={state.userName} onChange={e=>setState({...state,userName:e.target.value})}/></label><label style={{fontSize:13}}>Language<select className="input" style={{marginTop:7}} value={language} onChange={e=>setLanguage(e.target.value)}><option>English</option><option>Uzbek</option><option>Russian</option></select></label></div></div><div className="card" style={{padding:22,marginBottom:16}}><h3 style={{marginTop:0}}>Preferences</h3><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0'}}><div><b>Dark mode</b><div className="muted" style={{fontSize:12}}>Use a comfortable dark interface</div></div><button className="btn btn-secondary" onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?<Moon size={16}/>:<Sun size={16}/>}</button></div><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0',borderTop:'1px solid #edf0f5'}}><div><b>Learning notifications</b><div className="muted" style={{fontSize:12}}>Receive progress reminders</div></div><button className="btn" onClick={()=>setNotifications(!notifications)} style={{background:notifications?'#6366f1':'#e2e5ed',color:notifications?'#fff':'#697386',width:50,height:28,padding:0}}><span style={{width:20,height:20,borderRadius:'50%',background:'#fff',transform:notifications?'translateX(10px)':'translateX(-10px)',transition:'transform .2s'}}/></button></div></div><div className="card" style={{padding:22}}><h3 style={{marginTop:0}}>Data</h3><p className="muted" style={{fontSize:13}}>Reset all demo progress and portfolio content to the original sample state.</p><div style={{display:'flex',gap:8}}><button className="btn btn-primary" onClick={save}>Save settings</button><button className="btn" style={{background:'#fee2e2',color:'#b91c1c'}} onClick={reset}>Reset demo data</button></div></div></div>
}

function CareerPageNav({theme,setTheme}:{theme:Theme,setTheme:(v:Theme)=>void}) {
  return <><PublicNav theme={theme} setTheme={setTheme}/><CareerExplorer/></>
}

export default function App() {
  const [theme,setTheme]=useTheme()
  const [state,setState]=useStoredState()
  const shell=(child:ReactNode)=><AppLayout state={state} theme={theme} setTheme={setTheme}>{child}</AppLayout>
  return <Routes>
    <Route path="/" element={<Stopwatch/>}/>
    <Route path="/home" element={<Landing theme={theme} setTheme={setTheme}/>}/>
    <Route path="/login" element={<Auth mode="login"/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/forgot-password" element={<Auth mode="forgot"/>}/>
    <Route path="/careers" element={<CareerPageNav theme={theme} setTheme={setTheme}/>}/>
    <Route path="/dashboard" element={shell(<Dashboard state={state}/>)}/>
    <Route path="/careers/find" element={shell(<CareerExplorer finder/>)} />
    <Route path="/assessment" element={shell(<Assessment state={state} setState={setState}/>)} />
    <Route path="/roadmap" element={shell(<Roadmap state={state} setState={setState}/>)} />
    <Route path="/mentor" element={shell(<Mentor state={state} setState={setState}/>)} />
    <Route path="/challenges" element={shell(<Challenges state={state} setState={setState}/>)} />
    <Route path="/projects" element={shell(<Projects/>)} />
    <Route path="/analytics" element={shell(<Analytics/>)} />
    <Route path="/portfolio" element={shell(<Portfolio state={state} setState={setState}/>)} />
    <Route path="/settings" element={shell(<Settings state={state} setState={setState} theme={theme} setTheme={setTheme}/>)} />
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>
}
