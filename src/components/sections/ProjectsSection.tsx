import { useState } from 'react';
import {
  PROJECTS,
  UI_STRINGS,
  type Language,
  type ProjectCategory,
} from '../../data/content';

interface ProjectsSectionProps {
  lang: Language;
}

const FILTER_OPTIONS: Array<{ id: ProjectCategory; key: 'filterAll' | 'filterWeb' | 'filterData' }> = [
  { id: 'all', key: 'filterAll' },
  { id: 'web', key: 'filterWeb' },
  { id: 'data', key: 'filterData' },
];

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0]?.id ?? null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="page" data-page="projects">
      <div className="projects">
        <div className="projects_toolbar" role="tablist" aria-label="Project filters">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={filter === opt.id}
              className={`projects_filterBtn ${filter === opt.id ? 'is-active' : ''}`}
              onClick={() => setFilter(opt.id)}
            >
              {UI_STRINGS[opt.key][lang]}
            </button>
          ))}
        </div>

        <p className="projects_hint">{UI_STRINGS.projectsHint[lang]}</p>

        <div className="project_list">
          {visibleProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            const projectTitle =
              typeof project.title === 'string' ? project.title : project.title[lang];
            return (
              <article key={project.id} className="project_item">
                <button
                  type="button"
                  className="project_trigger"
                  aria-expanded={isExpanded}
                  onClick={() => handleToggle(project.id)}
                >
                  <h2 className="project_title">{projectTitle}</h2>
                  <p className="project_meta">
                    {project.year} / {project.role[lang]}
                  </p>
                </button>

                {isExpanded && (
                  <div className="project_details">
                    <p className="project_desc">{project.description[lang]}</p>

                    <div className="project_techs">
                      {project.techs.map((tech) => (
                        <span key={tech} className="project_tech">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project_actions">
                      {project.isInternal && (
                        <span className="project_internalTag">
                          {UI_STRINGS.internalProject[lang]}
                        </span>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project_actionLink"
                        >
                          {UI_STRINGS.visitLive[lang]} ↗
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project_actionLink"
                        >
                          {UI_STRINGS.sourceCode[lang]} ↗
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
