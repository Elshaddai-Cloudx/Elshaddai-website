import React from "react";
import HappyClients from "../../../components/HappyClients";
import Testimonials from "../../../components/Testimonials";
import "../home.css";

/**
 * Home page — ivory background and raspberry/plum/charcoal palette,
 * plus a new "Shadroch" (WAF firewall) section that showcases all five images.
 *
 * Images are served from /public/assets (e.g. /assets/cloud-security-flow.png).
 * If you prefer bundler imports, swap the strings in `IMG` for
 * `import x from "@/assets/x.png"`.
 */

const IMG = {
  flow: "/assets/confident-multicloud-security.png",
  architecture: "/assets/cloud-security-architecture.png",
  features: "/assets/security-interaction-features.png",
  soc: "/assets/soc-threat-monitoring-dashboard.png",
  shield: "/assets/core-defense-shield.png",
};



const FEATURES = [
  { num: "01 / TRAFFIC", title: "Traffic Simulation", text: "Generate legitimate requests and controlled malicious traffic." },
  { num: "02 / ATTACKS", title: "Attack Simulation", text: "Demonstrate SQL injection, DDoS patterns and brute-force attempts." },
  { num: "03 / ZERO TRUST", title: "Identity Verification", text: "Show MFA, RBAC and least-privilege access decisions." },
  { num: "04 / NETWORK", title: "Network Inspection", text: "Visualize subnet traffic, NSG rules and firewall decisions." },
  { num: "05 / DATA", title: "Data Protection", text: "Explain encryption in transit, at rest and secret retrieval." },
  { num: "06 / DETECTION", title: "Threat Detection", text: "Surface alerts, suspicious activity and SIEM correlations." },
];

const STATS = [
  ["01", "Threat visibility"],
  ["02", "Risk prioritization"],
  ["03", "Incident investigation"],
  ["04", "Continuous monitoring"],
];

const CAPABILITIES = [
  "Threat intelligence and active threat visibility",
  "Network traffic and geolocation monitoring",
  "Endpoint protection and system health signals",
  "Centralized alerts, events and log insights",
];

const SHADROCH_PILLARS = [
  { icon: "⛨", title: "Layer 7 Inspection", text: "Every HTTP(S) request is inspected before it reaches your origin." },
  { icon: "⌁", title: "Rate Limiting", text: "Throttle abusive clients and brute-force attempts per IP or session." },
  { icon: "◎", title: "Managed + Custom Rules", text: "OWASP-style rule sets plus rules tuned to your own applications." },
  { icon: "▣", title: "Logged & Monitored", text: "Every allow, block and anomaly flows into your monitoring stack." },
];

