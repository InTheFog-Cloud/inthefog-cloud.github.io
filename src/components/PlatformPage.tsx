import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ProjectCard from './ProjectCard';
import PlatformCard from './PlatformCard';
import {projects} from '../data/catalog';
import {platformList, corePlatforms, crossPlatforms} from '../data/platforms';

export default function PlatformPage({id}: {id: string}) {
  const p = platformList.find(x => x.id === id)!;
  const tools = projects.filter(t => t.platformTags.includes(p.tag));
  const other = p.core ? corePlatforms.find(x => x.id !== p.id) : undefined;
  const related = p.core ? crossPlatforms : corePlatforms;
  return <Layout title={p.name} description={p.summary}>
    <main>
      <section className="page-hero"><div className="container">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><b>{p.name}</b></nav>
        <p className="eyebrow">{p.kicker}</p>
        <h1><span className="pi big" aria-hidden="true">{p.icon}</span> {p.name}</h1>
        <p className="lead">{p.summary}</p>
        {other && <Link className="switch-link" to="/compare/">Compare with {other.name} →</Link>}
      </div></section>
      {p.points.length > 0 && <section className="container block"><ul className="ticks">{p.points.map(x => <li key={x}>{x}</li>)}</ul></section>}
      <section className="container block"><div className="block-head"><h2>Guides</h2></div>
        <div className="grid g3">{p.guides.map(g => <Link key={g.title} className="card-link guide-card" to={g.to}><h3>{g.title}</h3><p>{g.detail}</p><span className="go">Open →</span></Link>)}</div>
        {p.next && <div className="callout"><b>Coming next.</b> {p.next}</div>}
      </section>
      <section className="container block"><div className="block-head"><h2>{p.name} tools</h2><Link to="/tools/">All tools →</Link></div>
        {tools.length ? <div className="grid g3">{tools.map(t => <ProjectCard key={t.name} project={t}/>)}</div> : <p className="muted">Tools for this platform are in the lab.</p>}
      </section>
      <section className="container block"><div className="block-head"><h2>{p.core ? 'Across both' : 'Works with both private clouds'}</h2></div>
        <div className="grid g2">{related.map(r => <PlatformCard key={r.id} platform={r}/>)}</div>
      </section>
    </main>
  </Layout>;
}