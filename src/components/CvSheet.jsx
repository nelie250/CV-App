import { Fragment } from 'react';
import { isShownOn, SECTIONS, TEMPLATES } from '../cv/schema';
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

// Shows the parts that are filled in, with dots between them.
const Dotted = ({ parts }) =>
  parts.filter(Boolean).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && ' · '}
      {part}
    </Fragment>
  ));

const Entry = ({ title, dates, lines, details = '' }) => (
  <article className="cv-entry">
    <div className="cv-entry-head">
      {title.trim() && <h3>{title}</h3>}
      {dates && <span className="cv-dates">{dates}</span>}
    </div>
    {lines.filter(Boolean).map((line, index) => (
      <p key={index} className="cv-subtitle">{line}</p>
    ))}
    {toLines(details).length > 0 && (
      <ul>
        {toLines(details).map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    )}
  </article>
);

// `role` leads, and `place` takes over when there is no role.
const datedEntry = (role, place, item) => ({
  title: role.trim() || place,
  dates: joinText([item.start, item.end], ' – '),
  lines: [joinText([role.trim() ? place : '', item.location], ', ')],
  details: item.details,
});

const link = (value) => value.trim() && <SmartLink value={value} />;

// What each kind of entry shows, as props for Entry.
const ENTRY_PROPS = {
  experience: (job) => datedEntry(job.position, job.company, job),
  education: (course) => datedEntry(course.degree, course.school, course),
  research: (item) => datedEntry(item.title, item.institution, item),
  teaching: (item) => datedEntry(item.role, item.school, item),
  projects: ({ name, link: url, details }) => ({ title: name, lines: [link(url)], details }),
  publications: ({ title, authors, venue, date, link: url }) => ({
    title,
    dates: date.trim(),
    lines: [
      authors.trim(),
      (venue.trim() || url.trim()) && <Dotted parts={[venue.trim(), link(url)]} />,
    ],
  }),
  awards: ({ name, issuer, date }) => ({ title: name, dates: date.trim(), lines: [issuer.trim()] }),
  certifications: ({ name, issuer, date, link: url }) => ({
    title: name,
    dates: date.trim(),
    lines: [(issuer.trim() || url.trim()) && <Dotted parts={[issuer.trim(), link(url)]} />],
  }),
  references: ({ name, position, organisation, email, phone }) => ({
    title: name,
    lines: [
      joinText([position, organisation], ', '),
      (email.trim() || phone.trim()) && (
        <Dotted parts={[email.trim() && <EmailLink value={email} />, phone.trim()]} />
      ),
    ],
  }),
};

const MainSection = ({ id, cv }) => {
  if (id === 'summary') {
    const summary = cv.personal.summary.trim();
    return summary && (
      <Section title="Summary">
        <p className="cv-summary">{summary}</p>
      </Section>
    );
  }
  const section = SECTIONS.find((candidate) => candidate.id === id);
  const entries = cv[id].filter(hasContent);
  if (!isShownOn(cv.type, section) || entries.length === 0) return null;
  return (
    <Section title={section.title}>
      {entries.map((entry) => (
        <Entry key={entry.id} {...ENTRY_PROPS[id](entry)} />
      ))}
    </Section>
  );
};

// `template` overrides the CV's own design, for the design gallery.
const CvSheet = ({ cv, template = cv.template, label, ref }) => {
  const { personal } = cv;
  const skills = cv.skills.filter(({ items }) => toList(items).length > 0);
  const languages = cv.languages.filter(({ language }) => language.trim());
  const hasContacts = ['email', 'phone', 'location', 'website'].some((key) => personal[key].trim());

  // References close the document, so in one-column designs they follow skills.
  const { order, twoColumn } = TEMPLATES.find(({ id }) => id === template);
  const last = twoColumn ? [] : ['references'];
  const renderSections = (ids) => ids.map((id) => <MainSection key={id} id={id} cv={cv} />);

  return (
    <div className="sheet-frame">
      <article
        ref={ref}
        className="sheet"
        data-template={template}
        style={{ '--cv-accent': cv.accent }}
        aria-label={label}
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

        <div className="cv-main">{renderSections(order.filter((id) => !last.includes(id)))}</div>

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

        {last.length > 0 && <div className="cv-main">{renderSections(last)}</div>}
      </article>
    </div>
  );
};

export default CvSheet;
