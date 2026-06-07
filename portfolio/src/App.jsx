import { useState, useEffect, useRef } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500;600&family=Outfit:wght@300;400;500;600;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Outfit',sans-serif;background:#040C18;color:#E2E8F0;line-height:1.6;overflow-x:hidden}
a{text-decoration:none;color:inherit}

::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:#040C18}
::-webkit-scrollbar-thumb{background:#112240;border-radius:2px}
::-webkit-scrollbar-thumb:hover{background:#00D4FF}

@keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes glow{0%,100%{box-shadow:0 0 20px rgba(0,212,255,.15)}50%{box-shadow:0 0 50px rgba(0,212,255,.45)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes shimmerBg{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes scanline{0%{transform:translateY(-100%)}100%{transform:translateY(100vh)}}
@keyframes pulse{0%,100%{opacity:.6}50%{opacity:1}}

.fade-up{animation:fadeUp .75s ease both}
.fade-up-1{animation:fadeUp .75s .1s ease both;opacity:0}
.fade-up-2{animation:fadeUp .75s .22s ease both;opacity:0}
.fade-up-3{animation:fadeUp .75s .34s ease both;opacity:0}
.fade-up-4{animation:fadeUp .75s .46s ease both;opacity:0}
.float{animation:float 4s ease-in-out infinite}
.glow-box{animation:glow 2.8s ease-in-out infinite}
.cursor{animation:blink 1s step-end infinite}
.pulse{animation:pulse 2s ease-in-out infinite}

.grad{background:linear-gradient(135deg,#00D4FF 0%,#7C3AED 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.grad-border{background:linear-gradient(135deg,#00D4FF,#7C3AED);padding:1px;border-radius:12px}

.glass{background:rgba(4,12,24,.88);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}

.card{background:#071220;border:1px solid #112240;border-radius:12px;transition:border-color .3s,transform .3s,box-shadow .3s}
.card:hover{border-color:rgba(0,212,255,.35);transform:translateY(-4px);box-shadow:0 16px 48px rgba(0,212,255,.07)}

.section-tag{font-family:'JetBrains Mono',monospace;font-size:.7rem;letter-spacing:4px;text-transform:uppercase;color:#00D4FF;display:flex;align-items:center;gap:10px;margin-bottom:12px}
.section-tag::after{content:'';flex:1;max-width:80px;height:1px;background:rgba(0,212,255,.3)}

.pill{font-family:'JetBrains Mono',monospace;font-size:.72rem;padding:5px 12px;border-radius:20px;display:inline-block;transition:all .22s;cursor:default;border:1px solid}
.pc{background:rgba(0,212,255,.07);border-color:rgba(0,212,255,.25);color:#67E8F9}
.pc:hover{background:rgba(0,212,255,.15);box-shadow:0 0 12px rgba(0,212,255,.25)}
.pv{background:rgba(124,58,237,.1);border-color:rgba(124,58,237,.3);color:#C4B5FD}
.pv:hover{background:rgba(124,58,237,.2);box-shadow:0 0 12px rgba(124,58,237,.25)}
.pg{background:rgba(16,185,129,.08);border-color:rgba(16,185,129,.3);color:#6EE7B7}
.pg:hover{background:rgba(16,185,129,.15);box-shadow:0 0 12px rgba(16,185,129,.2)}

.btn-primary{font-family:'Outfit',sans-serif;font-weight:700;font-size:.9rem;padding:12px 26px;border-radius:8px;cursor:pointer;border:none;background:linear-gradient(135deg,#00D4FF,#7C3AED);color:#fff;transition:all .3s;position:relative;overflow:hidden}
.btn-primary::before{content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.15),transparent);transition:left .4s}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,212,255,.35)}
.btn-primary:hover::before{left:100%}
.btn-ghost{font-family:'Outfit',sans-serif;font-weight:600;font-size:.9rem;padding:12px 26px;border-radius:8px;cursor:pointer;background:transparent;color:#00D4FF;border:1px solid rgba(0,212,255,.4);transition:all .3s}
.btn-ghost:hover{background:rgba(0,212,255,.08);transform:translateY(-2px);border-color:#00D4FF;box-shadow:0 0 20px rgba(0,212,255,.15)}

.nav-link{font-family:'Outfit',sans-serif;color:#8892B0;font-size:.88rem;cursor:pointer;font-weight:500;transition:color .2s;background:none;border:none;padding:0;position:relative}
.nav-link::after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:1px;background:#00D4FF;transition:width .3s}
.nav-link:hover{color:#00D4FF}
.nav-link:hover::after{width:100%}

.inp{width:100%;background:#050F1D;border:1px solid #112240;border-radius:8px;padding:13px 16px;color:#E2E8F0;font-family:'Outfit',sans-serif;font-size:.9rem;outline:none;transition:border-color .3s,box-shadow .3s}
.inp:focus{border-color:#00D4FF;box-shadow:0 0 0 3px rgba(0,212,255,.08)}
.inp::placeholder{color:#2D4A6A}

.soc-link{display:flex;align-items:center;gap:9px;font-family:'JetBrains Mono',monospace;font-size:.77rem;color:#8892B0;padding:9px 15px;border:1px solid #112240;border-radius:8px;background:#071220;transition:all .22s}
.soc-link:hover{border-color:rgba(0,212,255,.5);color:#00D4FF;background:rgba(0,212,255,.05)}

.wrap{max-width:1080px;margin:0 auto;padding:0 28px}
.sec{padding:88px 0}

.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:60px;align-items:center;width:100%}
.about-grid{display:grid;grid-template-columns:220px 1fr;gap:60px;align-items:start}
.sk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:22px}
.cp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.stat-row{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;text-align:center}
.act-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}

@media(max-width:860px){
  .hero-grid{grid-template-columns:1fr}
  .hero-term{display:none}
  .about-grid{grid-template-columns:1fr}
  .cp-grid{grid-template-columns:1fr}
  .stat-row{grid-template-columns:1fr;gap:12px}
  .form-row{grid-template-columns:1fr}
  .wrap{padding:0 18px}
  .sec{padding:64px 0}
}

.dot{width:7px;height:7px;border-radius:50%;display:inline-block}
.code-bg{background:#050F1D;font-family:'JetBrains Mono',monospace;font-size:.77rem;line-height:2;padding:22px 26px}
.line-num{color:#1E3A5A;margin-right:16px;font-size:.7rem;user-select:none}

.cp-card{display:block;background:#071220;border:1px solid #112240;border-radius:12px;padding:28px;transition:all .3s;position:relative;overflow:hidden}
.cp-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--c);transform:scaleX(0);transform-origin:left;transition:transform .4s}
.cp-card:hover{transform:translateY(-5px);border-color:var(--c-faded)}
.cp-card:hover::before{transform:scaleX(1)}

.stat-num{font-family:'Syne',sans-serif;font-size:1.9rem;font-weight:800}
.footer-line{height:1px;background:linear-gradient(to right,transparent,#112240,transparent)}

.currently-box{padding:18px 22px;background:#050F1D;border:1px solid #112240;border-radius:10px;border-left:3px solid #00D4FF;margin-top:26px}
`;

const ROLES = [
  "Competitive Programmer",
  "CS Student @ IIIT Kota",
  "DSA Enthusiast",
  "Backend Dev-in-Progress",
];

const SOCIALS = [
  { emoji: "🐙", label: "GitHub",     url: "https://github.com/arpit20k" },
  { emoji: "⚡", label: "LeetCode",   url: "https://leetcode.com/u/arpitk20" },
  { emoji: "🏆", label: "Codeforces", url: "https://codeforces.com/profile/arpit20k" },
  { emoji: "🍴", label: "CodeChef",   url: "https://codechef.com/users/arpit20k" },
];

const PLATFORMS = [
  { name: "LeetCode",   handle: "arpitk20",  url: "https://leetcode.com/u/arpitk20",              emoji: "⚡", color: "#FFA116", faded: "rgba(255,161,22,.3)",    stat: "300+ Problems Solved",        badge: "Weekly & Biweekly Contests" },
  { name: "Codeforces", handle: "arpit20k",  url: "https://codeforces.com/profile/arpit20k",      emoji: "🏆", color: "#3B9FE4", faded: "rgba(59,159,228,.3)",   stat: "Div. 2 Regular Participant",  badge: "Graph + DP Specialist" },
  { name: "CodeChef",   handle: "arpit20k",  url: "https://codechef.com/users/arpit20k",          emoji: "🍴", color: "#D97706", faded: "rgba(217,119,6,.3)",    stat: "Long Challenge Competitor",   badge: "Multi-platform Coder" },
];

const SKILLS = [
  { cat: "Languages",    items: ["C++", "Java", "JavaScript", "HTML", "CSS"],                                  type: "pc" },
  { cat: "DSA Topics",   items: ["Arrays", "Linked Lists", "Trees", "Graphs", "DP", "Greedy", "Backtracking", "Segment Trees", "BIT/Fenwick"], type: "pv" },
  { cat: "Algorithms",   items: ["Dijkstra", "Floyd-Warshall", "BFS / DFS", "Binary Search", "KMP"],          type: "pv" },
  { cat: "Web Dev",      items: ["HTML5", "CSS3", "ES6+", "REST APIs", "Responsive Design"],                  type: "pc" },
  { cat: "Database",     items: ["SQL", "ER Modeling", "Normalization", "ACID Properties"],                    type: "pg" },
  { cat: "Dev Tools",    items: ["Git", "GitHub", "VS Code", "Linux / Bash", "CLI"],                          type: "pg" },
];

const COURSES = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Database Management Systems",
  "Operating Systems",
  "Computer Networks",
  "Discrete Mathematics",
];

const ACTIVITIES = [
  { emoji: "👨‍🏫", title: "Peer Mentoring",    desc: "Actively guides junior students on DSA concepts and competitive programming strategies." },
  { emoji: "📚", title: "Self-Learning",      desc: "Explores advanced topics via MIT OCW, Coursera & YouTube technical channels." },
  { emoji: "💻", title: "Hackathons & Contests", desc: "Participates in intra-college hackathons, coding contests, and tech seminars." },
  { emoji: "🗺️", title: "Structured Roadmap", desc: "Follows a self-built CS fundamentals + industry tech learning plan." },
];

function useTypewriter(texts, speed = 85) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      const full = texts[idx];
      if (!del) {
        const next = full.slice(0, text.length + 1);
        setText(next);
        if (next === full) setTimeout(() => setDel(true), 2000);
      } else {
        const next = full.slice(0, text.length - 1);
        setText(next);
        if (!next) { setDel(false); setIdx(i => (i + 1) % texts.length); }
      }
    }, del ? 42 : speed);
    return () => clearTimeout(t);
  }, [text, del, idx, texts, speed]);
  return text;
}

export default function Portfolio() {
  const role = useTypewriter(ROLES);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleSend = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setStatus("sending");
    try {
      // ── Connect to Node.js backend ──
      // const res = await fetch("http://localhost:5000/api/contact", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(form),
      // });
      // if (!res.ok) throw new Error("Failed");
      await new Promise(r => setTimeout(r, 1500)); // remove this line in production
      setStatus("done");
      setTimeout(() => { setStatus("idle"); setForm({ name: "", email: "", message: "" }); }, 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const navBg = navScrolled
    ? "rgba(4,12,24,.96)"
    : "rgba(4,12,24,.6)";

  return (
    <div style={{ background: "#040C18", minHeight: "100vh", color: "#E2E8F0" }}>
      <style>{CSS}</style>

      {/* ─── NAVBAR ─── */}
      <nav className="glass" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        borderBottom: navScrolled ? "1px solid #112240" : "1px solid transparent",
        background: navBg, transition: "all .3s",
      }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 28px" }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#00D4FF", fontWeight: 600, fontSize: "1rem", letterSpacing: 1 }}>
            {"<AK />"}
          </span>
          <div style={{ display: "flex", gap: 30 }}>
            {[["About","about"],["Skills","skills"],["CP","cp"],["Education","education"],["Contact","contact"]].map(([l,id]) => (
              <button key={id} className="nav-link" onClick={() => scrollTo(id)}>{l}</button>
            ))}
          </div>
          <a href="mailto:arpit20k@gmail.com" className="btn-ghost" style={{ padding: "8px 18px", fontSize: ".82rem" }}>
            Say Hello
          </a>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 76,
        background: "radial-gradient(ellipse 55% 50% at 8% 60%,rgba(0,212,255,.04) 0%,transparent 72%),radial-gradient(ellipse 50% 40% at 92% 25%,rgba(124,58,237,.06) 0%,transparent 68%),#040C18"
      }}>
        <div className="wrap" style={{ width: "100%" }}>
          <div className="hero-grid">
            {/* TEXT */}
            <div>
              <div className="section-tag fade-up-1" style={{ marginBottom: 14 }}>
                <span style={{ color: "#00D4FF" }}>01</span> Hello, World 👋
              </div>
              <h1 className="fade-up-2" style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2.3rem,4.8vw,4rem)", fontWeight: 800, lineHeight: 1.08, marginBottom: 20 }}>
                I'm <span className="grad">Arpit Kumar</span>
              </h1>
              <div className="fade-up-3" style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 24, minHeight: 32 }}>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#00D4FF", fontSize: "1rem" }}>{role}</span>
                <span className="cursor" style={{ color: "#00D4FF", fontFamily: "'JetBrains Mono',monospace", fontSize: "1rem" }}>|</span>
              </div>
              <p className="fade-up-4" style={{ color: "#8892B0", fontSize: "1rem", lineHeight: 1.8, marginBottom: 34, maxWidth: 510 }}>
                2nd year <strong style={{ color: "#CCD6F6" }}>Computer Science</strong> student at IIIT Kota, wired on algorithms. Solved <strong style={{ color: "#00D4FF" }}>300+ competitive programming problems</strong> across LeetCode, Codeforces, and CodeChef. I love the art of turning hard problems into clean solutions.
              </p>
              <div className="fade-up-4" style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 50 }}>
                <button className="btn-primary" onClick={() => scrollTo("contact")}>Get In Touch →</button>
                <a href="https://github.com/arpit20k" target="_blank" rel="noopener noreferrer">
                  <button className="btn-ghost">View GitHub</button>
                </a>
              </div>
              <div className="fade-up-4" style={{ display: "flex", gap: 40 }}>
                {[["300+","Problems Solved"],["3","CP Platforms"],["2026","Grad Year"]].map(([n,l]) => (
                  <div key={l}>
                    <div className="grad" style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.8rem", fontWeight:800 }}>{n}</div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", color:"#2D4A6A", fontSize:".68rem", marginTop:3 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* TERMINAL */}
            <div className="hero-term float glow-box card" style={{ overflow: "hidden", borderRadius: 14, flexShrink: 0 }}>
              <div style={{ background: "#050F1D", padding: "12px 16px", display: "flex", alignItems: "center", gap: 7, borderBottom: "1px solid #112240" }}>
                <span className="dot" style={{ background: "#FF5F57" }} />
                <span className="dot" style={{ background: "#FFBD2E" }} />
                <span className="dot" style={{ background: "#28CA41" }} />
                <span style={{ fontFamily:"'JetBrains Mono',monospace", color:"#2D4A6A", fontSize:".7rem", marginLeft:10 }}>arpit@iiit-kota ~ arpit.cpp</span>
              </div>
              <div className="code-bg">
                {[
                  [<><span style={{color:"#7C3AED"}}>#include</span> <span style={{color:"#10B981"}}>&lt;bits/stdc++.h&gt;</span></>],
                  [<><span style={{color:"#7C3AED"}}>using namespace</span> <span style={{color:"#FCD34D"}}>std</span>;</>],
                  [""],
                  [<><span style={{color:"#60A5FA"}}>class</span> <span style={{color:"#FCD34D"}}>Developer</span> {"{"}</>],
                  [<><span style={{color:"#1E3A5A"}}>{"  // IIIT Kota · CSE · Class of 2028"}</span></>],
                  [<><span style={{paddingLeft:18}}><span style={{color:"#7C3AED"}}>string</span> <span style={{color:"#00D4FF"}}>name</span> = <span style={{color:"#10B981"}}>"Arpit Kumar"</span>;</span></>],
                  [<><span style={{paddingLeft:18}}><span style={{color:"#7C3AED"}}>int</span> <span style={{color:"#00D4FF"}}>solved</span> = <span style={{color:"#F472B6"}}>300</span>;</span></>],
                  [<><span style={{paddingLeft:18}}><span style={{color:"#7C3AED"}}>string</span> <span style={{color:"#00D4FF"}}>focus</span> = <span style={{color:"#10B981"}}>"Algorithms"</span>;</span></>],
                  [<><span style={{paddingLeft:18}}><span style={{color:"#7C3AED"}}>bool</span> <span style={{color:"#00D4FF"}}>openToWork</span> = <span style={{color:"#F472B6"}}>true</span>;</span></>],
                  [<span>{"}"}</span>],
                  [""],
                  [<><span style={{color:"#60A5FA"}}>int</span> <span style={{color:"#FCD34D"}}>main</span>() {"{"}</>],
                  [<><span style={{paddingLeft:18}}><span style={{color:"#1E3A5A"}}>{"// learning && building..."}</span></span></>],
                  [<><span style={{paddingLeft:18}}><span style={{color:"#00D4FF"}}>solve</span>(<span style={{color:"#FCD34D"}}>problems</span>++);</span></>],
                  [<><span style={{paddingLeft:18}}><span style={{color:"#7C3AED"}}>return</span> <span style={{color:"#F472B6"}}>0</span>;</span></>],
                  [<span>{"}"}</span>],
                ].map((line, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "baseline" }}>
                    <span className="line-num">{String(i + 1).padStart(2, "0")}</span>
                    <span>{line[0] || ""}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div style={{ textAlign: "center", marginTop: 64 }}>
            <div className="pulse" style={{ fontFamily: "'JetBrains Mono',monospace", color: "#2D4A6A", fontSize: ".7rem", letterSpacing: 2, cursor: "pointer" }}
              onClick={() => scrollTo("about")}>
              ↓ scroll
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="sec">
        <div className="wrap">
          <div className="section-tag"><span>02</span> About Me</div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"2.3rem", fontWeight:700, marginBottom:48 }}>
            Who Am I?
          </h2>
          <div className="about-grid">
            {/* LEFT */}
            <div>
              <div style={{ width:190, height:190, borderRadius:20, background:"linear-gradient(135deg,#00D4FF,#7C3AED)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontSize:"3.4rem", fontWeight:800, color:"white", marginBottom:28, boxShadow:"0 24px 64px rgba(0,212,255,.22)" }}>
                AK
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
                {SOCIALS.map(s => (
                  <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="soc-link">
                    {s.emoji} {s.label} <span style={{ marginLeft:"auto", color:"#2D4A6A" }}>↗</span>
                  </a>
                ))}
              </div>
            </div>
            {/* RIGHT */}
            <div>
              <p style={{ color:"#8892B0", fontSize:"1.03rem", lineHeight:1.85, marginBottom:18 }}>
                Hey! I'm Arpit — a Computer Science Engineering student at the{" "}
                <strong style={{ color:"#CCD6F6" }}>Indian Institute of Information Technology, Kota</strong>{" "}
                (Class of 2028). I'm deeply passionate about algorithmic problem-solving, competitive programming, and crafting clean, efficient software.
              </p>
              <p style={{ color:"#8892B0", fontSize:"1.03rem", lineHeight:1.85, marginBottom:18 }}>
                My daily grind is competitive programming — I've crossed{" "}
                <strong style={{ color:"#00D4FF" }}>300+ problems</strong> across LeetCode, Codeforces, and CodeChef, competing in Div. 2 rounds and weekly contests. My expertise spans advanced graph algorithms (Dijkstra, Floyd-Warshall), Segment Trees, Fenwick Trees, and DP optimizations.
              </p>
              <p style={{ color:"#8892B0", fontSize:"1.03rem", lineHeight:1.85, marginBottom:4 }}>
                Beyond CP, I actively build full-stack skills with JavaScript/Node.js, mentor junior peers on DSA, and follow a structured roadmap covering system design and modern software engineering. I approach every project like a problem on a judge — with correctness, efficiency, and clarity.
              </p>
              <div className="currently-box">
                <p style={{ fontFamily:"'JetBrains Mono',monospace", color:"#2D4A6A", fontSize:".72rem", marginBottom:6 }}>{"// currently building"}</p>
                <p style={{ color:"#CCD6F6", fontWeight:500, fontSize:".95rem" }}>CP Mastery · Full-Stack Development · System Design Fundamentals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SKILLS ─── */}
      <section id="skills" className="sec" style={{ background:"radial-gradient(ellipse 80% 35% at 50% 50%,rgba(0,212,255,.02) 0%,transparent 70%)" }}>
        <div className="wrap">
          <div className="section-tag"><span>03</span> Technical Skills</div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"2.3rem", fontWeight:700, marginBottom:48 }}>
            My Arsenal
          </h2>
          <div className="sk-grid">
            {SKILLS.map(s => (
              <div key={s.cat} className="card" style={{ padding:26 }}>
                <h3 style={{ fontFamily:"'JetBrains Mono',monospace", color: s.type==="pv"?"#C4B5FD": s.type==="pg"?"#6EE7B7":"#67E8F9", fontSize:".8rem", marginBottom:16, fontWeight:500 }}>
                  {"<"}{s.cat}{" />"}
                </h3>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {s.items.map(i => <span key={i} className={`pill ${s.type}`}>{i}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMPETITIVE PROGRAMMING ─── */}
      <section id="cp" className="sec">
        <div className="wrap">
          <div className="section-tag"><span>04</span> Competitive Programming</div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"2.3rem", fontWeight:700, marginBottom:14 }}>
            Battle Arenas
          </h2>
          <p style={{ color:"#8892B0", marginBottom:44, maxWidth:560, fontSize:".98rem" }}>
            Consistently grinding Medium–Hard problems in algorithms, graphs, trees, and dynamic programming across all major platforms.
          </p>

          <div className="cp-grid" style={{ marginBottom:26 }}>
            {PLATFORMS.map(p => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                className="cp-card" style={{ "--c":p.color, "--c-faded":p.faded }}>
                <div style={{ fontSize:"2rem", marginBottom:16 }}>{p.emoji}</div>
                <h3 style={{ fontFamily:"'Syne',sans-serif", color:p.color, fontSize:"1.15rem", fontWeight:700, marginBottom:8 }}>{p.name}</h3>
                <p style={{ fontFamily:"'JetBrains Mono',monospace", color:"#CCD6F6", fontSize:".8rem", marginBottom:6 }}>{p.stat}</p>
                <p style={{ color:"#8892B0", fontSize:".8rem", marginBottom:16 }}>{p.badge}</p>
                <p style={{ fontFamily:"'JetBrains Mono',monospace", color:"#2D4A6A", fontSize:".7rem" }}>@{p.handle} ↗</p>
              </a>
            ))}
          </div>

          {/* Stats banner */}
          <div className="card" style={{ padding:"30px 40px" }}>
            <div className="stat-row">
              {[["300+","Problems Solved","across all platforms"],["Div. 2","Codeforces Rounds","regular participant"],["Med–Hard","Focus Level","consistent challenge"]].map(([n,t,s]) => (
                <div key={t} style={{ padding:"0 16px" }}>
                  <div className="grad stat-num">{n}</div>
                  <div style={{ color:"#CCD6F6", fontWeight:600, fontSize:".9rem", marginTop:6 }}>{t}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", color:"#2D4A6A", fontSize:".68rem", marginTop:4 }}>{s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── EDUCATION ─── */}
      <section id="education" className="sec" style={{ background:"radial-gradient(ellipse 55% 40% at 88% 50%,rgba(124,58,237,.05) 0%,transparent 68%)" }}>
        <div className="wrap">
          <div className="section-tag"><span>05</span> Education</div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"2.3rem", fontWeight:700, marginBottom:48 }}>
            Academic Journey
          </h2>

          {/* College card */}
          <div className="card" style={{ padding:"36px 40px", marginBottom:36, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"linear-gradient(to right,#00D4FF,#7C3AED)" }} />
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:16, marginBottom:32 }}>
              <div>
                <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.35rem", fontWeight:700, marginBottom:7 }}>
                  Indian Institute of Information Technology, Kota
                </h3>
                <p style={{ color:"#00D4FF", fontWeight:600, marginBottom:6, fontSize:".98rem" }}>
                  B.Tech — Computer Science &amp; Engineering
                </p>
                <p style={{ fontFamily:"'JetBrains Mono',monospace", color:"#2D4A6A", fontSize:".77rem" }}>
                  2nd Year &nbsp;·&nbsp; Expected Graduation: May 2028
                </p>
              </div>
              <span className="pill pc" style={{ padding:"7px 18px", alignSelf:"flex-start" }}>2024 – 2028</span>
            </div>
            <p style={{ fontFamily:"'JetBrains Mono',monospace", color:"#2D4A6A", fontSize:".7rem", letterSpacing:2, marginBottom:16 }}>
              RELEVANT COURSEWORK
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
              {COURSES.map(c => <span key={c} className="pill pv">{c}</span>)}
            </div>
          </div>

          <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.35rem", fontWeight:700, marginBottom:24 }}>
            Extracurricular Activities
          </h3>
          <div className="act-grid">
            {ACTIVITIES.map(a => (
              <div key={a.title} className="card" style={{ padding:26 }}>
                <div style={{ fontSize:"2rem", marginBottom:14 }}>{a.emoji}</div>
                <h4 style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"1rem", marginBottom:10, color:"#CCD6F6" }}>{a.title}</h4>
                <p style={{ color:"#8892B0", fontSize:".83rem", lineHeight:1.65 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="sec">
        <div className="wrap" style={{ maxWidth:700 }}>
          <div className="section-tag"><span>06</span> Get In Touch</div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"2.3rem", fontWeight:700, marginBottom:14 }}>
            Let's Build Together
          </h2>
          <p style={{ color:"#8892B0", marginBottom:48, lineHeight:1.8, fontSize:".98rem" }}>
            Open to internships, project collaborations, and opportunities. Whether you want to discuss algorithms, build something cool together, or just say hi — my inbox is always open.
          </p>

          {status === "done" ? (
            <div className="card" style={{ padding:70, textAlign:"center" }}>
              <div style={{ fontSize:"3.5rem", marginBottom:18 }}>✅</div>
              <h3 style={{ fontFamily:"'Syne',sans-serif", color:"#00D4FF", fontSize:"1.4rem", marginBottom:10 }}>Message Received!</h3>
              <p style={{ color:"#8892B0" }}>I'll reply to you at <strong style={{ color:"#CCD6F6" }}>arpit20k@gmail.com</strong> soon!</p>
            </div>
          ) : (
            <div className="card" style={{ padding:36 }}>
              <div className="form-row">
                {[["Name","name","text","Your Name"],["Email","email","email","you@example.com"]].map(([lbl,key,type,ph]) => (
                  <div key={key}>
                    <label style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:".72rem", color:"#2D4A6A", display:"block", marginBottom:9, letterSpacing:1 }}>{lbl.toUpperCase()}</label>
                    <input className="inp" type={type} placeholder={ph} value={form[key]} onChange={e => setForm(p => ({...p,[key]:e.target.value}))} />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom:24 }}>
                <label style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:".72rem", color:"#2D4A6A", display:"block", marginBottom:9, letterSpacing:1 }}>MESSAGE</label>
                <textarea className="inp" rows={5} placeholder="Tell me about your project or opportunity..." value={form.message} onChange={e => setForm(p => ({...p,message:e.target.value}))} style={{ resize:"vertical" }} />
              </div>
              {status === "error" && (
                <p style={{ fontFamily:"'JetBrains Mono',monospace", color:"#EF4444", fontSize:".78rem", marginBottom:14 }}>
                  Something went wrong. Please email directly.
                </p>
              )}
              <button className="btn-primary" onClick={handleSend} style={{ width:"100%", opacity:status==="sending"?.65:1, fontSize:"1rem" }}>
                {status === "sending" ? "Sending..." : "Send Message →"}
              </button>
              <p style={{ fontFamily:"'JetBrains Mono',monospace", color:"#2D4A6A", fontSize:".7rem", textAlign:"center", marginTop:18 }}>
                Or email directly:{" "}
                <a href="mailto:arpit20k@gmail.com" style={{ color:"#00D4FF" }}>arpit20k@gmail.com</a>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer>
        <div className="footer-line" />
        <div style={{ padding:"38px 28px", textAlign:"center" }}>
          <div style={{ display:"flex", justifyContent:"center", gap:20, marginBottom:18, flexWrap:"wrap" }}>
            {SOCIALS.map(s => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                style={{ fontFamily:"'JetBrains Mono',monospace", color:"#2D4A6A", fontSize:".75rem", transition:"color .2s" }}
                onMouseEnter={e => e.target.style.color="#00D4FF"}
                onMouseLeave={e => e.target.style.color="#2D4A6A"}>
                {s.emoji} {s.label}
              </a>
            ))}
          </div>
          <p style={{ fontFamily:"'JetBrains Mono',monospace", color:"#112240", fontSize:".75rem" }}>
            Designed &amp; built by <span style={{ color:"#00D4FF" }}>Arpit Kumar</span>
            &nbsp;·&nbsp;
            <a href="mailto:arpit20k@gmail.com" style={{ color:"#1E3A5A" }}>arpit20k@gmail.com</a>
          </p>
          <p style={{ fontFamily:"'JetBrains Mono',monospace", color:"#0A1E36", fontSize:".68rem", marginTop:7 }}>
            {"// made with ❤️ & lots of competitive programming"}
          </p>
        </div>
      </footer>
    </div>
  );
}
