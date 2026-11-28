import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';

export default function Projects() {
  return <Layout title="Tools" description="The project directory is now the tools catalog.">
    <Head><meta httpEquiv="refresh" content="0; url=/tools/"/><link rel="canonical" href="https://inthefog.cloud/tools/"/></Head>
    <main className="container block"><h1>The project directory is now Tools</h1><p><Link to="/tools/">Go to the tools catalog →</Link></p></main>
  </Layout>;
}