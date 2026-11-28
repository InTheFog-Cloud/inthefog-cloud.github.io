import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import PlatformCard from '../components/PlatformCard';
import {comparison, crossPlatforms} from '../data/platforms';

export default function Compare() {
  return <Layout title="Hyper-V or Azure Local?" description="Compare private clouds powered by Hyper-V and by Azure Local.">
    <main>
      <section className="page-hero"><div className="container">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><b>Compare</b></nav>
        <p className="eyebrow">Private cloud</p><h1>Hyper-V or Azure Local?</h1>
        <p className="lead">Both run your VMs on your own hardware with failover clustering. They differ in how they are licensed, managed, updated and connected to Azure.</p>
      </div></section>
      <section className="container block"><div className="table-wrap"><table className="compare-table">
        <thead><tr><th scope="col"><span className="sr-only">Topic</span></th><th scope="col"><span className="pi" aria-hidden="true">◫</span> Hyper-V</th><th scope="col"><span className="pi" aria-hidden="true">▦</span> Azure Local</th></tr></thead>
        <tbody>{comparison.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
        <tfoot><tr><td/><td><Link className="btn primary" to="/hyper-v/">Explore Hyper-V</Link></td><td><Link className="btn primary" to="/azure-local/">Explore Azure Local</Link></td></tr></tfoot>
      </table></div>
      <p className="muted">A summary. For current requirements, see <Link to="https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/overview">Hyper-V</Link> and <Link to="https://learn.microsoft.com/en-us/azure/azure-local/overview">Azure Local</Link> on Microsoft Learn.</p></section>
      <section className="container block"><div className="block-head"><h2>Across both</h2></div><div className="grid g2">{crossPlatforms.map(p => <PlatformCard key={p.id} platform={p}/>)}</div></section>
    </main>
  </Layout>;
}