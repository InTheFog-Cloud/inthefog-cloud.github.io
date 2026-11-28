import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function About() {
  return <Layout title="About" description="The idea behind InTheFog: private clouds powered by Hyper-V and Azure Local.">
    <main>
      <section className="page-hero"><div className="container">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><b>About</b></nav>
        <p className="eyebrow">About InTheFog</p><h1>A clearer route through private cloud.</h1>
        <p className="lead">Private clouds span hardware, platforms and operating models. Their guidance and tools should be easier to find.</p>
      </div></section>
      <section className="container block prose">
        <h2>Two private clouds, and what runs across both</h2>
        <p>InTheFog is maintained by Kristopher Turner through Hybrid Cloud Solutions. It covers private clouds powered by <Link to="/hyper-v/">Hyper-V</Link> and by <Link to="/azure-local/">Azure Local</Link> as equal platforms, with <Link to="/azure-arc/">Azure Arc</Link> and <Link to="/operations/">hybrid operations</Link> across both.</p>
        <h2>Useful information, deliberately published</h2>
        <p>Every tool in the catalog is reviewed for relevance, public availability, and a working documentation destination. Maturity labels come from each project. Each project keeps its own source and documentation.</p>
        <h2>Explore</h2>
        <p>Browse the <Link to="/tools/">tools</Link>, <Link to="/compare/">compare the two platforms</Link>, read the <Link to="/docs/">documentation</Link>, or visit <Link to="https://azurelocal.cloud">azurelocal.cloud</Link> and <Link to="https://labs.hybridsolutions.cloud">HCS Labs</Link>.</p>
      </section>
    </main>
  </Layout>;
}