import React, { useState, useEffect, useRef } from 'react';
import { NAV_ITEMS } from '../../constants';

/**
 * SHADROCH — AI-Powered Web Application Firewall
 * Product display & interactive demo page for GraceSoft / Elshaddai Cloud Solutions
 * Built on the Azure PCI DSS Compliance Dashboard foundation
 */

// ==================== TYPES ====================
interface Finding {
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  area: string;
  age: number;
  owner: string;
  status: 'Open' | 'In Progress' | 'Remediated';
}

// ==================== MOCK DATA (from original dashboard) ====================
const findingsData: Finding[] = [
  { title: 'NSG allows RDP from any source (0.0.0.0/0)', severity: 'Critical', area: 'Network', age: 47, owner: 'Network Team', status: 'Open' },
  { title: 'Privileged user without MFA registration', severity: 'Critical', area: 'Identity', age: 32, owner: 'Identity Team', status: 'In Progress' },
  { title: 'Storage account allows public blob access', severity: 'Critical', area: 'Data', age: 28, owner: 'Cloud Ops', status: 'Open' },
  { title: 'Key Vault diagnostic logs not enabled', severity: 'High', area: 'Logging', age: 61, owner: 'Security', status: 'Open' },
  { title: 'SQL Server missing TDE', severity: 'High', area: 'Data', age: 19, owner: 'DBA', status: 'In Progress' },
  { title: 'Overly permissive Azure role assignment', severity: 'High', area: 'Identity', age: 14, owner: 'Identity Team', status: 'Open' },
  { title: 'Activity Log not exported for 6-month retention', severity: 'High', area: 'Logging', age: 9, owner: 'Cloud Ops', status: 'Open' },
  { title: 'NSG allows SSH from internet', severity: 'Critical', area: 'Network', age: 41, owner: 'Network Team', status: 'Open' },
  { title: 'Defender for Servers not enabled on 2 VMs', severity: 'Medium', area: 'Posture', age: 22, owner: 'Security', status: 'Open' },
  { title: 'Conditional Access policy gap for guest users', severity: 'Medium', area: 'Identity', age: 11, owner: 'Identity Team', status: 'In Progress' },
];

const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
const weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'];

// ==================== FEATURE DATA ====================
const aiFeatures = [
  {
    title: 'Real-Time Risk Scoring & Anomaly Detection',
    description:
      'Instead of rigid single-rule triggers that cause false positives, SHADROCH evaluates multiple signals per request and assigns a dynamic risk score — blocking a high-risk SQL injection at 90 while letting a benign chatbot prompt through at 7.',
    icon: '🎯',
    color: 'from-teal-500 to-emerald-500',
    textGradient: 'linear-gradient(110deg, #0f766e, #047857)',
  },
  {
    title: 'Defending Against AI Attackers',
    description:
      'Frontier AI models can rapidly iterate, mutate payloads, and test encodings faster than human hackers. SHADROCH uses adaptive machine learning to spot polymorphic and zero-day exploits in real time.',
    icon: '🛡️',
    color: 'from-indigo-500 to-purple-500',
    textGradient: 'linear-gradient(110deg, #4338ca, #7e22ce)',
  },
  {
    title: 'Sophisticated Bot & Scraper Management',
    description:
      'With bad bots and AI scrapers accounting for massive portions of internet traffic, SHADROCH employs behavioral analysis and device fingerprinting to distinguish human users from automated AI agents.',
    icon: '🤖',
    color: 'from-amber-500 to-orange-500',
    textGradient: 'linear-gradient(110deg, #c2410c, #be123c)',
  },
  {
    title: 'AI Traffic Monetization',
    description:
      'Issue a standard HTTP 402 payment manifest to AI crawlers so humans can browse for free while AI agents pay for content access. Built-in support for modern monetization workflows.',
    icon: '💰',
    color: 'from-rose-500 to-pink-500',
    textGradient: 'linear-gradient(110deg, #be123c, #9d174d)',
  },
  {
    title: 'AI Endpoint Discovery & Agent Protection',
    description:
      'Automatically discover and protect hidden LLM, Model Context Protocol (MCP), and Agent2Agent (A2A) endpoints (shadow APIs) across cloud environments. Secures agentic AI workflows and stops prompt-injection data exfiltration.',
    icon: '🔍',
    color: 'from-cyan-500 to-blue-500',
    textGradient: 'linear-gradient(110deg, #0369a1, #1d4ed8)',
  },
];

