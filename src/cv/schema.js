export const LANGUAGE_LEVELS = ['Native', 'Fluent', 'Professional', 'Intermediate', 'Basic'];

const EXPERIENCE_FIRST = ['summary', 'experience', 'education', 'projects'];
const EDUCATION_FIRST = ['summary', 'education', 'experience', 'projects'];
const STUDENT_ORDER = ['summary', 'education', 'projects', 'experience'];

// `order` is the order of the main sections. The look of each design is in
// src/styles/designs.css, under [data-template='<id>'].
export const TEMPLATES = [
  { id: 'classic', label: 'Classic', note: 'Centred serif, suits any job', order: EXPERIENCE_FIRST },
  { id: 'sidebar', label: 'Sidebar', note: 'Skills in a side column', order: EXPERIENCE_FIRST },
  { id: 'plain', label: 'Plain', note: 'Section titles on the left', order: EXPERIENCE_FIRST },
  { id: 'banner', label: 'Banner', note: 'Name on a block of colour', order: EXPERIENCE_FIRST },
  { id: 'panel', label: 'Panel', note: 'Solid colour column for skills', order: EXPERIENCE_FIRST },
  { id: 'timeline', label: 'Timeline', note: 'Jobs along a dated line', order: EXPERIENCE_FIRST },
  { id: 'student', label: 'Student', note: 'Education and projects first', order: STUDENT_ORDER },
  { id: 'academic', label: 'Academic', note: 'Education first, dates on the left', order: EDUCATION_FIRST },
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

const DATES = [
  { name: 'start', label: 'Start', placeholder: 'e.g. Jan 2023', half: true },
  { name: 'end', label: 'End', placeholder: 'e.g. Present', half: true },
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
      { name: 'language', label: 'Language', half: true },
      { name: 'level', label: 'Level', type: 'select', options: LANGUAGE_LEVELS, half: true },
    ],
  },
];
