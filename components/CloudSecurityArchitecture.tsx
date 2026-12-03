import React from 'react';
import { Activity, Database, Globe, KeyRound, Network, Server, ShieldCheck } from 'lucide-react';
import './cloud-security-architecture.css';

const CloudSecurityArchitecture: React.FC = () => (
  <section className="home-security-architecture" aria-labelledby="home-security-architecture-title">
    <div className="home-security-architecture-inner">
      <header className="home-security-architecture-heading">
        <span>SECURE BY DESIGN</span>
        <h2 id="home-security-architecture-title">Cloud Security Architecture</h2>
        <p>Interactive security flow · Conceptual architecture</p>
      </header>

      <div className="home-security-flow">
        <article className="security-flow-node security-flow-internet">
          <Globe aria-hidden="true" />
          <h3>Public Internet</h3>
          <p>Users · APIs · External traffic</p>
        </article>
        <span className="security-flow-arrow" aria-hidden="true">↓</span>

        <article className="security-flow-node security-flow-edge">
          <ShieldCheck aria-hidden="true" />
          <h3>Cloud Edge Security</h3>
          <p>Azure Front Door · WAF · DDoS Protection</p>
        </article>
        <span className="security-flow-arrow" aria-hidden="true">↓</span>

        <article className="security-flow-node security-flow-zero-trust">
          <Network aria-hidden="true" />
          <h3>Zero Trust Network Layer</h3>
          <p>NSG · Firewall · Private Endpoints · Network Segmentation</p>
        </article>
        <span className="security-flow-arrow" aria-hidden="true">↓</span>

        <div className="security-flow-pair">
          <article className="security-flow-node security-flow-compute">
            <Server aria-hidden="true" />
            <h3>Private Compute</h3>
            <p>VMs · AKS · Containers</p>
          </article>
          <article className="security-flow-node security-flow-identity">
            <KeyRound aria-hidden="true" />
            <h3>Identity &amp; Secrets</h3>
            <p>Entra ID · RBAC · Key Vault</p>
          </article>
        </div>
        <span className="security-flow-arrow" aria-hidden="true">↓</span>

        <article className="security-flow-node security-flow-data">
          <Database aria-hidden="true" />
          <h3>Protected Data Layer</h3>
          <p>Private SQL · Storage · Encryption · Backup</p>
        </article>

        <div className="security-flow-monitoring">
          <Activity aria-hidden="true" />
          <h3>Centralized Security Monitoring</h3>
          <p>Microsoft Defender for Cloud · Microsoft Sentinel · Log Analytics · Audit Trails</p>
          <span>Continuous monitoring</span>
        </div>
      </div>
    </div>
  </section>
);

export default CloudSecurityArchitecture;