// ==================== GLOBAL COMPLIANCE DATA ====================
const complianceRegions = [
  {
    region: 'PCI DSS',
    flag: '💳',
    law: 'Payment Card Industry Data Security Standard v4.0',
    status: 'Global payment security baseline • Core for SHADROCH',
    highlights: [
      'Req 1-2: Network security controls & secure configurations',
      'Req 7-8: Access control, least privilege & strong MFA',
      'Req 10: Detailed logging, monitoring & 6-month retention',
      'Req 11-12: Regular testing, risk assessment & policies',
      'SHADROCH generates continuous, audit-ready evidence packs',
    ],
    color: 'border-emerald-500',
  },
  {
    region: 'India',
    flag: '🇮🇳',
    law: 'DPDP Act 2023 + Rules 2025',
    status: 'Core obligations from 13 May 2027',
    highlights: [
      'Data Fiduciary fully accountable for cloud processors',
      '1-year minimum log & traffic data retention',
      '72-hour detailed breach reporting (once live)',
      'Significant Data Fiduciaries: annual DPIA + audits',
      'Max penalty ₹250 crore per instance',
    ],
    color: 'border-orange-400',
  },
  {
    region: 'Asia-Pacific',
    flag: '🌏',
    law: 'PDPA • PIPA • PIPL • APPI • Privacy Act',
    status: 'Mature + rapidly evolving',
    highlights: [
      'Singapore PDPA: up to 10% local turnover',
      'Korea PIPA: up to 10% revenue (2026 amendments)',
      'China PIPL: strict CBDT security assessments',
      'Australia: Notifiable Data Breaches + whitelist',
      'Rising TIA / localization requirements',
    ],
    color: 'border-blue-400',
  },
  {
    region: 'United States',
    flag: '🇺🇸',
    law: 'HIPAA • CCPA/CPRA • FedRAMP • SOC 2',
    status: 'Sectoral + state patchwork',
    highlights: [
      'HIPAA: BAAs required for cloud PHI processors',
      'CCPA/CPRA + 20+ state privacy laws',
      'FedRAMP for federal cloud workloads',
      'SOC 2 de-facto for SaaS / cloud providers',
      'CLOUD Act exposure for non-US customers',
    ],
    color: 'border-indigo-400',
  },
  {
    region: 'Canada',
    flag: '🇨🇦',
    law: 'PIPEDA + Quebec Law 25 + Provincial',
    status: 'Principles-based + strengthening',
    highlights: [
      'PIPEDA: 10 Fair Information Principles',
      'Real risk of significant harm breach trigger',
      'Quebec Law 25: PIA for transfers, stronger rights',
      'No strict residency but accountability remains',
      'CLOUD Act risk with US-parented providers',
    ],
    color: 'border-red-400',
  },
  {
    region: 'Europe',
    flag: '🇪🇺',
    law: 'GDPR • NIS2 • DORA',
    status: 'Most mature convergent stack',
    highlights: [
      'GDPR: 4% global turnover / €20M max',
      'NIS2: risk mgmt + 24h early warning for critical sectors',
      'DORA (finance): ICT third-party register & resilience',
      'Data residency ≠ sovereignty (CLOUD Act concern)',
      '60-70% control overlap across the three frameworks',
    ],
    color: 'border-teal-400',
  },
];

