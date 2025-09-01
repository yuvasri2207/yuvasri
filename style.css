:root{
  --bg:#0f1724;
  --card:#0b1220;
  --muted:#9aa6b2;
  --accent:#7c3aed;
  --glass: rgba(255,255,255,0.03);
  --radius:14px;
  --container:1100px;
  font-family: 'Inter', system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}

*{box-sizing:border-box}
html,body{height:100%}
body{
  margin:0;
  background: linear-gradient(180deg,#071226 0%, #07192b 100%);
  color:#e6eef6;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  font-size:16px;
}

.container{
  width:94%;
  max-width:var(--container);
  margin:0 auto;
}

/* Header */
.site-header{
  position:sticky;
  top:0;
  backdrop-filter: blur(6px);
  background: linear-gradient(180deg, rgba(7,25,38,0.6), rgba(7,25,38,0.35));
  border-bottom:1px solid rgba(255,255,255,0.03);
  z-index:40;
}
.header-inner{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:14px 0;
}
.logo{
  font-weight:700;
  color:var(--accent);
  text-decoration:none;
  font-size:1.05rem;
}

/* Nav */
.nav-list{
  list-style:none;
  display:flex;
  gap:18px;
  align-items:center;
  margin:0;
  padding:0;
}
.nav-list a{
  color:var(--muted);
  text-decoration:none;
  font-weight:600;
}
.nav-toggle{
  display:none;
  background:none;
  border:none;
  color:var(--muted);
  font-size:20px;
}

/* Hero */
.hero{
  padding:60px 0;
}
.hero-inner{
  display:grid;
  grid-template-columns:1fr 320px;
  gap:28px;
  align-items:center;
  min-height:60vh;
}
.hero-text h1{
  font-size:2.1rem;
  margin:0 0 8px 0;
}
.accent{color:var(--accent)}
.lead{color:var(--muted); margin-bottom:18px}
.cta-row{display:flex;gap:12px}
.btn{
  padding:10px 16px;
  border-radius:10px;
  border:1px solid rgba(255,255,255,0.06);
  text-decoration:none;
  font-weight:600;
  display:inline-block;
}
.btn.primary{ background: linear-gradient(90deg,var(--accent), #5b21b6); color:white; box-shadow: 0 6px 18px rgba(124,58,237,0.16) }
.btn.ghost{ background:transparent; color:var(--muted); border:1px solid rgba(255,255,255,0.04) }

/* Hero card */
.hero-card{
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  border-radius:12px;
  padding:18px;
  text-align:center;
  box-shadow: 0 6px 20px rgba(2,6,23,0.6);
  border:1px solid rgba(255,255,255,0.03);
}
.card-avatar{
  width:86px;
  height:86px;
  margin:0 auto 12px;
  display:flex;
  align-items:center;
  justify-content:center;
  border-radius:50%;
  background:linear-gradient(180deg,#131826,#0b1220);
  color:var(--accent);
  font-weight:700;
  font-size:1.3rem;
  box-shadow: inset 0 -6px 12px rgba(0,0,0,0.4);
}
.card-note{color:var(--muted)}

/* Sections */
.section{padding:48px 0}
.section.alt{background: linear-gradient(180deg, rgba(255,255,255,0.01), transparent)}

/* Skills grid */
.skills-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(140px,1fr));
  gap:12px;
  margin-top:18px;
}
.skill{
  background:var(--glass);
  padding:12px;
  border-radius:10px;
  border:1px solid rgba(255,255,255,0.03);
  text-align:center;
  color:#d7e6f6;
  font-weight:600;
}

/* Projects */
.projects-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(240px,1fr));
  gap:16px;
  margin-top:18px;
}
.project-card{
  background:linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.005));
  padding:18px;
  border-radius:12px;
  border:1px solid rgba(255,255,255,0.03);
}
.project-card h3{margin:0 0 6px 0}
.link{color:var(--accent); font-weight:700; text-decoration:none}

/* Contact form */
.contact-form{
  max-width:780px;
  margin-top:12px;
  background:transparent;
}
.form-row{display:flex; gap:12px}
.form-row input{flex:1}
input, textarea{
  width:100%;
  padding:12px 14px;
  margin-top:10px;
  border-radius:10px;
  border:1px solid rgba(255,255,255,0.04);
  background:rgba(255,255,255,0.01);
  color:inherit;
  font-size:0.95rem;
}
.form-actions{display:flex; gap:12px; margin-top:12px; align-items:center}
.form-status{margin-top:12px; color:var(--muted)}

/* Footer */
.site-footer{
  padding:18px 0;
  border-top:1px solid rgba(255,255,255,0.02);
}
.footer-inner{display:flex;align-items:center;justify-content:space-between; gap:12px; color:var(--muted); font-size:0.95rem}

/* Responsive */
@media (max-width:900px){
  .hero-inner{grid-template-columns:1fr}
  .nav-list{display:none;position:absolute;right:18px;top:64px;background:var(--card);padding:12px;border-radius:10px;flex-direction:column;box-shadow:0 12px 36px rgba(2,6,23,0.6)}
  .nav-list.show{display:flex}
  .nav-toggle{display:inline-block}
  .header-inner{position:relative}
  .form-row{flex-direction:column}
}