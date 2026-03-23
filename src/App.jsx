import { useState, useEffect, useRef } from "react";

const DATA = {
  name: "Kranti Moon",
  title: "Full-Stack Developer",
  email: "krantimoon18@gmail.com",
  phone: "+91 9939031627",
  location: "Bhagalpur, Bihar 812001",
  github: "[github.com](https://github.com/Kranti-01)",
  linkedin: "[linkedin.com](https://linkedin.com/in/krantimoon18)",
  bio: "BTech CSE student at LPU building scalable full-stack web apps. Strong in MERN stack, DSA, and delivering real-world solutions with clean, maintainable code.",
  skills: [
    { label: "Languages", color: "#aaff00", items: ["C++", "C", "PHP", "Java", "JavaScript"] },
    { label: "Frameworks", color: "#00ffe0", items: ["React.js", "Node.js", "Express.js", "HTML5", "CSS3", "Tailwind CSS"] },
    { label: "Tools", color: "#ff6b6b", items: ["Git", "GitHub", "VS Code", "Ubuntu", "Firebase"] },
    { label: "Databases", color: "#c084fc", items: ["MongoDB", "MySQL", "SQL"] },
    { label: "Domain", color: "#fb923c", items: ["DSA", "Problem Solving", "Database Design", "Frontend Dev", "Backend Dev"] },
    { label: "Soft Skills", color: "#f472b6", items: ["Leadership", "Teamwork", "Communication", "Adaptability"] },
  ],
  projects: [
    {
      num: "01", title: "IPAssist Hub", period: "Nov 2025 – Dec 2025",
      tech: ["React", "Node.js", "MongoDB", "Firebase", "Express.js", "Tailwind CSS"],
      github: "[github.com](https://github.com/Kranti-01/ipfc)", color: "#aaff00", featured: true,
      desc: "Full-stack IPFC management system to digitize and streamline intellectual property application processes.",
      points: [
        "Role-based authentication, secure submission, admin review workflows & real-time live chat",
        "Application tracking, user management, protected APIs improving operational efficiency",
      ],
    },
    {
      num: "02", title: "Energy-Efficient Task Scheduler", period: "Feb 2025 – Apr 2025",
      tech: ["Python3", "Algorithms", "OS Scheduling", "Gantt Chart"],
      github: "[github.com](https://github.com/Kranti-01/energy_efficient.1)", color: "#00ffe0", featured: false,
      desc: "Energy-optimized CPU task scheduling simulator using priority-based scheduling and DVFS.",
      points: [
        "Multicore scheduler with real-time Gantt chart visualization for task execution and core allocation",
        "Improved simulated CPU utilization demonstrating OS scheduling and performance–energy trade-offs",
      ],
    },
    {
      num: "03", title: "Mobile Buying Experience", period: "Jan 2025 – Mar 2025",
      tech: ["HTML5", "TailwindCSS", "PHP", "MySQL"],
      github: "[github.com](https://github.com/Kranti-01/Mobile-Buying-Experience)", color: "#c084fc", featured: false,
      desc: "Online mobile shopping app — browse, compare and purchase smartphones securely.",
      points: [
        "Secure user authentication and smooth buying experience with reliable data handling",
        "Account creation, mobile product exploration, and complete online purchase flow",
      ],
    },
  ],
  education: [
    { inst: "Lovely Professional University", degree: "BTech – Computer Science & Engineering", period: "2023 – 2027", loc: "Phagwara, Punjab", score: "CGPA: 6.7", current: true, color: "#aaff00" },
    { inst: "Carmel School Bhagalpur", degree: "12th — Intermediate", period: "2021 – 2022", loc: "Bhagalpur, Bihar", score: "74.6%", current: false, color: "#00ffe0" },
    { inst: "Carmel School Bhagalpur", degree: "10th — Matriculation", period: "2019 – 2020", loc: "Bhagalpur, Bihar", score: "77.33%", current: false, color: "#c084fc" },
  ],
  training: {
    title: "DSA with Java", org: "W3grads", period: "Jun 2025 – Jul 2025",
    points: [
      "Improved coding efficiency 30% through optimized implementations & core Java concepts (OOP, STL)",
      "Mastered Arrays, Linked Lists, Stacks, Queues, Trees, Graphs & Hashing",
      "Sorting, Searching, Recursion, Backtracking, Greedy algorithms",
    ],
  },
  certs: [
    { title: "Frontend Developer (React)", org: "HackerRank", date: "Dec 2025", color: "#00ffe0", icon: "⚛", link: "/Hackerrank.png" },
    { title: "Cloud Computing", org: "NPTEL (IIT)", date: "Apr 2025", color: "#aaff00", icon: "☁", link: "/nptel.jpg" },
    { title: "Build Generative AI Apps with No-Code Tools", org: "Infosys", date: "Aug 2025", color: "#ff6b6b", icon: "🤖", link: "/BuildAi.jpg" },
    { title: "ChatGPT-4 Prompt Engineering", org: "Infosys", date: "Aug 2025", color: "#ff6b6b", icon: "🧠", link: "/ChatGPT-4.jpg" },
  ],
  resume: "/resume.pdf",
  photo: "/photo.jpeg",
};

