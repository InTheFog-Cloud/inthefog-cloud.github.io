import React from 'react';
import Link from '@docusaurus/Link';
import type {Platform} from '../data/platforms';

export default function PlatformCard({platform}: {platform: Platform}) {
  return <Link className="card-link plat-card" to={platform.route}>
    <span className="pi big" aria-hidden="true">{platform.icon}</span>
    <h3>{platform.name}</h3><span className="kicker">{platform.kicker}</span>
    <p>{platform.summary}</p>
  </Link>;
}