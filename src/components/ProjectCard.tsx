import React from 'react';
import Link from '@docusaurus/Link';
import type {Project} from '../data/catalog';

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function ProjectCard({project}: {project: Project}) {
  return <article className="tool-card">
    <div className="tool-head">
      <span className="tool-icon" aria-hidden="true">{project.name[0]}</span>
      <div><h3><Link to={project.projectUrl}>{project.name}</Link></h3><small>{project.platformTags.join(' · ')}</small></div>
      <span className={`badge m-${slug(project.maturity)}`}>{project.maturity}</span>
    </div>
    <p>{project.summary}</p>
    <div className="card-links"><Link to={project.documentationUrl}>Docs <span aria-hidden="true">↗</span></Link>{project.sourceUrl && <Link to={project.sourceUrl}>Source <span aria-hidden="true">↗</span></Link>}</div>
  </article>;
}