const ROLES = ["Full-Stack Developer", "MERN Stack Engineer", "DSA Enthusiast", "Problem Solver"];

const GS = `
  @import url('[fonts.googleapis.com](https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap)');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

  /* ── DARK (default) ── */
  :root {
    --bg:#060a10;
    --bg2:#0b101a;
    --bg3:#111827;
    --card:rgba(255,255,255,0.04);
    --border:rgba(255,255,255,0.08);
    --accent:#aaff00;
    --teal:#00ffe0;
    --text:#e2e8f0;
    --dim:#64748b;
    --mid:#94a3b8;
    --fh:'Syne',sans-serif;
    --fm:'JetBrains Mono',monospace;
    --fb:'DM Sans',sans-serif;
  }

  /* ── LIGHT ── */
  :root.light {
    --bg:#f5f7fa;
    --bg2:#edf0f5;
    --bg3:#e2e8f0;
    --card:rgba(15,23,42,0.06);
    --border:rgba(15,23,42,0.12);
    --accent:#0d9488;
    --teal:#0284c7;
    --text:#0f172a;
    --dim:#475569;
    --mid:#334155;
  }

  html { scroll-behavior: smooth; }

  /* Force correct text colour on every element */
  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--fb);
    overflow-x: hidden;
    line-height: 1.6;
  }

  h1, h2, h3, h4, h5, h6, p, span, li, a, button {
    color: inherit;
  }

  ::-webkit-scrollbar{width:4px}
  ::-webkit-scrollbar-track{background:var(--bg2)}
  ::-webkit-scrollbar-thumb{background:var(--accent);border-radius:10px}

  @keyframes fadeUp  { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
  @keyframes blink   { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
  @keyframes pulse   { 0%,100%{box-shadow:0 0 0 0 rgba(170,255,0,.4)} 50%{box-shadow:0 0 0 8px rgba(170,255,0,0)} }

  .fu { animation: fadeUp  .7s ease both; }
  .fi { animation: fadeIn  .5s ease both; }

  section { padding: 100px 0; position: relative; }
  .container { max-width: 1160px; margin: 0 auto; padding: 0 40px; }

  @media(max-width:768px){
    .container { padding: 0 20px; }
    section    { padding: 64px 0; }
  }
`;

/* ─── shared helpers ─── */
function Tag({ children, color = "var(--mid)", bg }) {
  return (
    <span style={{
      display: "inline-block", padding: "4px 11px",
      border: `1px solid ${color}30`, borderRadius: 100,
      fontFamily: "var(--fm)", fontSize: 11, color,
      background: bg || `${color}08`,
    }}>{children}</span>
  );
}

function SectionHeader({ num, label, title, accent, sub }) {
  return (
    <div style={{ marginBottom: 56 }}>
      {num && <p style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: 4, color: "var(--accent)", marginBottom: 10 }}>// {num} — {label}</p>}
      <h2 style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: "clamp(36px,5vw,54px)", lineHeight: 1.08, marginBottom: 14, color: "var(--text)" }}>
        {title}<br /><span style={{ color: "var(--accent)" }}>{accent}</span>
      </h2>
      {sub && <p style={{ color: "var(--mid)", fontSize: 16, fontWeight: 300, maxWidth: 480 }}>{sub}</p>}
    </div>
  );
}