// ==================== SIMPLE CHART COMPONENT (Canvas-based) ====================
const MiniChart: React.FC<{
  type: 'line' | 'bar' | 'doughnut';
  labels: string[];
  datasets: { label?: string; data: number[]; color: string; fill?: boolean }[];
  height?: number;
}> = ({ type, labels, datasets, height = 180 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, rect.width, height);

    if (type === 'doughnut') {
      const data = datasets[0].data;
      const colors = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'];
      const total = data.reduce((a, b) => a + b, 0);
      let start = -0.5 * Math.PI;
      const cx = rect.width / 2;
      const cy = height / 2;
      const r = Math.min(cx, cy) - 20;
      data.forEach((val, i) => {
        const angle = (val / total) * 2 * Math.PI;
        ctx.beginPath();
        ctx.arc(cx, cy, r, start, start + angle);
        ctx.arc(cx, cy, r * 0.62, start + angle, start, true);
        ctx.closePath();
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        start += angle;
      });
      return;
    }

    // Line / Bar
    const padding = { top: 20, right: 10, bottom: 30, left: 40 };
    const chartW = rect.width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;
    const allValues = datasets.flatMap((d) => d.data);
    const maxVal = Math.max(...allValues) * 1.1 || 1;
    const minVal = 0;

    // Grid
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(padding.left + chartW, y);
      ctx.stroke();
    }

    datasets.forEach((ds) => {
      const points = ds.data.map((v, i) => ({
        x: padding.left + (i / (labels.length - 1 || 1)) * chartW,
        y: padding.top + chartH - ((v - minVal) / (maxVal - minVal)) * chartH,
      }));

      if (type === 'line') {
        ctx.beginPath();
        ctx.strokeStyle = ds.color;
        ctx.lineWidth = 2.5;
        points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
        if (ds.fill) {
          ctx.lineTo(points[points.length - 1].x, padding.top + chartH);
          ctx.lineTo(points[0].x, padding.top + chartH);
          ctx.closePath();
          ctx.fillStyle = ds.color + '22';
          ctx.fill();
        }
        points.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = ds.color;
          ctx.fill();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        });
      } else {
        // bar
        const barW = (chartW / labels.length) * 0.6;
        ds.data.forEach((v, i) => {
          const x = padding.left + (i + 0.5) * (chartW / labels.length) - barW / 2;
          const h = ((v - minVal) / (maxVal - minVal)) * chartH;
          const y = padding.top + chartH - h;
          ctx.fillStyle = ds.color;
          ctx.beginPath();
          ctx.roundRect(x, y, barW, h, 4);
          ctx.fill();
        });
      }
    });

    // Labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    labels.forEach((l, i) => {
      const x = padding.left + (i / (labels.length - 1 || 1)) * chartW;
      ctx.fillText(l, x, height - 8);
    });
  }, [type, labels, datasets, height]);

  return <canvas ref={canvasRef} style={{ width: '100%', height }} className="rounded" />;
};

