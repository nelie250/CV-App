import { normalizeCv } from './model';

export const createSampleCv = () =>
  normalizeCv({
    personal: {
      name: 'Amina Example',
      headline: 'Front-end developer',
      email: 'amina@example.com',
      phone: '+00 000 000 000',
      location: 'Kigali, Rwanda',
      website: 'example.com/amina',
      summary:
        'Front-end developer with three years of experience building web tools for schools and clinics. I care about fast pages, clear forms and code that the next person can read.',
    },
    experience: [
      {
        position: 'Front-end developer',
        company: 'Example Studio',
        location: 'Kigali',
        start: 'Mar 2024',
        end: 'Present',
        details:
          'Built the booking form used by 12 clinics, in React\nCut first page load from 6 seconds to 2 by splitting bundles and resizing images\nSet up component tests that run on every pull request',
      },
      {
        position: 'Web development intern',
        company: 'Sample Labs',
        location: 'Remote',
        start: 'Jun 2023',
        end: 'Feb 2024',
        details:
          'Fixed accessibility problems across 40 pages of a school portal\nWrote the setup guide that new interns still follow',
      },
    ],
    education: [
      {
        degree: 'BSc Computer Science',
        school: 'Example University',
        location: 'Kigali',
        start: '2020',
        end: '2024',
        details: 'Final project: an offline-first attendance app',
      },
    ],
    projects: [
      {
        name: 'Bus Times',
        link: 'example.com/bus-times',
        details: 'A timetable app that works without a connection, used by about 300 commuters',
      },
    ],
    skills: [
      { group: 'Programming', items: 'JavaScript, TypeScript, HTML, CSS, SQL' },
      { group: 'Tools', items: 'React, Vite, Vitest, Git, Figma' },
    ],
    languages: [
      { language: 'Kinyarwanda', level: 'Native' },
      { language: 'English', level: 'Fluent' },
      { language: 'French', level: 'Intermediate' },
    ],
  });
