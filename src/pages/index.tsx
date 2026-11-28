import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ProjectCard from '../components/ProjectCard';
import PlatformCard from '../components/PlatformCard';
import {projects, byName} from '../data/catalog';
import {corePlatforms, crossPlatforms, journey} from '../data/platforms';

const Chips = ({names}: {names: string[]}) => names.length
  ? <>{names.map(n => { const t = byName(n); return t ? <Link key={n} className="chip-link" to={t.projectUrl}>{n}</Link> : null; })}</>
  : <em>Guide</em>;

export default function Home() {
  return <Layout title="Private cloud, out of the fog" description="Guides, tools and labs for private clouds powered by Hyper-V and Azure Local, with Azure Arc and hybrid operations across both.">
    <main>
      <section className="home-hero"><div className="container hero-in">
        <div>
          <p className="eyebrow">Private and hybrid cloud engineering</p>
          <h1>Private cloud, out of the fog.</h1>
          <p className="lead">Guides, tools and labs for private clouds powered by <b>Hyper-V</b> and <b>Azure Local</b>, with Azure Arc and hybrid operations across both: from the first discovery session to day 2.</p>
          <div className="cta"><Link className="btn primary" to="/hyper-v/">◫ Hyper-V private cloud</Link><Link className="btn primary" to="/azure-local/">▦ Azure Local</Link><Link className="btn" to="/compare/">Compare them</Link></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="fog f1"/><div className="fog f2"/><div className="fog f3"/>
          <div className="layers"><span className="l-top">Day 2 · Azure Arc · Monitoring · Automation</span><div className="l-mid"><span>Hyper-V<small>Windows Server</small></span><span>Azure Local<small>Managed from Azure</small></span></div><span className="l-base">Your hardware: servers, network, storage</span></div>
        </div>
      </div></section>

      <section className="container block"><div className="block-head"><h2>Choose your private cloud</h2><Link to="/compare/">Compare Hyper-V and Azure Local →</Link></div>
        <div className="grid g2">{corePlatforms.map(p => <div key={p.id} className="choose-card">
          <div className="choose-head"><span className="pi big" aria-hidden="true">{p.icon}</span><div><h3>{p.name}</h3><span className="kicker">{p.kicker}</span></div></div>
          <p>{p.summary}</p>
          <ul className="ticks">{p.points.map(x => <li key={x}>{x}</li>)}</ul>
          <div className="cta"><Link className="btn primary" to={p.route}>Explore {p.name}</Link><Link className="btn" to={p.guides[0].to}>{p.guides[0].title}</Link></div>
          <small className="muted">{projects.filter(t => t.platformTags.includes(p.tag)).length} tools</small>
        </div>)}</div>
      </section>

      <section className="container block"><div className="block-head"><h2>Across both</h2></div>
        <div className="grid g2">{crossPlatforms.map(p => <PlatformCard key={p.id} platform={p}/>)}</div>
      </section>

      <section className="container block"><div className="block-head"><h2>One journey, two platforms</h2><span className="muted">The same stages, with the tools for each</span></div>
        <ol className="journey">{journey.map((s, i) => <li key={s.stage}><span className="jn">{i + 1}</span><b>{s.stage}</b>
          <div className="jrow"><small>◫ Hyper-V</small><Chips names={s.hyperV}/></div>
          <div className="jrow"><small>▦ Azure Local</small><Chips names={s.azureLocal}/></div>
        </li>)}</ol>
      </section>

      <section className="container block"><div className="block-head"><h2>Featured tools</h2><Link to="/tools/">All {projects.length} tools →</Link></div>
        <div className="grid g3">{projects.filter(p => p.featured).map(p => <ProjectCard key={p.name} project={p}/>)}</div>
      </section>
    </main>
  </Layout>;
}