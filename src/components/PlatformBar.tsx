import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {corePlatforms, crossPlatforms} from '../data/platforms';

export default function PlatformBar() {
  const {pathname} = useLocation();
  const on = (route: string) => pathname.startsWith(route) ? 'on' : undefined;
  return <nav className="platform-bar" aria-label="Platforms"><div className="container">
    <span className="bar-label">Private cloud</span>
    {corePlatforms.map(p => <Link key={p.id} className={on(p.route)} to={p.route}>{p.name}</Link>)}
    <span className="bar-sep" aria-hidden="true"/>
    <span className="bar-label">Across both</span>
    {crossPlatforms.map(p => <Link key={p.id} className={on(p.route)} to={p.route}>{p.name}</Link>)}
    <span className="bar-sep" aria-hidden="true"/>
    <Link className={on('/compare/')} to="/compare/">Compare</Link>
  </div></nav>;
}