import {
  ABOUT_CONTENT,
  CREDENTIALS,
  EXPERIENCES,
  SKILL_GROUPS,
  type Language,
} from '../../data/content';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section className="page" data-page="about">
      <div className="about">
        <div className="about_wrap">
          <div className="about_lead">
            <p>{ABOUT_CONTENT.intro[lang]}</p>
            <p>{ABOUT_CONTENT.secondary[lang]}</p>
          </div>

          <div>
            <h2 className="editorialBlock_label">{ABOUT_CONTENT.experienceLabel[lang]}</h2>
            <div className="exp_list">
              {EXPERIENCES.map((exp) => (
                <article key={exp.id} className="exp_item">
                  <div className="exp_period">{exp.period[lang]}</div>
                  <div>
                    <h3 className="exp_role">{exp.role[lang]}</h3>
                    <p className="exp_company">{exp.company}</p>
                    <ul className="exp_highlights">
                      {exp.highlights[lang].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="editorialBlock_label">{ABOUT_CONTENT.educationLabel[lang]}</h2>
            <div className="exp_list">
              {CREDENTIALS.map((cred) => (
                <article key={cred.id} className="exp_item">
                  <div className="exp_period">{cred.status[lang]}</div>
                  <div>
                    <h3 className="exp_role">{cred.title[lang]}</h3>
                    <p className="exp_company">{cred.detail[lang]}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="editorialBlock_label">{ABOUT_CONTENT.skillsLabel[lang]}</h2>
            <div className="skills_grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <h3 className="skillGroup_title">{group.label[lang]}</h3>
                  <ul className="skillGroup_list">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