// ==================== MAIN COMPONENT ====================
const CloudSecurityPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'identity' | 'posture' | 'audit'>('identity');
  const [demoMode, setDemoMode] = useState(false);
  const [dateRange, setDateRange] = useState('90');
  const demoRef = useRef<HTMLDivElement>(null);

  const scrollToDemo = () => {
    setDemoMode(true);
    setTimeout(() => {
      demoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const severityBadge = (sev: string) => {
    if (sev === 'Critical') return 'bg-red-100 text-red-800';
    if (sev === 'High') return 'bg-amber-100 text-amber-800';
    return 'bg-sky-100 text-sky-800';
  };

  const statusBadge = (st: string) => {
    if (st === 'Open') return 'bg-red-100 text-red-800';
    return 'bg-amber-100 text-amber-800';
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* ========== HEADER ========== */}
      <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
          <div className="flex items-center gap-4">
            <a href="/" aria-label="Elshaddai Cloud Solutions home" className="shrink-0 rounded-lg bg-white px-2 py-1">
              <img src="/images/logo3.png" alt="Elshaddai Cloud Solutions" className="h-10 w-20 object-contain" />
            </a>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center font-bold text-lg shadow-lg shadow-teal-500/30">
              S
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">SHADROCH</h1>
              <p className="text-xs text-slate-400">AI-Powered Web Application Firewall • Superintelligence Security</p>
            </div>
          </div>
          <nav aria-label="Main navigation" className="order-3 flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-slate-200 lg:order-none lg:w-auto lg:flex-1">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-teal-300">{item.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Protection Active
            </span>
            <button
              onClick={scrollToDemo}
              className="bg-teal-500 hover:bg-teal-400 text-white text-sm font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 transition shadow-lg shadow-teal-500/25"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Use Demo
            </button>
          </div>
        </div>
      </header>

      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              Next-Generation AI WAF • Now in Production
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
              Stop AI Attackers.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-300">
                Protect Agentic Workflows.
              </span>
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl">
              SHADROCH is the superintelligence web application firewall that scores every request in real time,
              discovers hidden LLM & MCP endpoints, blocks polymorphic AI attacks, and turns AI crawler traffic into revenue —
              while giving you full Azure PCI DSS audit evidence out of the box.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToDemo}
                className="bg-teal-500 hover:bg-teal-400 text-white font-semibold px-8 py-3.5 rounded-xl shadow-xl shadow-teal-500/30 transition flex items-center gap-2"
              >
                Launch Interactive Demo
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <a
                href="#features"
                className="bg-white/10 hover:bg-white/15 backdrop-blur border border-white/20 text-white font-medium px-8 py-3.5 rounded-xl transition"
              >
                Explore Capabilities
              </a>
            </div>
          </div>

          {/* Floating KPI cards */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Risk Score Accuracy', value: '99.4%' },
              { label: 'Zero-day Detection', value: '< 12ms' },
              { label: 'AI Bot Blocking', value: '97.8%' },
              { label: 'PCI Evidence Ready', value: '91%' },
            ].map((kpi) => (
              <div key={kpi.label} className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-4">
                <p className="text-2xl md:text-3xl font-bold text-teal-300">{kpi.value}</p>
                <p className="text-xs text-slate-400 mt-1">{kpi.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== AI FEATURES ========== */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What Modern AI-Powered WAFs Do</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            SHADROCH goes far beyond classic rule engines. It is built for the era of frontier models, agentic systems, and AI-generated traffic.
          </p>
        </div>

        <figure className="mb-10 overflow-hidden rounded-2xl border border-cyan-900/20 bg-[#082531] p-2 shadow-xl">
          <img
            src="/images/shadroch-ai-waf-architecture.png"
            alt="SHADROCH AI application protection platform architecture, showing edge security, risk scoring, policy enforcement, and governance layers"
            className="h-auto w-full rounded-xl"
            loading="lazy"
          />
        </figure>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {aiFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feat.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}
              >
                {feat.icon}
              </div>
              <h4
                className="text-[1.6875rem] font-semibold mb-2 leading-tight bg-clip-text text-transparent"
                style={{ backgroundImage: feat.textGradient }}
              >
                {feat.title}
              </h4>
              <p
                className="text-[1.3125rem] leading-relaxed bg-clip-text text-transparent"
                style={{ backgroundImage: feat.textGradient }}
              >
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== GLOBAL COMPLIANCE ========== */}
      <section id="compliance" className="bg-slate-50 py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold mb-4">
              Global Coverage • PCI DSS First
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Cloud, PCI DSS & Data Protection Compliance
            </h3>
            <p className="text-slate-600 max-w-3xl mx-auto">
              SHADROCH is purpose-built for <strong>PCI DSS</strong> evidence collection while also helping organizations meet the security, logging, breach-notification and audit requirements of India’s DPDP, Asia-Pacific privacy laws, US sectoral rules, Canada’s PIPEDA, and Europe’s GDPR + NIS2 + DORA stack.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {complianceRegions.map((reg) => (
              <div
                key={reg.region}
                className={`bg-white rounded-2xl border-t-4 ${reg.color} border border-slate-200 p-6 shadow-sm hover:shadow-lg transition`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{reg.flag}</span>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{reg.region}</h4>
                    <p className="text-xs text-slate-500 font-medium">{reg.law}</p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-teal-700 mb-4 bg-teal-50 inline-block px-2 py-0.5 rounded">
                  {reg.status}
                </p>
                <ul className="space-y-2">
                  {reg.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <svg className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
            <h4 className="text-lg font-semibold text-slate-900 mb-3">How SHADROCH Supports PCI DSS & Global Regimes</h4>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-700">
              <div>
                <p className="font-medium text-slate-900 mb-1">Evidence & Logging</p>
                <p>Continuous collection of activity logs, policy compliance, Secure Score trends and SHA-256-hashed evidence packs that map directly to PCI DSS Req 10 (logging), DPDP 1-year retention, GDPR Art. 32, NIS2 and DORA ICT incident requirements.</p>
              </div>
              <div>
                <p className="font-medium text-slate-900 mb-1">Risk & Exposure Visibility</p>
                <p>Real-time network exposure, privileged identity gaps, public endpoint detection and AI-driven risk scoring help satisfy “reasonable security safeguards” across DPDP, PIPEDA, HIPAA Security Rule and NIS2 risk-management duties.</p>
              </div>
              <div>
                <p className="font-medium text-slate-900 mb-1">Audit-Ready Export</p>
                <p>One-click Audit Pack (PDF + CSV + hashes) accelerates responses to Data Protection Board, OPC, OCR, national CSIRTs and financial supervisors under DORA.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PRODUCT POSITIONING ========== */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Built for Azure • Ready for PCI DSS</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                SHADROCH is native to the Microsoft cloud. It continuously collects evidence from Microsoft Graph,
                Defender for Cloud, Resource Graph, Policy Insights, Network Watcher and Azure Monitor —
                giving auditors a six-month, SHA-256-hashed evidence pack with a single click.
              </p>
              <ul className="space-y-3 text-sm">
                {[
                  'Secure Score trend & recommendation tracking',
                  'MFA coverage & privileged identity risk',
                  'NSG / public endpoint exposure analysis',
                  'Activity Log critical operations monitoring',
                  'Automated audit pack export (PDF + CSV + hashes)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/80 rounded-2xl border border-slate-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-300">Live Secure Score</span>
                <span className="text-xs text-emerald-400">↑ 4.2 pts · 90 days</span>
              </div>
              <div className="text-5xl font-bold text-teal-400 mb-2">78<span className="text-2xl text-slate-500">/100</span></div>
              <MiniChart
                type="line"
                labels={months}
                datasets={[{ data: [68, 71, 73, 74, 76, 78], color: '#14b8a6', fill: true }]}
                height={140}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========== INTERACTIVE DEMO DASHBOARD ========== */}
      <section ref={demoRef} className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold mb-3">
              Interactive Demo • Read-only
            </div>
            <h3 className="text-3xl font-bold text-slate-900">SHADROCH Control Center</h3>
            <p className="text-slate-600 mt-1">
              Same data surface used by GraceSoft PCI DSS audits — now powered by SHADROCH AI risk engine.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="180">Last 180 days</option>
            </select>
            <button
              onClick={() => alert('Audit Pack export started.\n\n• PDF executive summary\n• CSV of findings with timestamps\n• Evidence index with SHA-256 hashes\n• Six-month Secure Score & Policy snapshots')}
              className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export Audit Pack
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: 'Secure Score', value: '78', sub: '↑ 4.2 vs 90d', accent: 'text-emerald-600' },
            { label: 'MFA Coverage', value: '94%', sub: '12 privileged gap', accent: 'text-amber-600' },
            { label: 'Policy Compliance', value: '87%', sub: '23 non-compliant', accent: 'text-emerald-600' },
            { label: 'Open Findings', value: '41', sub: '7 Critical · 14 High', accent: 'text-red-600' },
            { label: 'Public Exposure', value: '9', sub: '3 high-risk NSGs', accent: 'text-rose-600' },
            { label: 'Evidence Ready', value: '91%', sub: '6-month retention OK', accent: 'text-slate-500' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{kpi.label}</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">{kpi.value}</p>
              <p className={`text-xs mt-2 font-medium ${kpi.accent}`}>{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Insights */}
        <div className="bg-gradient-to-r from-slate-50 to-teal-50 border border-teal-100 rounded-xl p-5 mb-8">
          <h4 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-xs">i</span>
            SHADROCH Automated Insights
          </h4>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="border-l-3 border-teal-500 pl-3">
              <strong>MFA gap:</strong> 12 privileged accounts still lack successful MFA registration — highest risk for PCI Req 8.
            </li>
            <li className="border-l-3 border-teal-500 pl-3">
              <strong>Secure Score trend:</strong> Improved +4.2 points in 90 days, driven by resolved Defender recommendations on VMs.
            </li>
            <li className="border-l-3 border-teal-500 pl-3">
              <strong>Network:</strong> 3 NSGs still allow 0.0.0.0/0 on ports 3389/22 — immediate review recommended before audit.
            </li>
            <li className="border-l-3 border-teal-500 pl-3">
              <strong>AI WAF:</strong> 1,847 high-risk AI-generated payloads blocked in the last 24 h (avg risk score 87).
            </li>
          </ul>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-slate-200 mb-6">
          {[
            { id: 'identity', label: 'Identity & Access' },
            { id: 'posture', label: 'Posture & Network' },
            { id: 'audit', label: 'Audit Timeline & Evidence' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 text-sm font-medium rounded-t-lg transition ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'identity' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between mb-4">
                <h4 className="text-sm font-semibold">MFA Coverage</h4>
                <span className="text-xs text-slate-400">Microsoft Graph</span>
              </div>
              <MiniChart
                type="doughnut"
                labels={['Registered & Used', 'Registered only', 'No MFA']}
                datasets={[{ data: [82, 12, 6], color: '#10b981' }]}
                height={200}
              />
              <div className="flex justify-center gap-4 mt-3 text-xs">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Used 82%</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Reg only 12%</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> None 6%</span>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between mb-4">
                <h4 className="text-sm font-semibold">Sign-in Volume & Outcome</h4>
                <span className="text-xs text-slate-400">Last 90 days</span>
              </div>
              <MiniChart
                type="bar"
                labels={weeks.slice(0, 8)}
                datasets={[
                  { data: [1240, 1310, 1180, 1420, 1350, 1290, 1510, 1480], color: '#10b981' },
                ]}
                height={200}
              />
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between mb-4">
                <h4 className="text-sm font-semibold">Privileged Role Assignments</h4>
                <span className="text-xs text-slate-400">Standing vs PIM</span>
              </div>
              <MiniChart
                type="bar"
                labels={['G.Admin', 'User', 'Sec', 'Contrib', 'Owner', 'KV']}
                datasets={[{ data: [3, 5, 4, 18, 7, 2], color: '#ef4444' }]}
                height={200}
              />
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between mb-4">
                <h4 className="text-sm font-semibold">Risky Sign-ins Trend</h4>
                <span className="text-xs text-slate-400">Identity Protection</span>
              </div>
              <MiniChart
                type="line"
                labels={weeks.slice(0, 8)}
                datasets={[
                  { data: [4, 3, 7, 2, 5, 6, 3, 8], color: '#ef4444', fill: true },
                  { data: [12, 9, 15, 11, 14, 10, 13, 16], color: '#f59e0b', fill: true },
                ]}
                height={200}
              />
            </div>
          </div>
        )}

        {activeTab === 'posture' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between mb-4">
                <h4 className="text-sm font-semibold">Defender Secure Score (6-month)</h4>
                <span className="text-xs text-slate-400">Microsoft Defender</span>
              </div>
              <MiniChart
                type="line"
                labels={months}
                datasets={[{ data: [68, 71, 73, 74, 76, 78], color: '#0d9488', fill: true }]}
                height={200}
              />
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between mb-4">
                <h4 className="text-sm font-semibold">Active Recommendations by Severity</h4>
                <span className="text-xs text-slate-400">Click to filter</span>
              </div>
              <MiniChart
                type="bar"
                labels={['Critical', 'High', 'Medium', 'Low']}
                datasets={[{ data: [7, 14, 12, 8], color: '#ef4444' }]}
                height={200}
              />
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between mb-4">
                <h4 className="text-sm font-semibold">Azure Policy Compliance</h4>
                <span className="text-xs text-slate-400">Policy Insights</span>
              </div>
              <MiniChart
                type="bar"
                labels={['Sec Base', 'PCI DSS', 'Network', 'Identity', 'Logging', 'Data']}
                datasets={[{ data: [92, 84, 79, 91, 88, 86], color: '#0d9488' }]}
                height={200}
              />
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between mb-4">
                <h4 className="text-sm font-semibold">Network Exposure Risk</h4>
                <span className="text-xs text-slate-400">NSGs & Public Endpoints</span>
              </div>
              <MiniChart
                type="doughnut"
                labels={['Secure', 'Restricted', 'High-risk', 'Public']}
                datasets={[{ data: [64, 18, 9, 9], color: '#10b981' }]}
                height={200}
              />
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <div className="flex justify-between mb-4">
                  <h4 className="text-sm font-semibold">Six-Month Findings & Remediation Trend</h4>
                  <span className="text-xs text-slate-400">Open vs Closed</span>
                </div>
                <MiniChart
                  type="line"
                  labels={months}
                  datasets={[
                    { data: [58, 52, 49, 47, 44, 41], color: '#ef4444', fill: true },
                    { data: [12, 18, 22, 27, 31, 38], color: '#10b981', fill: true },
                  ]}
                  height={220}
                />
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <div className="flex justify-between mb-4">
                  <h4 className="text-sm font-semibold">Evidence Completeness</h4>
                  <span className="text-xs text-slate-400">By control family</span>
                </div>
                <div className="space-y-3 mt-4">
                  {[
                    { name: 'Identity', pct: 94 },
                    { name: 'Network', pct: 82 },
                    { name: 'Logging', pct: 89 },
                    { name: 'Policy', pct: 91 },
                    { name: 'Data', pct: 87 },
                    { name: 'Access', pct: 96 },
                  ].map((e) => (
                    <div key={e.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span>{e.name}</span>
                        <span className="font-medium">{e.pct}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500 rounded-full" style={{ width: `${e.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Findings Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h4 className="text-sm font-semibold">Top Open Findings (Risk × Age)</h4>
                <button className="text-xs text-teal-600 font-medium hover:underline">View all 41 →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="text-left px-5 py-3">Finding</th>
                      <th className="text-left px-5 py-3">Severity</th>
                      <th className="text-left px-5 py-3">Area</th>
                      <th className="text-left px-5 py-3">Age</th>
                      <th className="text-left px-5 py-3">Owner</th>
                      <th className="text-left px-5 py-3">Status</th>
                      <th className="text-left px-5 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {findingsData.map((f, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-5 py-3 font-medium text-slate-800 max-w-xs truncate">{f.title}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${severityBadge(f.severity)}`}>
                            {f.severity}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-slate-600">{f.area}</td>
                        <td className="px-5 py-3 text-slate-600">{f.age}d</td>
                        <td className="px-5 py-3 text-slate-600">{f.owner}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${statusBadge(f.status)}`}>
                            {f.status}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <button
                            className="text-xs text-teal-600 font-medium hover:underline"
                            onClick={() => alert('Drill-to-evidence: exact log / recommendation with timestamp & SHA-256 hash')}
                          >
                            Evidence
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ========== CTA ========== */}
      <section className="bg-gradient-to-r from-teal-600 to-cyan-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to put SHADROCH in front of your APIs?</h3>
          <p className="text-teal-100 mb-8 text-lg">
            Deploy the AI WAF, protect every LLM / MCP / A2A endpoint, and generate PCI DSS evidence automatically.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={scrollToDemo}
              className="bg-white text-teal-700 hover:bg-teal-50 font-semibold px-8 py-3.5 rounded-xl shadow-lg transition"
            >
              Use Demo Now
            </button>
            <button className="bg-teal-800/50 hover:bg-teal-800 border border-teal-400/40 font-medium px-8 py-3.5 rounded-xl transition">
              Request Production Access
            </button>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center font-bold text-white text-sm">
              S
            </div>
            <span>
              <strong className="text-white">SHADROCH</strong> by Elshaddai Cloud Solutions / GraceSoft
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span>Data sources: Microsoft Graph • Resource Graph • Defender for Cloud • Azure Monitor • Policy Insights</span>
            <span className="text-teal-400 font-medium">Read-only • Audit mode</span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-4 text-center text-xs text-slate-500">
          Evidence integrity: SHA-256 hashed • Six-month retention • PCI DSS relevant controls only
        </div>
      </footer>
    </div>
  );
};

export default CloudSecurityPage;
