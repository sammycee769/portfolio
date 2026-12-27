import React, {useEffect, useState} from "react";
import {createRoot} from "react-dom/client";
import {ArrowUpRight, Download, Mail, Menu, X, Terminal, Database, Layers, Code2, Server} from "lucide-react";
import {attendanceDetails, experience, oasisDetails} from "./experience.js";
import "./styles.css";

const contactEmail = "samuelchristian769@gmail.com";

const projects = [
  [
    "Adesa HQ - Home (Staff Management & Attendance System)",
    "systems/adesa-home",
    "An internal platform for employee attendance and administration. Employees clock in and out from registered devices near the office, and administrators review attendance records and reports.",
    ["Java", "Spring Boot", "React", "PostgreSQL", "JWT", "RBAC"],
    null,
    attendanceDetails
  ],
  [
    "The Oasis Abeokuta – Website Development",
    "frontend/the-oasis-abeokuta",
    "A responsive property website with a gallery, a Coming Soon section, and early access registration for prospective customers.",
    ["Responsive design", "Form validation", "Deployment"],
    "https://theoasisabeokuta.com/",
    oasisDetails
  ],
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
    await navigator.clipboard?.writeText(contactEmail);
    setCopied(true); setTimeout(()=>setCopied(false),1600);
  };

  return <div>
    <header className="nav">
      <a className="brand" href="#profile"><span className="status"></span>christian<span>.</span>samuel</a>
      <nav className="desktop-nav">
        {nav.map(([id,label])=><a key={id} className={active===id?"active":""} href={"#"+id}>{label}</a>)}
      </nav>
      <a className="nav-cta" href={`mailto:${contactEmail}`}>say_hi()</a>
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
              <a className="cv-download" href="/cv.pdf" download="Christian_Samuel_CV.pdf">
                <Download/> Download CV
              </a>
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
  "name": "Christian Chukwunyere Samuel",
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
          <div><small>Adesa HQ</small><b>IT Officer / Software Developer</b></div>
          <div><small>DXESK · Remote</small><b>Software Engineer Intern</b></div>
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
            <IndexCard icon={<Layers/>} label="systems/" title="Full-Stack Systems" text="Layered apps end to end — API, persistence, authentication and the UI on top." tags={["Adesa HQ Home","CodexHotel","Topstar Schools"]}/>
            <IndexCard icon={<Server/>} label="apis/" title="APIs & Real-Time" text="Concurrent request handling, sockets, JWT auth and service-oriented backend design." tags={["FoodDash","Budget API","Expense Tracker"]}/>
            <IndexCard icon={<Code2/>} label="frontend/" title="Frontend Apps" text="Responsive websites and React interfaces with accessible navigation, forms, and reusable components." tags={["The Oasis Abeokuta","Campus Haven UI"]}/>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container about-grid">
          <div>
            <div className="section-heading simple"><div><span className="kicker">// about</span><h2>ABOUT</h2><h3>me</h3></div></div>
            <p className="about-lead">I'm Christian Chukwunyere Samuel, a software engineer working across the stack from Lagos, Nigeria. My biochemistry training taught me to question assumptions and check edge cases. At Adesa HQ, I support IT operations and build internal software and client websites. At DXESK, I work remotely on Java and Spring Boot applications.</p>
            <div className="timeline-grid">
              <Timeline title="Experience" items={experience}/>
              <Timeline title="Education" items={[
                ["Sep 2026","Business and Management Module","Henley Business School, University of Reading, UK"],
                ["Jan – Jun 2025","Back-End Development Training","New Horizons Computer Learning Center, Lagos"],
                ["Aug – Dec 2024","Front-End Development Certificate","New Horizons Computer Learning Center, Lagos"],
                ["2019 – 2024","B.Sc. Biochemistry","University of Nigeria, Nsukka"]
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
            <a className="email-button" href={`mailto:${contactEmail}`}><Mail/> {contactEmail}</a>
          </div>
          <div className="footer-bottom"><span>© 2026 Christian Samuel — Lagos, Nigeria</span><div><a href="https://github.com/sammycee769">github</a><a href="https://linkedin.com/in/christian-samuel-344b2129b">linkedin</a><a href="tel:+2347050592058">+234 705 059 2058</a></div><span>// EOF</span></div>
        </div>
      </footer>
    </main>
  </div>
}

function IndexCard({icon,label,title,text,tags}){return <a href="#projects" className="index-card"><div className="card-top"><span>{label}</span>{icon}</div><div className="card-icon">{icon}</div><h3>{title}</h3><p>{text}</p><div className="tags">{tags.map(t=><span key={t}>{t}</span>)}</div><ArrowUpRight className="card-arrow"/></a>}
function Details({label, items}) {
  return <details className="details">
    <summary>{label}</summary>
    <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
  </details>;
}

function Timeline({title, items}) {
  return <div>
    <h4>{title}</h4>
    <ul className="timeline">
      {items.map(([date, role, company, responsibilities]) => (
        <li key={role}>
          <small>{date}</small>
          <b>{role}</b>
          <span>{company}</span>
          {responsibilities && <Details label="Responsibilities" items={responsibilities}/>}
        </li>
      ))}
    </ul>
  </div>;
}

function Stack() {
  const groups = [
    ["languages", ["Java", "Go", "Python", "JavaScript (ES6+)"]],
    ["backend", ["Spring Boot", "FastAPI", "Flask", "Django", "Gin"]],
    ["frontend", ["React", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]],
    ["data", ["PostgreSQL", "MySQL", "MongoDB", "SQLite"]],
    ["infra", ["Docker", "Kubernetes", "Terraform", "AWS"]],
    ["tools", ["Git", "Maven", "Postman", "REST APIs", "WebSockets"]],
    ["principles", ["OOP", "SOLID", "ACID", "Idempotent APIs", "MVC", "JWT", "Responsive design"]]
  ];
  return <div className="stack">
    <h4>Stack</h4>
    {groups.map(([name, tags]) => <div className="stack-row" key={name}>
      <small>{name}</small>
      {tags.map(tag => <span key={tag}>{tag}</span>)}
    </div>)}
  </div>;
}

function Project({p, i}) {
  const [title, path, description, tags, url, details] = p;
  return <article className="project-card">
    <div className="project-top">
      <span>{path}</span>
      {url ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={title}><ArrowUpRight/></a> : <em>private</em>}
    </div>
    <div className="project-body">
      <div className="project-number">{String(i + 1).padStart(2, "0")}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      {url && <a className="visit" href={url} target="_blank" rel="noopener noreferrer">View project <ArrowUpRight/></a>}
      {details && <Details label="Project details" items={details}/>}
    </div>
  </article>;
}

createRoot(document.getElementById("root")).render(<App/>);
