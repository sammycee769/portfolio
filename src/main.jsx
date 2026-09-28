import React, {useEffect, useState} from "react";
import {createRoot} from "react-dom/client";
import {ArrowUpRight, Mail, Menu, X, Terminal, Database, Layers, Code2, Server} from "lucide-react";
import "./styles.css";

const projects = [
  [
    'CodexHotel Management System',
    'systems/codex-hotel',
    'Full hotel management system: role-based access for Admin, Receptionist and Guest, festive-period pricing via a dedicated PricingService, and a scheduler that auto-completes expired reservations.',
    ['Spring Boot', 'React', 'MongoDB', '@Scheduled'],
    'https://codex-hotel.vercel.app'
  ],

  [
    'FoodDash API',
    'apis/food-dash',
    'Food ordering & delivery API in Go. WebSocket-based live order tracking, goroutines and channels for concurrent request handling, JWT auth throughout.',
    ['Golang', 'Gin', 'GORM', 'WebSockets'],
    'https://food-dash-app.vercel.app'
  ],

    [
    'Shop-Go E-Commerce Platform',
    'systems/shop-go',
    'Responsive e-commerce platform with product browsing, category filtering, search, product details, persistent shopping cart, authentication interfaces, and external REST API integration.',
    ['React', 'Fake Store API', 'REST API'],
    'https://shop-go-app.vercel.app'
  ],

  [
    'Topstar Schools',
    'systems/topstar-schools',
    'Full-stack school management platform — student registration & auth, complaint/report submission, and an interactive dashboard UI.',
    ['React', 'REST API', 'Auth'],
    'https://topstar-schools.vercel.app'
  ],

  [
    'Campus Haven',
    'systems/campus-haven',
    'Student lifestyle platform with a resource hub and interactive dashboard. Built the reusable component layer used across the app during my internship at Enoverlab.',
    ['React', 'Tailwind CSS'],
    'https://campus-haven-app.vercel.app'
  ],

  [
    'Budget Management API',
    'apis/budget-mgmt',
    'Spring Boot + Spring Security API for budgets, expenses and categories, built idempotent by design with layered Controller / Service / Repository architecture.',
    ['Spring Boot', 'Spring Security'],
    null
  ],

  [
    'Expense Tracker API',
    'apis/expense-tracker',
    'Flask API with JWT auth, full CRUD for expenses, category-based filtering and reporting — documented and tested end to end in Postman.',
    ['Flask', 'JWT', 'Postman'],
    null
  ],

  [
    'Student Management System API',
    'apis/student-mgmt',
    'Async FastAPI backend for students, courses and enrollments, with request validation handled through Pydantic schemas.',
    ['FastAPI', 'Pydantic', 'async'],
    null
  ],

];
const nav = [
  ["profile","profile.json"],["index","index/"],["about","about.md"],["projects","projects/"],["contact","contact.sh"]
];