/* ─── NAVBAR ─── */
function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  const links = ["about", "resume", "skills", "projects", "education", "certifications", "contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
      padding: "16px 40px", display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? (theme === "dark" ? "rgba(6,10,16,.96)" : "rgba(245,247,250,.96)") : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "none",
      transition: "all .3s ease",
    }}>
      <div onClick={() => go("hero")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 34, height: 34, background: "var(--accent)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 14, color: "#060a10" }}>KM</span>
        </div>
        <span style={{ fontFamily: "var(--fm)", fontSize: 12, color: "var(--dim)" }}>kranti.dev</span>
      </div>

      <div style={{ display: "flex", gap: 18, alignItems: "center" }} className="nav-d">
        {links.map(l => (
          <button key={l} onClick={() => go(l)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "var(--fb)", fontSize: 14, color: "var(--mid)", fontWeight: 500,
            textTransform: "capitalize", transition: "color .2s", padding: "4px 0",
          }}
            onMouseEnter={e => e.target.style.color = "var(--accent)"}
            onMouseLeave={e => e.target.style.color = "var(--mid)"}
          >{l}</button>
        ))}
        <button onClick={toggleTheme} style={{
          padding: "7px 12px", background: "rgba(255,255,255,.06)", border: "1px solid var(--border)",
          borderRadius: 7, color: "var(--mid)", fontFamily: "var(--fb)", fontSize: 13, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 6, transition: "all .2s",
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
        >{theme === "dark" ? "☀️ Light" : "🌙 Dark"}</button>
        <a href={`mailto:${DATA.email}`} style={{
          padding: "8px 18px", background: "var(--accent)", color: "#060a10",
          borderRadius: 6, fontWeight: 700, fontSize: 13, textDecoration: "none",
          fontFamily: "var(--fb)", transition: "opacity .2s",
        }}
          onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >Hire Me</a>
      </div>

      {/* Mobile burger */}
      <button onClick={() => setOpen(!open)} className="nav-b" style={{
        display: "none", background: "none", border: "none", cursor: "pointer", flexDirection: "column", gap: 5, padding: 4,
      }}>
        {[0, 1, 2].map(i => <div key={i} style={{ width: 22, height: 2, background: "var(--text)", borderRadius: 2 }} />)}
      </button>

      {open && (
        <div style={{
          position: "fixed", top: 62, left: 0, right: 0,
          background: theme === "dark" ? "rgba(6,10,16,.98)" : "rgba(245,247,250,.98)",
          backdropFilter: "blur(18px)", padding: "20px 20px 28px",
          borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 14,
        }}>
          {links.map(l => (
            <button key={l} onClick={() => go(l)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "var(--fb)", fontSize: 16, color: "var(--text)",
              textAlign: "left", padding: "6px 0", fontWeight: 500, textTransform: "capitalize",
            }}>{l}</button>
          ))}
          <button onClick={toggleTheme} style={{
            background: "none", border: "1px solid var(--border)", borderRadius: 7,
            cursor: "pointer", fontFamily: "var(--fb)", fontSize: 14, color: "var(--text)",
            textAlign: "left", padding: "8px 12px", fontWeight: 500,
          }}>{theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}</button>
        </div>
      )}

      <style>{`
        .nav-d { display: flex !important; }
        .nav-b { display: none  !important; }
        @media(max-width:768px) {
          .nav-d { display: none  !important; }
          .nav-b { display: flex  !important; }
        }
      `}</style>
    </nav>
  );
}

