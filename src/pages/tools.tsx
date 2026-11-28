import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ProjectCard from '../components/ProjectCard';
import {projects, platforms, maturities} from '../data/catalog';

export default function Tools() {
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('All platforms');
  const [maturity, setMaturity] = useState('Any maturity');
  const visible = useMemo(() => projects.filter(p =>
    (platform === 'All platforms' || p.platformTags.includes(platform)) &&
    (maturity === 'Any maturity' || p.maturity === maturity) &&
    `${p.name} ${p.summary} ${p.platformTags.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase())), [query, platform, maturity]);
  const reset = () => {setQuery(''); setPlatform('All platforms'); setMaturity('Any maturity');};
  return <Layout title="Tools" description="Tools for private clouds powered by Hyper-V and Azure Local, and for Azure Arc and hybrid operations.">
    <main>
      <section className="page-hero"><div className="container">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><b>Tools</b></nav>
        <h1>Tools</h1><p className="lead">Every tool for both private clouds and across them, with its docs and source.</p>
      </div></section>
      <section className="container block">
        <div className="catalog-controls">
          <div><label htmlFor="tool-search">Search tools</label><input id="tool-search" type="search" placeholder="Name, platform, or purpose…" value={query} onChange={e => setQuery(e.target.value)}/></div>
          <div><label htmlFor="platform-filter">Platform</label><select id="platform-filter" value={platform} onChange={e => setPlatform(e.target.value)}>{['All platforms', ...platforms].map(o => <option key={o}>{o}</option>)}</select></div>
          <div><label htmlFor="maturity-filter">Maturity</label><select id="maturity-filter" value={maturity} onChange={e => setMaturity(e.target.value)}>{['Any maturity', ...maturities].map(o => <option key={o}>{o}</option>)}</select></div>
        </div>
        <p className="result-count" role="status" aria-live="polite">{visible.length} {visible.length === 1 ? 'tool' : 'tools'} found</p>
        {visible.length ? <div className="grid g3">{visible.map(p => <ProjectCard key={p.name} project={p}/>)}</div>
          : <div className="empty-state"><h2>No tools match yet.</h2><p>Try another search or show all platforms.</p><button className="btn primary" onClick={reset}>Reset filters</button></div>}
      </section>
    </main>
  </Layout>;
}