function useActiveSection() {
  const [active,setActive] = useState("profile");
  useEffect(() => {
    const els = nav.map(([id])=>document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(entries=>{
      const visible = entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
      if(visible[0]) setActive(visible[0].target.id);
    }, {rootMargin:"-38% 0px -48% 0px", threshold:[.05,.2,.5,.8]});
    els.forEach(e=>observer.observe(e));
    return ()=>observer.disconnect();
  },[]);
  return active;
}

function App(){
  const active = useActiveSection();
  const [mobileOpen,setMobileOpen] = useState(false);
  const [copied,setCopied] = useState(false);

  const copyEmail = async()=>{
    await navigator.clipboard?.writeText("christiansamueldev@gmail.com");
    setCopied(true); setTimeout(()=>setCopied(false),1600);
  };

  return <div>
    <header className="nav">
      <a className="brand" href="#profile"><span className="status"></span>christian<span>.</span>samuel</a>
      <nav className="desktop-nav">
        {nav.map(([id,label])=><a key={id} className={active===id?"active":""} href={"#"+id}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="mailto:christiansamueldev@gmail.com">say_hi()</a>
      <button className="menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
    </header>

    {mobileOpen && <div className="mobile-nav">{nav.map(([id,label])=><a key={id} href={"#"+id} onClick={()=>setMobileOpen(false)}>{label}</a>)}</div>}

    <main>
      <section id="profile" className="hero">
        <div className="noise"></div><div className="grid-bg"></div>
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <div className="eyebrow"><b>~/</b>portfolio <i>— 2026 edition</i></div>
            <h1>CHRISTIAN</h1>
            <h2>Samuel</h2>
            <div className="role-lines">
              <div><b>//</b> software engineer — backend-leaning</div>
              <div><b>//</b> java · go · python · react · spring boot</div>
              <div><b>//</b> based in Lagos, Nigeria</div>
            </div>
            <p className="lead">I build scalable web systems and the APIs that hold them together — with a strong focus on backend architecture, clean interfaces, data integrity and the edge cases that make production software reliable.</p>
            <div className="socials">
              <a href="https://github.com/sammycee769" target="_blank"><Code2/> sammycee769</a>
              <a href="https://linkedin.com/in/christian-samuel-344b2129b" target="_blank"><Layers/> christian-samuel</a>
              <button onClick={copyEmail}><Mail/> {copied?"copied!":"email"}</button>
            </div>
          </div>

          <div className="terminal-wrap reveal">
            <div className="terminal-rail"><span><Layers/></span><span><Server/></span><span><Terminal/></span><span><Database/></span></div>
            <div className="terminal marquee">
              <div className="window-bar"><div className="dots"><i/><i/><i/></div><span>request.http</span><b>200 OK · 41ms</b></div>
              <div className="terminal-body">
                <div><strong>GET</strong> /api/v1/profile <em>HTTP/1.1</em></div>
                <div className="muted">Authorization: Bearer •••• &nbsp; Accept: application/json</div>
                <pre>{`{
  "name": "Christian Samuel",
  "role": "Software Engineer",
  "location": "Lagos, NG",
  "background": "Biochemistry -> SWE",
  "stack": ["Java", "Go", "Python", "React"],
  "available": true
}`}</pre>
              </div>
              <div className="floating-card">
                <div><span>Request</span><span className="muted">●</span></div>
                <div className="request"><b>GET</b><code>/api/v1/profile</code></div>
                <div className="meter"><span>Timeout <b>300ms</b></span><i><em/></i></div>
                <div className="meter"><span>Retries <b>2</b></span><i><em/></i></div>
                <button>Send ↵</button>
              </div>
            </div>
          </div>
        </div>
        <div className="container facts">
          <div><small>role</small><b>Software Eng. Trainee</b></div>
          <div><small>currently</small><b>Semicolon Africa</b></div>
          <div><small>stack</small><b>Java · Go · Python</b></div>
          <div><small>status</small><b className="available">● Open to work</b></div>
        </div>
      </section>

      <section id="index" className="index-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="kicker">// index</span><h2>What's <i>Inside</i></h2></div>
            <p>Three ways the same skill set shows up — full systems, the APIs underneath them, and the interfaces on top.</p>
          </div>
          <div className="index-grid">
            <IndexCard icon={<Layers/>} label="systems/" title="Full-Stack Systems" text="Layered apps end to end — API, persistence, authentication and the UI on top." tags={["CodexHotel","Topstar Schools","Campus Haven"]}/>
            <IndexCard icon={<Server/>} label="apis/" title="APIs & Real-Time" text="Concurrent request handling, sockets, JWT auth and service-oriented backend design." tags={["FoodDash","Budget API","Expense Tracker"]}/>
            <IndexCard icon={<Code2/>} label="frontend/" title="Frontend Apps" text="Component-driven React interfaces built to be reused, maintained and connected to real APIs." tags={["Topstar UI","Campus Haven UI"]}/>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container about-grid">
          <div>
            <div className="section-heading simple"><div><span className="kicker">// about</span><h2>ABOUT</h2><h3>me</h3></div></div>
            <p className="about-lead">I'm Christian, a software engineer working across the stack from Lagos, Nigeria. My degree is in biochemistry, not computer science — lab work trained me to be suspicious of assumptions and careful with edge cases, and that carries straight into how I write software.</p>
            <div className="timeline-grid">
              <Timeline title="Experience" items={[
                ["2025 — Present","Software Eng. Trainee","Semicolon Africa"],
                ["Apr — Aug 2025","Frontend Dev Intern","Enoverlab"],
                ["2020 — 2025","Freelance Web Dev","Independent clients"]
              ]}/>
              <Timeline title="Education" items={[
                ["2019 — 2024","B.Sc. Biochemistry","University of Nigeria, Nsukka"],
                ["Jan — Jun 2025","Back-End Training","New Horizons, Lagos"],
                ["Aug — Dec 2024","Front-End Certificate","New Horizons, Lagos"]
              ]}/>
            </div>
            <Stack/>
          </div>
          <div className="code-panel marquee">
            <div className="window-bar"><div className="dots"><i/><i/><i/></div><span>PricingService.java</span><b>idempotent</b></div>
            <pre>{`@Service
public class PricingService {

  // SOLID: single reason to change
  public Price quote(Reservation r) {
    if (r.isFestivePeriod()) {
      return r.base()
        .surcharge(0.20);
    }
    return r.base();
  }
}`}</pre>
            <div className="build-card"><span>Terminal</span><b>●</b><code>$ mvn test</code><span>Tests run: <strong>42</strong>, Failures: <strong>0</strong></span><small>BUILD SUCCESS · 3.1s</small></div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-heading project-head"><div><span className="kicker">// projects</span><h2>Selected <i>Work</i></h2></div><p>Real applications and APIs across Java, Go, Python and React.</p></div>
          <div className="project-grid">{projects.map((p,i)=><Project key={p[0]} p={p} i={i}/>)}</div>
        </div>
      </section>

      <footer id="contact" className="footer">
        <div className="container">
          <div className="contact">
            <span className="kicker">// contact.sh</span>
            <h2>LET'S SHIP<br/><i>something</i></h2>
            <p>Open to backend-focused and full-stack roles. If there's a system to build, I'd like to hear about it.</p>
            <a className="email-button" href="mailto:christiansamueldev@gmail.com"><Mail/> christiansamueldev@gmail.com</a>
          </div>
          <div className="footer-bottom"><span>© 2026 Christian Samuel — Lagos, Nigeria</span><div><a href="https://github.com/sammycee769">github</a><a href="https://linkedin.com/in/christian-samuel-344b2129b">linkedin</a><a href="tel:+2347050592058">+234 705 059 2058</a></div><span>// EOF</span></div>
        </div>
      </footer>
    </main>
  </div>
}

function IndexCard({icon,label,title,text,tags}){return <a href="#projects" className="index-card"><div className="card-top"><span>{label}</span>{icon}</div><div className="card-icon">{icon}</div><h3>{title}</h3><p>{text}</p><div className="tags">{tags.map(t=><span key={t}>{t}</span>)}</div><ArrowUpRight className="card-arrow"/></a>}
function Timeline({title,items}){return <div><h4>{title}</h4><ul>{items.map(x=><li key={x[1]}><small>{x[0]}</small><b>{x[1]}</b><span>{x[2]}</span></li>)}</ul></div>}
function Stack(){const groups=[["languages",["Java","Go","Python","JavaScript"]],["backend",["Spring Boot","FastAPI","Flask","Django","Gin"]],["frontend",["React","Tailwind CSS"]],["data",["PostgreSQL","MySQL","MongoDB","SQLite"]],["infra",["Docker","Kubernetes","Terraform","AWS"]]];return <div className="stack"><h4>Stack</h4>{groups.map(g=><div className="stack-row" key={g[0]}><small>{g[0]}</small>{g[1].map(t=><span key={t}>{t}</span>)}</div>)}</div>}
function Project({p,i}){return <article className="project-card"><div className="project-top"><span>{p[1]}</span>{p[4]?<a href={p[4]} target="_blank"><ArrowUpRight/></a>:<em>private</em>}</div><div className="project-body"><div className="project-number">0{i+1}</div><h3>{p[0]}</h3><p>{p[2]}</p><div className="tags">{p[3].map(t=><span key={t}>{t}</span>)}</div>{p[4]&&<a className="visit" href={p[4]} target="_blank">View project <ArrowUpRight/></a>}</div></article>}

createRoot(document.getElementById("root")).render(<App/>);
