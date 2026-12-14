import { describe, expect, it } from 'vitest';
import { createEmptyCv, isCvEmpty, normalizeCv, parseCvFile, toLines, toUrl } from '../cv/model';
import { createSampleCv } from '../cv/sample';
import { SECTIONS, TEMPLATES } from '../cv/schema';
import { estimatePages } from '../components/usePageCount';

describe('normalizeCv', () => {
  it('fills in missing parts and drops values of the wrong type', () => {
    const cv = normalizeCv({
      template: 'nope',
      accent: 'url(evil)',
      personal: { name: 'Ada', email: 42 },
      experience: [{ position: 'Engineer', extra: 'x' }, null, 'text'],
      education: 'not a list',
    });
    expect(cv.type).toBe('resume'); // also what files from before the choice existed get
    expect(cv.template).toBe('classic');
    expect(cv.accent).toBe('#1f4e79');
    expect(cv.personal).toMatchObject({ name: 'Ada', email: '' });
    expect(cv.experience).toHaveLength(1);
    expect(cv.experience[0]).toMatchObject({ position: 'Engineer', company: '' });
    expect(cv.experience[0]).not.toHaveProperty('extra');
    expect(cv.education).toEqual([]);
  });
});

describe('parseCvFile', () => {
  it('reads back a saved CV', () => {
    const cv = createSampleCv();
    const parsed = parseCvFile(JSON.stringify(cv));
    expect(parsed.personal).toEqual(cv.personal);
    expect(parsed.experience.map((job) => job.company)).toEqual(['Example Studio', 'Sample Labs']);
  });

  it.each(['{oops', '[]', 'null', '{"foo":1}'])('rejects %s', (contents) => {
    expect(() => parseCvFile(contents)).toThrow(/Choose a file/);
  });
});

describe('designs', () => {
  it('place every main section exactly once', () => {
    const main = SECTIONS.map(({ id }) => id).filter((id) => !['skills', 'languages'].includes(id));
    for (const { order } of TEMPLATES) {
      expect([...order].sort()).toEqual(['summary', ...main].sort());
    }
  });
});

describe('helpers', () => {
  it('estimates pages from the shape of the sheet', () => {
    expect(estimatePages(210, 297)).toBe(1);
    expect(estimatePages(420, 2 * (28 + 269 * 1.5))).toBe(2);
    expect(estimatePages(210, 28 + 269 * 2.1)).toBe(3);
  });

  it('recognises an empty CV, including blank entries', () => {
    expect(isCvEmpty(createEmptyCv())).toBe(true);
    expect(isCvEmpty(normalizeCv({ skills: [{ group: ' ' }] }))).toBe(true);
    expect(isCvEmpty(normalizeCv({ skills: [{ items: 'React' }] }))).toBe(false);
  });

  it('splits lines and strips typed bullets', () => {
    expect(toLines('- One\n\n • Two\nThree-part\n')).toEqual(['One', 'Two', 'Three-part']);
  });

  it('only builds http(s) links', () => {
    expect(toUrl('github.com/me')).toBe('https://github.com/me');
    expect(toUrl('http://example.com')).toBe('http://example.com/');
    expect(toUrl('10.1234/ab.cd')).toBe('https://doi.org/10.1234/ab.cd');
    expect(toUrl('javascript:alert(1)')).toBeNull();
    expect(toUrl('not a link')).toBeNull();
  });
});
