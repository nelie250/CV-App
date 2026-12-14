import { LANGUAGES } from './languages';

export const LANGUAGE_LEVELS = ['Native', 'Fluent', 'Professional', 'Intermediate', 'Basic'];

// Both types share the same data. Sections marked `cvOnly` are hidden on a resume.
export const DOCUMENT_TYPES = [
  { id: 'resume', label: 'Resume', note: '1 or 2 pages, with only what matters for the job you want.' },
  {
    id: 'cv',
    label: 'CV',
    note: 'Your full history at any length. Adds research, publications, teaching, awards, certifications and references.',
  },
];

// A resume should not be longer than this.
export const MAX_RESUME_PAGES = 2;

const CLOSING = ['awards', 'certifications', 'references'];
const EXPERIENCE_FIRST = ['summary', 'experience', 'education', 'research', 'publications', 'teaching', 'projects', ...CLOSING];
const ACADEMIC_ORDER = ['summary', 'education', 'research', 'publications', 'teaching', 'experience', 'projects', ...CLOSING];
const STUDENT_ORDER = ['summary', 'education', 'projects', 'research', 'publications', 'experience', 'teaching', ...CLOSING];

// `order` is the order of the main sections, and `twoColumn` marks designs with
// skills beside them. The look of each design is in src/styles/designs.css,
// under [data-template='<id>'].
export const TEMPLATES = [
  { id: 'classic', label: 'Classic', note: 'Centred serif, suits any job', order: EXPERIENCE_FIRST },
  { id: 'sidebar', label: 'Sidebar', note: 'Skills in a side column', order: EXPERIENCE_FIRST, twoColumn: true },
  { id: 'plain', label: 'Plain', note: 'Section titles on the left', order: EXPERIENCE_FIRST },
  { id: 'banner', label: 'Banner', note: 'Name on a block of colour', order: EXPERIENCE_FIRST },
  { id: 'panel', label: 'Panel', note: 'Solid colour column for skills', order: EXPERIENCE_FIRST, twoColumn: true },
  { id: 'timeline', label: 'Timeline', note: 'Jobs along a dated line', order: EXPERIENCE_FIRST },
  { id: 'student', label: 'Student', note: 'Education and projects first', order: STUDENT_ORDER },
  { id: 'academic', label: 'Academic', note: 'Education first, dates on the left', order: ACADEMIC_ORDER },
  { id: 'elegant', label: 'Elegant', note: 'Light lettering, centred titles', order: EXPERIENCE_FIRST },
  { id: 'bold', label: 'Bold', note: 'Very large name, heavy titles', order: EXPERIENCE_FIRST },
  { id: 'developer', label: 'Developer', note: 'Monospaced, like a code editor', order: EXPERIENCE_FIRST },
  { id: 'compact', label: 'Compact', note: 'Small text, fits more on a page', order: EXPERIENCE_FIRST },
];

export const ACCENTS = [
  { value: '#1f4e79', label: 'Ink blue' },
  { value: '#1d6152', label: 'Pine' },
  { value: '#8a2f3c', label: 'Garnet' },
  { value: '#5b3f86', label: 'Plum' },
  { value: '#2b2f36', label: 'Graphite' },
];

export const PERSONAL_FIELDS = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'headline', label: 'Job title or headline', placeholder: 'e.g. Junior web developer' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', half: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', half: true },
  { name: 'location', label: 'Location', placeholder: 'City, country', half: true },
  { name: 'website', label: 'Website or profile', placeholder: 'github.com/you', half: true },
  {
    name: 'summary',
    label: 'Summary',
    type: 'textarea',
    hint: 'Two or three sentences on what you do and what you want next.',
  },
];

// `after` names the field this date may not come before. End dates reach further
// ahead, for courses that finish in a few years.
const DATES = [
  { name: 'start', label: 'Start', type: 'date', half: true },
  { name: 'end', label: 'End', type: 'date', after: 'start', allowPresent: true, yearsAhead: 8, half: true },
];

const BULLETS_HINT = 'Write one point per line. Each line becomes a bullet.';