/* ─── HERO ─── */
function Hero() {
  const canvasRef = useRef(null);
  const [typed, setTyped] = useState("");
  const [ri, setRi] = useState(0);

  /* typing effect */
  useEffect(() => {
    const role = ROLES[ri];
    if (typed.length < role.length) {
      const t = setTimeout(() => setTyped(role.slice(0, typed.length + 1)), 65);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => { setTyped(""); setRi(p => (p + 1) % ROLES.length); }, 2200);
      return () => clearTimeout(t);
    }
  }, [typed, ri]);

  /* particle canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
      o: Math.random() * .45 + .08,
    }));
    let id;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(170,255,0,${p.o})`; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(170,255,0,${.07 * (1 - d / 110)})`;
            ctx.lineWidth = .5; ctx.stroke();
          }
        }
      id = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }} />
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1,
        backgroundImage: "linear-gradient(rgba(170,255,0,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(170,255,0,.025) 1px,transparent 1px)",
        backgroundSize: "56px 56px",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 2, paddingTop: 120, paddingBottom: 80 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 58, flexWrap: "wrap", maxWidth: 1040, margin: "0 auto" }}>

          {/* ── Text column ── */}
          <div style={{ flex: "1 1 440px", minWidth: 320 }}>
            {/* Available badge */}
            <div className="fi" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "5px 14px", border: "1px solid rgba(170,255,0,.35)", borderRadius: 100,
              marginBottom: 36, background: "rgba(170,255,0,.06)",
            }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", animation: "blink 1.5s ease infinite, pulse 2s ease infinite" }} />
              <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--accent)", letterSpacing: 2.5 }}>AVAILABLE FOR OPPORTUNITIES</span>
            </div>

            {/* ── NAME — FIXED: explicit color so it's always visible ── */}
            <h1 className="fu" style={{
              animationDelay: ".1s",
              fontFamily: "var(--fh)", fontWeight: 800,
              fontSize: "clamp(54px,9vw,100px)",
              lineHeight: .95, letterSpacing: "-2px",
              marginBottom: 18,
              color: "var(--text)",
            }}>
              KRANTI
              <br />
              <span style={{ color: "var(--accent)" }}>MOON</span>
            </h1>

            {/* Typing role */}
            <div className="fu" style={{
              animationDelay: ".2s",
              fontFamily: "var(--fm)", fontSize: "clamp(14px,2.2vw,20px)",
              color: "var(--mid)", marginBottom: 24, minHeight: 32,
            }}>
              <span style={{ color: "var(--teal)" }}>&gt;&nbsp;</span>
              {typed}
              <span style={{ borderRight: "2px solid var(--accent)", animation: "blink 1s infinite" }}>&nbsp;</span>
            </div>

            <p className="fu" style={{
              animationDelay: ".3s", fontSize: 16, color: "var(--mid)",
              maxWidth: 520, lineHeight: 1.82, fontWeight: 300, marginBottom: 44,
            }}>
              BTech CSE @ LPU building scalable full-stack web apps. MERN stack specialist with strong foundations in DSA and real-world problem solving.
            </p>

            {/* CTA buttons */}
            <div className="fu" style={{ animationDelay: ".4s", display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 52 }}>
              <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} style={{
                padding: "13px 28px", background: "var(--accent)", color: "#060a10",
                border: "none", borderRadius: 7, fontFamily: "var(--fb)", fontWeight: 700,
                fontSize: 14, cursor: "pointer", transition: "transform .2s",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >View Projects →</button>
              <a href={`mailto:${DATA.email}`} style={{
                padding: "13px 28px", border: "1px solid var(--border)", borderRadius: 7,
                fontFamily: "var(--fb)", fontWeight: 600, fontSize: 14, color: "var(--text)",
                textDecoration: "none", transition: "all .2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >Get In Touch</a>
              <a href={DATA.resume} download style={{
                padding: "13px 28px", border: "1px solid var(--border)", borderRadius: 7,
                fontFamily: "var(--fb)", fontWeight: 600, fontSize: 14, color: "var(--text)",
                textDecoration: "none", transition: "all .2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >📄 Resume</a>
            </div>

            {/* Social links + stats */}
            <div className="fu" style={{ animationDelay: ".5s", display: "flex", gap: 28, flexWrap: "wrap", alignItems: "center" }}>
              {[
                { l: "GitHub",   href: DATA.github },
                { l: "LinkedIn", href: DATA.linkedin },
                { l: "Email",    href: `mailto:${DATA.email}` },
              ].map(s => (
                <a key={s.l} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                  fontFamily: "var(--fm)", fontSize: 12, color: "var(--dim)",
                  textDecoration: "none", transition: "color .2s", display: "flex", alignItems: "center", gap: 6,
                }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--accent)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--dim)"}
                >◈ {s.l}</a>
              ))}
              <div style={{ width: 1, height: 18, background: "var(--border)" }} />
              {[{ n: "3+", l: "Projects" }, { n: "5+", l: "Certs" }, { n: "MERN", l: "Stack" }].map(s => (
                <div key={s.l} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 18, color: "var(--accent)" }}>{s.n}</div>
                  <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--dim)", letterSpacing: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Photo ── */}
          <div style={{ flex: "0 0 240px", display: "flex", justifyContent: "center", paddingTop: 60 }}>
            <div style={{
              width: 230, height: 230, borderRadius: 26, overflow: "hidden",
              border: "3px solid var(--accent)", boxShadow: "0 30px 60px rgba(0,0,0,.35)",
            }}>
              <img src={DATA.photo} alt="Kranti Moon" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        animation: "float 2.2s ease infinite", zIndex: 2,
      }}>
        <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--dim)", letterSpacing: 3 }}>SCROLL</span>
        <div style={{ width: 1, height: 44, background: "linear-gradient(var(--accent),transparent)" }} />
      </div>
    </section>
  );
}