export default function Home() {
  return (
    <>
    <div className="cs-home">
      <style>{CSS}</style>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>See every request. <span className="gradient-text">Secure every layer.</span></h1>
              <p className="lead">
                Follow traffic from the public edge to protected private workloads. Visualize how cloud security
                controls inspect, route and defend every request.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#simulation">Explore the security lab <span>↗</span></a>
                <a className="button" href="#shadroch">Meet Shadroch WAF</a>
              </div>
            </div>
            <div className="hero-visual">
              <img src={IMG.flow} alt="Real-time visualization of browser traffic passing through a hardened reverse proxy to a private backend" />
            </div>
          </div>
        </section>

        {/* SHADROCH — WAF */}
        <section className="shadroch" id="shadroch">
          <div className="wrap">
            <div className="section-head center">
              <span className="eyebrow"><i /> 02 / Web application firewall</span>
              <h2>Meet <span className="gradient-text">Shadroch.</span><br />Our WAF firewall.</h2>
            </div>

            <div className="sh-pillars">
              {SHADROCH_PILLARS.map((p) => (
                <div className="sh-pillar" key={p.title}>
                  <span className="layer-icon">{p.icon}</span>
                  <b>{p.title}</b>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>

            <div className="sh-bento">
              <figure className="sh-card sh-hero">
                <figcaption>
                  <span className="sh-tag">Request flow</span>
                  <h3>Every request, inspected at the edge</h3>
                  <p>Browser traffic passes through Shadroch before it ever reaches a private backend.</p>
                </figcaption>
              </figure>

              <figure className="sh-card">
                <figcaption>
                  <span className="sh-tag">Architecture</span>
                  <h3>Shadroch in the stack</h3>
                  <p>Sits at the cloud edge, ahead of zero-trust networking, compute and data.</p>
                </figcaption>
                <img src={IMG.architecture} alt="Where Shadroch WAF sits in the cloud security architecture" />
              </figure>

              <figure className="sh-card">
                <figcaption>
                  <span className="sh-tag">Attack lab</span>
                  <h3>See attacks get blocked</h3>
                  <p>SQL injection, DDoS patterns and brute-force attempts, simulated safely.</p>
                </figcaption>
                <img src={IMG.features} alt="Attack and traffic simulation features" />
              </figure>

              <figure className="sh-card sh-wide">
                <figcaption>
                  <span className="sh-tag">Live monitoring</span>
                  <h3>Blocks, alerts and incidents in one view</h3>
                  <p>Shadroch events surface in the SOC dashboard alongside severity, risk and timelines.</p>
                </figcaption>
                <img src={IMG.soc} alt="SOC dashboard showing Shadroch WAF events" />
              </figure>

              <figure className="sh-card sh-shield">
                <figcaption>
                  <span className="sh-tag">Core defense</span>
                  <h3>The shield at the centre</h3>
                  <p>One intelligent layer connecting threat intel, network and endpoint signals.</p>
                </figcaption>
                <img src={IMG.shield} alt="Core defense shield" />
              </figure>
            </div>

            <div className="sh-cta">
              <div>
                <h3>Put Shadroch in front of your applications</h3>
                <p>See how the WAF layer protects an enterprise cloud environment end to end.</p>
              </div>
              <a className="button primary" href="#monitoring">View threat monitoring ↗</a>
            </div>
          </div>
        </section>

        {/* SIMULATION */}
        <section id="simulation">
          <div className="wrap">
            <div className="features-grid">
              <div>
                <span className="eyebrow"><i /> 03 / Interactive security lab</span>
                <h2>Make security <span className="gradient-text">visible.</span></h2>
                <div className="feature-points">
                  {FEATURES.map((f) => (
                    <div className="feature-card" key={f.num}>
                      <div className="num">{f.num}</div>
                      <b>{f.title}</b>
                      <p>{f.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="image-frame">
                <img src="/images/cloud-security-architecture-overview.png" alt="Comprehensive three-tier cloud architecture diagram" />
              </div>
            </div>
          </div>
        </section>

        {/* SOC */}
        <section className="soc" id="monitoring">
          <div className="wrap">
            <div className="section-head center">
              <span className="eyebrow"><i /> 04 / Security operations</span>
              <h2 className="soc-dashboard-title">SHADROCH Dashboard</h2>
            </div>
            <div className="soc-image">
              <img src={IMG.soc} alt="Security operations dashboard with live threat map, severity charts and incident timeline" />
            </div>
            <div className="soc-stats">
              {STATS.map(([n, label]) => (
                <div className="stat" key={n}>
                  <strong className="gradient-text">{n}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        </main>
    </div>
    <div className="home-page home-retained-sections">
      <div className="home-retained-sections-spacer" aria-hidden="true" />
      <HappyClients />
      <Testimonials />
    </div>
    </>
  );
}

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap");

.cs-home {
  --bg: #FEFEFA; --panel: #fff; --panel-2: #FBE8EE;
  --text: #36454F; --muted: #66747C; --line: rgba(54,69,79,.14);
  --uv: #702963; --uv2: #481A40; --infra: #DE3163; --cyan: #B77A9F; --green: #DE3163;
  --max: 1180px;
  min-height: 100vh; color: var(--text);
  background:
    radial-gradient(ellipse at 12% 5%, rgba(112,41,99,.10), transparent 32rem),
    radial-gradient(ellipse at 92% 28%, rgba(222,49,99,.10), transparent 28rem),
    var(--bg);
  font-family: "DM Sans", sans-serif; line-height: 1.6;
}
.cs-home *, .cs-home *::before, .cs-home *::after { box-sizing: border-box; }
.cs-home { scroll-behavior: smooth; }
html { scroll-behavior: smooth; }
.cs-home a { color: inherit; text-decoration: none; }
.cs-home img { max-width: 100%; display: block; }
.cs-home .wrap { width: min(var(--max), calc(100% - 48px)); margin: auto; }

.cs-home .nav-shell { position: sticky; top: 0; z-index: 20; background: rgba(254,254,250,.9); backdrop-filter: blur(18px); border-bottom: 1px solid var(--line); }
.cs-home nav { height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.cs-home .brand { display: flex; align-items: center; gap: 11px; font: 700 19px "Space Grotesk", sans-serif; letter-spacing: -.5px; }
.cs-home .brand-mark { width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; color: var(--bg); background: linear-gradient(135deg,var(--infra),var(--uv)); box-shadow: 0 0 25px rgba(112,41,99,.2); }
.cs-home .brand-mark span { font-size: 17px; font-weight: 700; }
.cs-home .nav-links { display: flex; align-items: center; gap: 28px; color: var(--muted); font-size: 13px; }
.cs-home .nav-links a:hover { color: var(--text); }
.cs-home .nav-cta, .cs-home .button { display: inline-flex; align-items: center; justify-content: center; gap: 9px; border: 0; border-radius: 999px; padding: 14px 22px; font-size: 24px; font-weight: 700; transition: .2s ease; white-space: nowrap; }
.cs-home .nav-cta, .cs-home .button { color: #FEFEFA; background: linear-gradient(110deg,#DE3163 0%,#702963 100%); box-shadow: 0 8px 26px rgba(112,41,99,.22); }
.cs-home .button:hover, .cs-home .nav-cta:hover { transform: translateY(-2px); filter: brightness(1.08); box-shadow: 0 12px 30px rgba(112,41,99,.28); }
.cs-home .menu-toggle { display: none; border: 1px solid var(--line); background: var(--panel); color: var(--text); border-radius: 10px; padding: 9px 12px; cursor: pointer; }
.cs-home .eyebrow { display: inline-flex; align-items: center; gap: 9px; color: #702963; border: 1px solid rgba(112,41,99,.22); background: #FBE8EE; padding: 7px 12px; border-radius: 999px; text-transform: uppercase; letter-spacing: 1.5px; font-size: 10px; font-weight: 700; }
.cs-home .eyebrow i { width: 7px; height: 7px; border-radius: 50%; background: var(--infra); box-shadow: 0 0 12px rgba(222,49,99,.45); }
.cs-home h1, .cs-home h2, .cs-home h3, .cs-home p { margin-top: 0; }
.cs-home h1, .cs-home h2, .cs-home h3 { font-family: "Space Grotesk", sans-serif; letter-spacing: -.045em; line-height: 1.05; }
.cs-home h1 { max-width: 690px; font-size: clamp(46px,7vw,88px); margin: 24px 0 20px; }
.cs-home h2 { font-size: clamp(34px,4.5vw,57px); margin: 18px 0; }
.cs-home h3 { font-size: 22px; margin-bottom: 10px; }
.cs-home .gradient-text { background: linear-gradient(95deg,#DE3163 0%,#702963 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.cs-home .coral-text { color: var(--infra); font-weight: 800; }
.cs-home .lead { color: #66747C; max-width: 620px; font-size: 17px; line-height: 1.8; }
.cs-home section { padding: 100px 0; }

.cs-home .hero { padding: 78px 0 82px; position: relative; overflow: hidden; }
.cs-home .hero-grid { display: grid; grid-template-columns: .7fr 1.3fr; align-items: center; gap: 32px; }
.cs-home .hero-copy { position: relative; z-index: 1; }
.cs-home .hero-copy .lead { max-width: 560px; }
.cs-home .hero-actions { display: flex; flex-wrap: nowrap; align-items: center; gap: 12px; margin-top: 28px; }
.cs-home .hero-visual { position: relative; width: 100%; }
.cs-home .hero-visual:before { content: ""; position: absolute; inset: 12% 7%; border-radius: 50%; background: rgba(112,41,99,.16); filter: blur(65px); }
.cs-home .hero-visual img { position: relative; width: 100%; border-radius: 22px; box-shadow: 0 30px 90px rgba(0,0,0,.38); }

.cs-home .section-head { max-width: 760px; margin-bottom: 42px; }
.cs-home .section-head.center { text-align: center; margin-left: auto; margin-right: auto; }
.cs-home .section-head.center .lead { margin-left: auto; margin-right: auto; }
.cs-home #shadroch .section-head { max-width: none; margin-bottom: 24px; text-align: left; }
.cs-home .architecture { background: linear-gradient(180deg,rgba(255,255,255,.55),transparent); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.cs-home .architecture-grid { display: grid; grid-template-columns: 1.05fr .95fr; gap: 36px; align-items: center; }
.cs-home .image-frame { padding: 10px; border: 1px solid var(--line); background: linear-gradient(145deg,rgba(112,41,99,.10),rgba(222,49,99,.06)); border-radius: 20px; box-shadow: 0 25px 65px rgba(54,69,79,.12); }
.cs-home .image-frame img { width: 100%; border-radius: 13px; }
.cs-home .layer-list { display: grid; gap: 12px; }
.cs-home .layer { display: flex; gap: 14px; align-items: flex-start; padding: 15px 16px; background: rgba(255,255,255,.62); border: 1px solid var(--line); border-radius: 14px; }
.cs-home .layer-icon { flex: 0 0 34px; width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; color: #702963; background: linear-gradient(135deg,rgba(222,49,99,.18),rgba(112,41,99,.12)); }
.cs-home .layer strong { display: block; font-size: 14px; margin: 1px 0 3px; }
.cs-home .layer small { color: var(--muted); font-size: 12px; }

.cs-home .features-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 44px; align-items: center; }
.cs-home .feature-points { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 26px; }
.cs-home .feature-card { padding: 17px; border: 1px solid var(--line); border-radius: 14px; background: rgba(255,255,255,.62); }
.cs-home .feature-card b { display: block; color: var(--infra); font-size: 19.5px; margin-bottom: 5px; }
.cs-home .feature-card p { margin: 0; color: var(--muted); font-size: 1.24rem !important; line-height: 1.6; }
.cs-home .feature-card .num { color: var(--infra); font: 700 12px "Space Grotesk"; margin-bottom: 9px; }

.cs-home .soc { background: radial-gradient(ellipse at 50% 50%,rgba(112,41,99,.08),transparent 60%),#FBE8EE; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.cs-home .soc-dashboard-title { display: inline-block; color: transparent; background: linear-gradient(100deg,#DE3163,#702963); -webkit-background-clip: text; background-clip: text; }
.cs-home .soc-image { border: 1px solid rgba(112,41,99,.22); border-radius: 18px; padding: 8px; background: #FEFEFA; box-shadow: 0 30px 70px rgba(54,69,79,.14),0 0 55px rgba(112,41,99,.08); }
.cs-home .soc-image img { width: 100%; border-radius: 12px; }
.cs-home .soc-stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-top: 20px; }
.cs-home .stat { padding: 17px; border: 1px solid var(--line); border-radius: 13px; background: rgba(255,255,255,.62); }
.cs-home .stat strong { display: block; font: 700 24px "Space Grotesk"; }
.cs-home .stat span { color: var(--muted); font-size: 11px; }

.cs-home .defense-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: center; }
.cs-home .defense-visual { position: relative; }
.cs-home .defense-visual:after { content: ""; position: absolute; z-index: -1; inset: 10%; background: rgba(222,49,99,.12); filter: blur(65px); border-radius: 50%; }
.cs-home .defense-visual img { border-radius: 18px; border: 1px solid rgba(112,41,99,.18); box-shadow: 0 28px 65px rgba(54,69,79,.16); }
.cs-home .capabilities { display: grid; gap: 14px; margin: 26px 0 30px; }
.cs-home .capability { display: flex; align-items: center; gap: 12px; color: #36454F; font-size: 14px; }
.cs-home .check { display: grid; place-items: center; width: 23px; height: 23px; border-radius: 50%; color: #FEFEFA; background: var(--green); font-size: 13px; font-weight: 800; flex: 0 0 23px; }

/* ---------- Shadroch WAF ---------- */
.cs-home .shadroch { background: linear-gradient(180deg,transparent,rgba(222,49,99,.06) 40%,transparent); border-top: 1px solid var(--line); }
.cs-home .sh-pillars { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-bottom: 22px; }
.cs-home .sh-pillar { padding: 18px; border: 1px solid var(--line); border-radius: 14px; background: rgba(255,255,255,.62); }
.cs-home .sh-pillar .layer-icon { margin-bottom: 12px; }
.cs-home .sh-pillar b { display: block; color: var(--infra); font-size: 21px; margin-bottom: 5px; }
.cs-home .sh-pillar p { margin: 0; color: var(--muted); font-size: .825rem !important; line-height: 1.6; }

.cs-home .sh-bento { display: grid; grid-template-columns: repeat(6,1fr); gap: 14px; padding: 14px; border-radius: 26px; background: #36454F; border: 1px solid rgba(112,41,99,.24); box-shadow: 0 30px 70px rgba(54,69,79,.2); }
.cs-home .sh-card { margin: 0; display: flex; flex-direction: column; gap: 14px; padding: 18px; border-radius: 18px; border: 1px solid rgba(254,254,250,.14); background: linear-gradient(145deg,#702963,#36454F); color: #FEFEFA; overflow: hidden; grid-column: span 3; }
.cs-home .sh-card:nth-child(3), .cs-home .sh-card:nth-child(2) { grid-column: span 3; }
.cs-home .sh-card.sh-hero { grid-column: span 6; }
.cs-home .sh-card.sh-wide { grid-column: span 4; background: linear-gradient(145deg,#481A40,#36454F); }
.cs-home .sh-card.sh-shield { grid-column: span 2; background: linear-gradient(145deg,#702963,#481A40); }
.cs-home .sh-card figcaption h3 { font-size: 19px; margin: 8px 0 6px; color: #fff; }
.cs-home .sh-card figcaption p { margin: 0; font-size: 12.5px; color: #E9D7E0; line-height: 1.6; }
.cs-home .sh-tag { display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; color: #FEFEFA; background: rgba(222,49,99,.28); border: 1px solid rgba(254,254,250,.3); padding: 4px 9px; border-radius: 999px; }
.cs-home .sh-card img { width: 100%; margin-top: auto; border-radius: 12px; border: 1px solid rgba(255,255,255,.08); object-fit: cover; }
.cs-home .sh-cta { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; margin-top: 22px; padding: 26px 28px; border-radius: 20px; border: 1px solid rgba(112,41,99,.18); background: radial-gradient(ellipse at 10% 0%,rgba(222,49,99,.10),transparent 55%),#FEFEFA; }
.cs-home .sh-cta h3 { margin-bottom: 4px; }
.cs-home .sh-cta p { margin: 0; color: var(--muted); font-size: 14px; }

.cs-home footer { border-top: 1px solid var(--line); padding: 26px 0; color: #66747C; font-size: 12px; }
.cs-home .footer-row { display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap; }

@media (max-width: 1000px) {
  .cs-home .sh-pillars { grid-template-columns: 1fr 1fr; }
  .cs-home .sh-card, .cs-home .sh-card.sh-wide, .cs-home .sh-card.sh-shield { grid-column: span 6; }
}
@media (max-width: 850px) {
  .cs-home .hero-grid, .cs-home .architecture-grid, .cs-home .features-grid, .cs-home .defense-grid { grid-template-columns: 1fr; }
  .cs-home .hero { padding-top: 55px; }
  .cs-home .hero-visual { width: 100%; max-width: 720px; margin: 0 auto; }
  .cs-home .architecture-grid { gap: 28px; }
  .cs-home .features-grid { gap: 30px; }
  .cs-home .defense-grid { gap: 32px; }
  .cs-home .nav-links { display: none; position: absolute; top: 76px; left: 0; right: 0; padding: 20px 24px; background: #fff8ed; border-bottom: 1px solid var(--line); flex-direction: column; align-items: flex-start; }
  .cs-home .nav-links.open { display: flex; }
  .cs-home .menu-toggle { display: block; }
  .cs-home .nav-cta { display: none; }
}
@media (max-width: 560px) {
  .cs-home .wrap { width: min(100% - 32px, var(--max)); }
  .cs-home section { padding: 72px 0; }
  .cs-home h1 { font-size: 48px; }
  .cs-home .lead { font-size: 15px; }
  .cs-home .feature-points { grid-template-columns: 1fr; }
  .cs-home .soc-stats { grid-template-columns: 1fr 1fr; }
  .cs-home .sh-pillars { grid-template-columns: 1fr; }
  .cs-home .hero-actions .button { width: auto; flex: 0 0 auto; font-size: 18px; }
}
.cs-home p {
  font-size: clamp(1.65rem, 1.875vw, 1.875rem) !important;
  line-height: 1.65;
}
.cs-home .capability { font-size: clamp(1.3rem, 1.575vw, 1.575rem); }
`;
