import { normalizeCv } from './model';

export const createSampleCv = (type) =>
  normalizeCv({
    type,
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
    research: [
      {
        title: 'Offline tools for rural schools',
        institution: 'Example University',
        location: 'Kigali',
        start: 'Jan 2023',
        end: 'Dec 2023',
        details:
          'Interviewed 18 teachers about recording attendance without internet\nBuilt and tested a prototype in three schools',
      },
    ],
    publications: [
      {
        title: 'Recording attendance without a connection: a study of three schools',
        authors: 'A. Example, B. Sample',
        venue: 'Journal of Example Studies, 4(2)',
        date: '2024',
        link: 'example.com/attendance-study',
      },
    ],
    teaching: [
      {
        role: 'Teaching assistant, Introduction to Programming',
        school: 'Example University',
        start: 'Sep 2022',
        end: 'Jun 2023',
        details: 'Ran two weekly lab sessions for 35 first-year students',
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
    awards: [{ name: 'Best final-year project', issuer: 'Example University', date: '2024' }],
    certifications: [
      { name: 'Web Accessibility Basics', issuer: 'Sample Institute', date: 'May 2023' },
    ],
    references: [
      {
        name: 'Dr Brian Sample',
        position: 'Senior lecturer',
        organisation: 'Example University',
        email: 'brian@example.com',
        phone: '+00 000 000 001',
      },
    ],
  });
