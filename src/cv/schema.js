export const LANGUAGE_LEVELS = ['Native', 'Fluent', 'Professional', 'Intermediate', 'Basic'];

export const TEMPLATES = [
  { id: 'classic', label: 'Classic' },
  { id: 'sidebar', label: 'Sidebar' },
  { id: 'plain', label: 'Plain' },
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
