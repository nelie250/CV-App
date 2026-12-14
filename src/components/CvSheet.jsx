import { Fragment } from 'react';
import { TEMPLATES } from '../cv/schema';
import { hasContent, isEmailValid, joinText, toLines, toList, toUrl } from '../cv/model';

const SmartLink = ({ value }) => {
  const href = toUrl(value);
  const label = value.trim().replace(/^https?:\/\//i, '').replace(/\/$/, '');
  return href ? <a href={href} target="_blank" rel="noreferrer">{label}</a> : label;
};

const EmailLink = ({ value }) => {
  const email = value.trim();
  return isEmailValid(email) ? <a href={`mailto:${email}`}>{email}</a> : email;
};

const Section = ({ title, children }) => (
  <section className="cv-section">
    <h2>{title}</h2>
    <div>{children}</div>
  </section>
);

const Entry = ({ title, dates, subtitle, details }) => (
  <article className="cv-entry">
    <div className="cv-entry-head">
      <h3>{title}</h3>
      {dates && <span className="cv-dates">{dates}</span>}
    </div>
    {subtitle && <p className="cv-subtitle">{subtitle}</p>}
    {details.length > 0 && (
      <ul>
        {details.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    )}
  </article>
);

// A job or a course: `role` leads, and `place` takes over when there is no role.
const DatedEntry = ({ role, place, item }) => (
  <Entry
    title={role.trim() || place}
    dates={joinText([item.start, item.end], ' – ')}
    subtitle={joinText([role.trim() ? place : '', item.location], ', ')}
    details={toLines(item.details)}
  />
);

// `template` overrides the CV's own design, for the design gallery.
const CvSheet = ({ cv, template = cv.template }) => {
  const { personal } = cv;
  const experience = cv.experience.filter(hasContent);
  const education = cv.education.filter(hasContent);
  const projects = cv.projects.filter(hasContent);
  const skills = cv.skills.filter(({ items }) => toList(items).length > 0);
  const languages = cv.languages.filter(({ language }) => language.trim());
  const hasContacts = ['email', 'phone', 'location', 'website'].some((key) => personal[key].trim());

  const { order } = TEMPLATES.find(({ id }) => id === template);

  const mainSections = {
    summary: personal.summary.trim() && (
      <Section title="Summary">
        <p className="cv-summary">{personal.summary.trim()}</p>
      </Section>
    ),
    experience: experience.length > 0 && (
      <Section title="Experience">
        {experience.map((job) => (
          <DatedEntry key={job.id} role={job.position} place={job.company} item={job} />
        ))}
      </Section>
    ),
    education: education.length > 0 && (
      <Section title="Education">
        {education.map((course) => (
          <DatedEntry key={course.id} role={course.degree} place={course.school} item={course} />
        ))}
      </Section>
    ),
    projects: projects.length > 0 && (
      <Section title="Projects">
        {projects.map((project) => (
          <Entry
            key={project.id}
            title={project.name}
            subtitle={project.link.trim() && <SmartLink value={project.link} />}
            details={toLines(project.details)}
          />
        ))}
      </Section>
    ),
  };

  return (
    <div className="sheet-frame">
      <article
        className="sheet"
        data-template={template}
        style={{ '--cv-accent': cv.accent }}
        aria-label="CV preview"
      >
        <header className="cv-header">
          <h1>{personal.name.trim() || 'Your name'}</h1>
          {personal.headline.trim() && <p className="cv-headline">{personal.headline}</p>}
          {hasContacts && (
            <ul className="cv-contacts">
              {personal.email.trim() && <li><EmailLink value={personal.email} /></li>}
              {personal.phone.trim() && <li>{personal.phone}</li>}
              {personal.location.trim() && <li>{personal.location}</li>}
              {personal.website.trim() && <li><SmartLink value={personal.website} /></li>}
            </ul>
          )}
        </header>

        <div className="cv-main">
          {order.map((id) => (
            <Fragment key={id}>{mainSections[id]}</Fragment>
          ))}
        </div>

        {(skills.length > 0 || languages.length > 0) && (
          <div className="cv-side">
            {skills.length > 0 && (
              <Section title="Skills">
                {skills.map(({ id, group, items }) => (
                  <p key={id} className="cv-skill">
                    {group.trim() && <strong>{group.trim()}: </strong>}
                    {toList(items).map((item, index) => (
                      <Fragment key={index}>
                        {index > 0 && <span className="cv-comma">, </span>}
                        <span className="cv-tag">{item}</span>
                      </Fragment>
                    ))}
                  </p>
                ))}
              </Section>
            )}
            {languages.length > 0 && (
              <Section title="Languages">
                <ul className="cv-languages">
                  {languages.map(({ id, language, level }) => (
                    <li key={id}>
                      {language.trim()}
                      {level && <span> ({level.toLowerCase()})</span>}
                    </li>
                  ))}
                </ul>
              </Section>
            )}
          </div>
        )}
      </article>
    </div>
  );
};

export default CvSheet;