// Repeatable sections. `titleField` is the field that names an entry in the editor.
export const SECTIONS = [
  {
    id: 'experience',
    title: 'Experience',
    addLabel: 'Add a job',
    itemLabel: 'Job',
    titleField: 'position',
    fields: [
      { name: 'position', label: 'Position', half: true },
      { name: 'company', label: 'Company', half: true },
      ...DATES,
      { name: 'location', label: 'Location' },
      { name: 'details', label: 'What you did', type: 'textarea', hint: BULLETS_HINT },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    addLabel: 'Add a school',
    itemLabel: 'School',
    titleField: 'degree',
    fields: [
      { name: 'degree', label: 'Degree or course' },
      { name: 'school', label: 'School', half: true },
      { name: 'location', label: 'Location', half: true },
      ...DATES,
      { name: 'details', label: 'Details', type: 'textarea', hint: BULLETS_HINT },
    ],
  },
  {
    id: 'research',
    title: 'Research',
    cvOnly: true,
    addLabel: 'Add research',
    itemLabel: 'Research',
    titleField: 'title',
    fields: [
      { name: 'title', label: 'Research topic or role' },
      { name: 'institution', label: 'Institution or lab', half: true },
      { name: 'location', label: 'Location', half: true },
      ...DATES,
      { name: 'details', label: 'What you studied or found', type: 'textarea', hint: BULLETS_HINT },
    ],
  },
  {
    id: 'publications',
    title: 'Publications',
    cvOnly: true,
    addLabel: 'Add a publication',
    itemLabel: 'Publication',
    titleField: 'title',
    fields: [
      { name: 'title', label: 'Publication title' },
      { name: 'authors', label: 'Authors', placeholder: 'In the order they are printed' },
      { name: 'venue', label: 'Journal, conference or publisher' },
      { name: 'date', label: 'Published', type: 'date', yearOnly: true, half: true },
      { name: 'link', label: 'Link or DOI', placeholder: '10.1234/abcd', half: true },
    ],
  },
  {
    id: 'teaching',
    title: 'Teaching',
    cvOnly: true,
    addLabel: 'Add teaching',
    itemLabel: 'Teaching',
    titleField: 'role',
    fields: [
      { name: 'role', label: 'Role or course', placeholder: 'e.g. Teaching assistant, Databases' },
      { name: 'school', label: 'School', half: true },
      { name: 'location', label: 'Location', half: true },
      ...DATES,
      { name: 'details', label: 'What you taught', type: 'textarea', hint: BULLETS_HINT },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    addLabel: 'Add a project',
    itemLabel: 'Project',
    titleField: 'name',
    fields: [
      { name: 'name', label: 'Project name', half: true },
      { name: 'link', label: 'Link', placeholder: 'github.com/you/project', half: true },
      { name: 'details', label: 'Description', type: 'textarea', hint: BULLETS_HINT },
    ],
  },
  {
    id: 'skills',
    title: 'Skills',
    addLabel: 'Add a skill group',
    itemLabel: 'Skill group',
    titleField: 'group',
    fields: [
      { name: 'group', label: 'Group', placeholder: 'e.g. Programming (optional)' },
      { name: 'items', label: 'Skills', placeholder: 'JavaScript, React, SQL', hint: 'Separate skills with commas.' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    addLabel: 'Add a language',
    itemLabel: 'Language',
    titleField: 'language',
    fields: [
      {
        name: 'language',
        label: 'Language',
        type: 'select',
        options: LANGUAGES,
        emptyLabel: 'Choose a language',
        otherLabel: 'Other language',
        half: true,
      },
      { name: 'level', label: 'Level', type: 'select', options: LANGUAGE_LEVELS, emptyLabel: 'Not shown', half: true },
    ],
  },
  {
    id: 'awards',
    title: 'Awards and grants',
    cvOnly: true,
    addLabel: 'Add an award',
    itemLabel: 'Award',
    titleField: 'name',
    fields: [
      { name: 'name', label: 'Award, grant or scholarship' },
      { name: 'issuer', label: 'Given by', half: true },
      { name: 'date', label: 'Awarded', type: 'date', half: true },
    ],
  },
  {
    id: 'certifications',
    title: 'Certifications',
    cvOnly: true,
    addLabel: 'Add a certification',
    itemLabel: 'Certification',
    titleField: 'name',
    fields: [
      { name: 'name', label: 'Certification' },
      { name: 'issuer', label: 'Issued by', half: true },
      { name: 'date', label: 'Issued', type: 'date', half: true },
      { name: 'link', label: 'Link to certificate' },
    ],
  },
  {
    id: 'references',
    title: 'References',
    cvOnly: true,
    addLabel: 'Add a reference',
    itemLabel: 'Reference',
    titleField: 'name',
    fields: [
      { name: 'name', label: 'Reference name', hint: 'Ask each person before you share their details.' },
      { name: 'position', label: 'Their position', half: true },
      { name: 'organisation', label: 'Their organisation', half: true },
      { name: 'email', label: 'Their email', type: 'email', half: true },
      { name: 'phone', label: 'Their phone', type: 'tel', half: true },
    ],
  },
];

export const isShownOn = (type, section) => type === 'cv' || !section.cvOnly;