/* ─── ABOUT ─── */
function About() {
  const cards = [
    { icon: "🎓", label: "Education", val: "BTech CSE",        sub: "CGPA: 6.7 @ LPU" },
    { icon: "📍", label: "Location",  val: "Bhagalpur, Bihar", sub: "India – 812001" },
    { icon: "⚡", label: "Stack",     val: "MERN Stack",       sub: "Full-Stack Apps" },
    { icon: "💼", label: "Portfolio", val: "3+ Projects",      sub: "5+ Certifications" },
  ];
  return (
    <section id="about" style={{ background: "var(--bg2)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="about-grid">
          <div>
            <SectionHeader num="01" label="about" title="About" accent="Me." />
            {[
              <><strong style={{ color: "var(--text)", fontWeight: 600 }}>Full-Stack Developer</strong> pursuing BTech in Computer Science and Engineering at Lovely Professional University, Punjab.</>,
              <>Specialising in <strong style={{ color: "var(--accent)" }}>MERN stack</strong> development — building scalable, performant web applications from IP management systems to CPU schedulers.</>,
              <>Strong <strong style={{ color: "var(--text)", fontWeight: 600 }}>leadership</strong>, communication, and a team-first mindset. Always eager to learn new technologies and tackle hard problems.</>,
            ].map((t, i) => (
              <p key={i} style={{ color: "var(--mid)", fontSize: 15.5, lineHeight: 1.85, fontWeight: 300, marginBottom: 18 }}>{t}</p>
            ))}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              {[{ l: "GitHub →", href: DATA.github, accent: true }, { l: "LinkedIn →", href: DATA.linkedin, accent: false }].map(b => (
                <a key={b.l} href={b.href} target="_blank" rel="noopener noreferrer" style={{
                  padding: "9px 22px", borderRadius: 6, textDecoration: "none",
                  border: b.accent ? "1px solid var(--accent)" : "1px solid var(--border)",
                  color: b.accent ? "var(--accent)" : "var(--mid)",
                  fontFamily: "var(--fm)", fontSize: 12, transition: "all .2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = b.accent ? "var(--accent)" : "rgba(255,255,255,.05)"; if (b.accent) e.currentTarget.style.color = "#060a10"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = b.accent ? "var(--accent)" : "var(--mid)"; }}
                >{b.l}</a>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {cards.map(c => (
              <div key={c.label} style={{ padding: "26px 20px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, transition: "all .25s", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(170,255,0,.35)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ fontSize: 26, marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--dim)", letterSpacing: 2, marginBottom: 5 }}>{c.label.toUpperCase()}</div>
                <div style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 17, marginBottom: 3, color: "var(--text)" }}>{c.val}</div>
                <div style={{ fontSize: 12, color: "var(--dim)" }}>{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;gap:36px!important}}`}</style>
    </section>
  );
}

/* ─── RESUME ─── */
function Resume() {
  return (
    <section id="resume" style={{ background: "var(--bg)" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <SectionHeader title="Download My" accent="Resume." sub="A concise snapshot of my experience, skills, and projects." />
        <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
          <a href={DATA.resume} download style={{
            padding: "16px 32px", borderRadius: 12, background: "var(--card)",
            border: "1px solid var(--border)", boxShadow: "0 18px 40px rgba(0,0,0,.18)",
            fontFamily: "var(--fb)", fontWeight: 700, fontSize: 15, color: "var(--text)",
            textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, transition: "all .2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(170,255,0,.08)"; e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "var(--card)"; e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <span style={{ fontSize: 20 }}>📄</span>
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── SKILLS ─── */
function Skills() {
  const [hov, setHov] = useState(null);
  return (
    <section id="skills" style={{ background: "var(--bg2)" }}>
      <div className="container">
        <SectionHeader num="03" label="skills" title="Skills &" accent="Expertise." sub="A comprehensive toolkit for building modern, production-ready web apps." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 18, marginBottom: 40 }}>
          {DATA.skills.map((cat, i) => (
            <div key={cat.label}
              onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
              style={{
                padding: "26px 22px",
                background: hov === i ? "rgba(255,255,255,.06)" : "var(--card)",
                border: `1px solid ${hov === i ? cat.color + "45" : "var(--border)"}`,
                borderRadius: 14, transition: "all .25s",
                transform: hov === i ? "translateY(-4px)" : "translateY(0)",
                boxShadow: hov === i ? `0 20px 40px ${cat.color}12` : "none",
              }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <div style={{ width: 38, height: 38, background: `${cat.color}15`, border: `1px solid ${cat.color}30`, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: cat.color }}>{"</>"}</span>
                </div>
                <h3 style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 17, color: "var(--text)" }}>{cat.label}</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {cat.items.map(s => (
                  <Tag key={s} color={hov === i ? cat.color : "var(--mid)"} bg={hov === i ? `${cat.color}10` : undefined}>{s}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: "22px 28px", border: "1px solid var(--border)", borderRadius: 12, background: "var(--card)", display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--dim)", letterSpacing: 3 }}>CORE MERN STACK</span>
          {["MongoDB", "Express.js", "React.js", "Node.js"].map((t, i, a) => (
            <span key={t} style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 16, color: "var(--accent)" }}>{t}</span>
              {i < a.length - 1 && <span style={{ color: "var(--border)", fontSize: 18 }}>+</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PROJECTS ─── */
function Projects() {
  const [hov, setHov] = useState(null);
  return (
    <section id="projects">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 56 }}>
          <SectionHeader num="04" label="projects" title="Featured" accent="Projects." />
          <a href={DATA.github} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--fm)", fontSize: 12, color: "var(--accent)", textDecoration: "none", borderBottom: "1px solid var(--accent)", paddingBottom: 2, marginBottom: 14 }}>All on GitHub →</a>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {DATA.projects.map((p, i) => (
            <div key={p.num}
              onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
              style={{
                display: "grid", gridTemplateColumns: "70px 1fr 48px", gap: 28,
                padding: "32px 36px",
                border: `1px solid ${hov === i ? p.color + "45" : "var(--border)"}`,
                borderRadius: 16, background: hov === i ? `${p.color}05` : "var(--card)",
                transition: "all .3s ease", alignItems: "start",
                transform: hov === i ? "translateX(8px)" : "translateX(0)",
                boxShadow: hov === i ? `0 0 50px ${p.color}0e` : "none",
              }} className="proj-row">
              <div style={{ paddingTop: 2 }}>
                <div style={{ fontFamily: "var(--fm)", fontSize: 34, fontWeight: 300, color: hov === i ? p.color : "rgba(255,255,255,.07)", transition: "color .3s", lineHeight: 1 }}>{p.num}</div>
                {p.featured && <div style={{ marginTop: 8, padding: "2px 7px", background: `${p.color}18`, border: `1px solid ${p.color}35`, borderRadius: 4, fontFamily: "var(--fm)", fontSize: 8, color: p.color, letterSpacing: 1 }}>FEATURED</div>}
              </div>
              <div>
                <h3 style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 22, marginBottom: 6, color: "var(--text)" }}>{p.title}</h3>
                <div style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--dim)", marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}>📅 {p.period}</div>
                <p style={{ fontSize: 14, color: "var(--mid)", lineHeight: 1.75, marginBottom: 14, fontWeight: 300 }}>{p.desc}</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6, marginBottom: 18, paddingLeft: 0 }}>
                  {p.points.map((pt, j) => (
                    <li key={j} style={{ fontSize: 13, color: "var(--dim)", display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <span style={{ color: p.color, marginTop: 1 }}>›</span>{pt}
                    </li>
                  ))}
                </ul>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {p.tech.map(t => <Tag key={t} color={hov === i ? p.color : "var(--mid)"}>{t}</Tag>)}
                </div>
              </div>
              <a href={p.github} target="_blank" rel="noopener noreferrer" style={{
                width: 40, height: 40, border: `1px solid ${hov === i ? p.color + "60" : "var(--border)"}`,
                borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                color: hov === i ? p.color : "var(--dim)", textDecoration: "none", fontSize: 18,
                background: hov === i ? `${p.color}10` : "transparent", transition: "all .2s", marginTop: 2,
              }} title="GitHub">⌥</a>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:640px){.proj-row{grid-template-columns:1fr!important;padding:22px!important}.proj-row>div:first-child{display:none!important}.proj-row>a{width:36px!important;height:36px!important}}`}</style>
    </section>
  );
}

/* ─── EDUCATION ─── */
function Education() {
  return (
    <section id="education" style={{ background: "var(--bg2)" }}>
      <div className="container">
        <SectionHeader num="05" label="education" title="Academic" accent="Background." sub="Foundations built through dedicated study and hands-on projects." />
        <div style={{ position: "relative", paddingLeft: 36 }}>
          <div style={{ position: "absolute", left: 7, top: 24, bottom: 24, width: 2, background: "linear-gradient(var(--accent),var(--teal),var(--border))" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {DATA.education.map((e, i) => (
              <div key={i} style={{ position: "relative" }}>
                <div style={{
                  position: "absolute", left: -36 + 1, top: 26,
                  width: 14, height: 14, borderRadius: "50%",
                  background: e.current ? e.color : "var(--bg3)",
                  border: `2px solid ${e.color}`,
                  boxShadow: e.current ? `0 0 16px ${e.color}70` : "none",
                }} />
                <div style={{ padding: "26px 28px", background: "var(--card)", border: `1px solid ${e.current ? e.color + "30" : "var(--border)"}`, borderRadius: 14, transition: "all .2s" }}
                  onMouseEnter={el => { el.currentTarget.style.borderColor = e.color + "45"; el.currentTarget.style.transform = "translateX(5px)"; }}
                  onMouseLeave={el => { el.currentTarget.style.borderColor = e.current ? e.color + "30" : "var(--border)"; el.currentTarget.style.transform = "translateX(0)"; }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <h3 style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 19, color: "var(--text)" }}>{e.inst}</h3>
                        {e.current && <span style={{ padding: "2px 9px", background: `${e.color}18`, border: `1px solid ${e.color}35`, borderRadius: 100, fontFamily: "var(--fm)", fontSize: 9, color: e.color }}>CURRENT</span>}
                      </div>
                      <p style={{ color: "var(--mid)", fontSize: 14, marginBottom: 10 }}>{e.degree}</p>
                      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                        {[{ icon: "📍", val: e.loc }, { icon: "📅", val: e.period }].map(m => (
                          <span key={m.val} style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--dim)", display: "flex", alignItems: "center", gap: 5 }}>{m.icon} {m.val}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ padding: "7px 14px", background: `${e.color}14`, border: `1px solid ${e.color}28`, borderRadius: 8, fontFamily: "var(--fm)", fontWeight: 600, fontSize: 14, color: e.color, whiteSpace: "nowrap" }}>{e.score}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CERTIFICATIONS ─── */
function Certifications() {
  return (
    <section id="certifications">
      <div className="container">
        <SectionHeader num="06" label="training & certifications" title="Training &" accent="Certifications." sub="Continuous learning beyond the classroom." />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }} className="cert-grid">
          {/* Training */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <span style={{ fontSize: 20 }}>📖</span>
              <h3 style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 20, color: "var(--text)" }}>Professional Training</h3>
            </div>
            <div style={{ padding: "26px 24px", background: "var(--card)", border: "1px solid rgba(170,255,0,.2)", borderRadius: 14, transition: "all .2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(170,255,0,.45)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(170,255,0,.2)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
                <div>
                  <h4 style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 18, marginBottom: 4, color: "var(--text)" }}>{DATA.training.title}</h4>
                  <p style={{ fontFamily: "var(--fm)", fontSize: 12, color: "var(--dim)" }}>{DATA.training.org}</p>
                </div>
                <span style={{ padding: "4px 12px", background: "rgba(170,255,0,.12)", border: "1px solid rgba(170,255,0,.3)", borderRadius: 100, fontFamily: "var(--fm)", fontSize: 11, color: "var(--accent)", whiteSpace: "nowrap" }}>{DATA.training.period}</span>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8, paddingLeft: 0 }}>
                {DATA.training.points.map((pt, i) => (
                  <li key={i} style={{ fontSize: 13, color: "var(--mid)", display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <span style={{ color: "var(--accent)", fontSize: 15 }}>›</span>{pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Certs */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <span style={{ fontSize: 20 }}>🏆</span>
              <h3 style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 20, color: "var(--text)" }}>Certifications</h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {DATA.certs.map((c, i) => (
                <div key={i} style={{ padding: "18px 20px", background: "var(--card)", border: `1px solid ${c.color}28`, borderRadius: 12, display: "flex", alignItems: "center", gap: 14, transition: "all .2s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = c.color + "55"; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = c.color + "28"; e.currentTarget.style.transform = "translateX(0)"; }}
                >
                  <div style={{ width: 42, height: 42, background: `${c.color}14`, border: `1px solid ${c.color}28`, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, flexShrink: 0 }}>{c.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 14, marginBottom: 3, color: "var(--text)", lineHeight: 1.3 }}>{c.title}</h4>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <p style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--dim)" }}>{c.org}</p>
                      {c.link && (
                        <a href={c.link} target="_blank" rel="noopener noreferrer" style={{
                          display: "inline-flex", alignItems: "center", gap: 3,
                          padding: "2px 9px", background: `${c.color}15`,
                          border: `1px solid ${c.color}45`, borderRadius: 100,
                          fontFamily: "var(--fm)", fontSize: 10, color: c.color,
                          textDecoration: "none", transition: "all .2s", whiteSpace: "nowrap",
                        }}
                          onMouseEnter={e => { e.currentTarget.style.background = `${c.color}30`; e.currentTarget.style.transform = "scale(1.05)"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = `${c.color}15`; e.currentTarget.style.transform = "scale(1)"; }}
                        >View Certificate ↗</a>
                      )}
                    </div>
                  </div>
                  <span style={{ padding: "4px 10px", background: `${c.color}10`, border: `1px solid ${c.color}25`, borderRadius: 6, fontFamily: "var(--fm)", fontSize: 11, color: c.color, whiteSpace: "nowrap" }}>{c.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.cert-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

/* ─── CONTACT ─── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const ch = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    window.location.href = `mailto:${DATA.email}?subject=${encodeURIComponent(form.subject || "Portfolio Contact")}&body=${encodeURIComponent(`Hi Kranti,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };
  const inp = {
    width: "100%", padding: "13px 15px",
    background: "rgba(255,255,255,.04)", border: "1px solid var(--border)",
    borderRadius: 8, color: "var(--text)", fontFamily: "var(--fb)",
    fontSize: 14, outline: "none", transition: "border-color .2s", boxSizing: "border-box",
  };
  const links = [
    { icon: "✉",  label: "Email",    val: DATA.email,              href: `mailto:${DATA.email}` },
    { icon: "📞", label: "Phone",    val: DATA.phone,              href: `tel:${DATA.phone}` },
    { icon: "📍", label: "Location", val: DATA.location,           href: null },
    { icon: "⌥",  label: "GitHub",   val: "github.com/Kranti-01",  href: DATA.github },
    { icon: "◈",  label: "LinkedIn", val: "linkedin.com/in/krantimoon18", href: DATA.linkedin },
  ];
  return (
    <section id="contact" style={{ background: "var(--bg2)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 72, alignItems: "start" }} className="contact-grid">
          <div>
            <SectionHeader num="07" label="contact" title="Let's" accent="Connect." sub="Open to full-time roles, internships, freelance, and collaborations." />
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {links.map(l => (
                <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 17px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, transition: "all .2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(170,255,0,.3)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
                >
                  <div style={{ width: 36, height: 36, background: "rgba(170,255,0,.1)", border: "1px solid rgba(170,255,0,.2)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{l.icon}</div>
                  <div>
                    <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--dim)", letterSpacing: 2, marginBottom: 2 }}>{l.label.toUpperCase()}</div>
                    {l.href ? (
                      <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{ fontFamily: "var(--fb)", fontSize: 14, color: "var(--text)", textDecoration: "none", transition: "color .2s" }}
                        onMouseEnter={e => e.target.style.color = "var(--accent)"}
                        onMouseLeave={e => e.target.style.color = "var(--text)"}
                      >{l.val}</a>
                    ) : (
                      <span style={{ fontFamily: "var(--fb)", fontSize: 14, color: "var(--text)" }}>{l.val}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ padding: "36px 32px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16 }}>
            <h3 style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 22, marginBottom: 24, color: "var(--text)" }}>Send a Message</h3>
            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[{ n: "name", ph: "Your Name" }, { n: "email", ph: "Email Address", type: "email" }].map(f => (
                  <input key={f.n} name={f.n} type={f.type || "text"} placeholder={f.ph} value={form[f.n]} onChange={ch} required style={inp}
                    onFocus={e => e.target.style.borderColor = "rgba(170,255,0,.5)"}
                    onBlur={e => e.target.style.borderColor = "var(--border)"}
                  />
                ))}
              </div>
              <input name="subject" type="text" placeholder="Subject" value={form.subject} onChange={ch} style={inp}
                onFocus={e => e.target.style.borderColor = "rgba(170,255,0,.5)"}
                onBlur={e => e.target.style.borderColor = "var(--border)"}
              />
              <textarea name="message" placeholder="Your message..." value={form.message} onChange={ch} required rows={5}
                style={{ ...inp, resize: "vertical", minHeight: 120 }}
                onFocus={e => e.target.style.borderColor = "rgba(170,255,0,.5)"}
                onBlur={e => e.target.style.borderColor = "var(--border)"}
              />
              <button type="submit" style={{
                padding: "14px 28px",
                background: sent ? "rgba(170,255,0,.2)" : "var(--accent)",
                color: sent ? "var(--accent)" : "#060a10",
                border: sent ? "1px solid var(--accent)" : "none",
                borderRadius: 8, fontFamily: "var(--fb)", fontWeight: 700,
                fontSize: 15, cursor: "pointer", transition: "all .2s",
              }}>{sent ? "✓ Opening email client…" : "Send Message →"}</button>
            </form>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important;gap:36px!important}}`}</style>
    </section>
  );
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer style={{ padding: "32px 0", borderTop: "1px solid var(--border)", background: "var(--bg)" }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, background: "var(--accent)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 11, color: "#060a10" }}>KM</span>
          </div>
          <span style={{ fontFamily: "var(--fm)", fontSize: 12, color: "var(--dim)" }}>Kranti Moon · Full-Stack Developer</span>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {[{ l: "GitHub", h: DATA.github }, { l: "LinkedIn", h: DATA.linkedin }, { l: "Email", h: `mailto:${DATA.email}` }].map(s => (
            <a key={s.l} href={s.h} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--fm)", fontSize: 12, color: "var(--dim)", textDecoration: "none", transition: "color .2s" }}
              onMouseEnter={e => e.target.style.color = "var(--accent)"}
              onMouseLeave={e => e.target.style.color = "var(--dim)"}
            >{s.l}</a>
          ))}
        </div>
        <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--dim)" }}>© 2026 Kranti Moon</span>
      </div>
    </footer>
  );
}

/* ─── APP ─── */
export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") root.classList.add("light");
    else root.classList.remove("light");
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === "dark" ? "light" : "dark"));

  return (
    <>
      <style>{GS}</style>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Resume />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
    </>
  );
}
