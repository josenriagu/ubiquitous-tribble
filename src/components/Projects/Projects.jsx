import ExternalLink from '../ExternalLink';
import { sizes } from '../../styles/variables';
import { projectList } from './projectList';
import { ProjectTile } from './Projects.styled';

// between the two layout breakpoints
const tabletOnly = `(min-width: ${sizes.tablet}) and (max-width: ${parseFloat(sizes.desktop) - 0.02}px)`;

const columns = ({ full, wide }) => {
  if (full) return { '--d': 12 };
  return wide ? { '--d': 8 } : { '--d': 4, '--t': 6 };
};

const Projects = () => {
  return (
    <>
      {projectList.map((project) => (
        <ProjectTile
          key={project.id}
          className={project.wide ? 'tile wide' : 'tile'}
          style={columns(project)}
          aria-labelledby={`${project.id}-h`}
        >
          <ul className="tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className="pbody">
            <h2 id={`${project.id}-h`}>{project.title}</h2>
            <p className="what">{project.description}</p>
            <p className="plinks">
              {project.links.map((link) => (
                <ExternalLink key={link.href} href={link.href} arrow>
                  {link.text}
                </ExternalLink>
              ))}
              {project.status && (
                <span className="status">{project.status}</span>
              )}
            </p>
          </div>
          <picture>
            {project.shot.tablet && (
              <source
                media={tabletOnly}
                srcSet={project.shot.tablet.srcSet}
                sizes={project.shot.tablet.sizes}
              />
            )}
            <img
              className="pshot"
              style={{ objectPosition: project.shot.position }}
              src={project.shot.src}
              srcSet={project.shot.srcSet}
              sizes={project.shot.sizes}
              alt={project.shot.alt}
              width={project.shot.width}
              height={project.shot.height}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </ProjectTile>
      ))}
    </>
  );
};

export default Projects;
