import {
  ACCENTS,
  DOCUMENT_TYPES,
  isShownOn,
  PERSONAL_FIELDS,
  SECTIONS,
  TEMPLATES,
} from './schema';

const text = (value) => (typeof value === 'string' ? value : '');
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const pickFields = (fields, source) =>
  Object.fromEntries(fields.map(({ name }) => [name, text(source?.[name])]));

const createId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export const createEntry = (sectionId, values = {}) => {
  const section = SECTIONS.find(({ id }) => id === sectionId);
  return { id: createId(), ...pickFields(section.fields, values) };
};

// Turns anything (saved data, an imported file) into a complete, safe CV object.
export const normalizeCv = (raw) => {
  const source = isObject(raw) ? raw : {};
  const cv = {
    type: DOCUMENT_TYPES.some(({ id }) => id === source.type) ? source.type : DOCUMENT_TYPES[0].id,
    template: TEMPLATES.some(({ id }) => id === source.template) ? source.template : TEMPLATES[0].id,
    accent: ACCENTS.some(({ value }) => value === source.accent) ? source.accent : ACCENTS[0].value,
    personal: pickFields(PERSONAL_FIELDS, source.personal),
  };
  for (const { id } of SECTIONS) {
    const entries = Array.isArray(source[id]) ? source[id] : [];
    cv[id] = entries.filter(isObject).map((entry) => createEntry(id, entry));
  }
  return cv;
};

export const createEmptyCv = (type) => normalizeCv({ type });

export const parseCvFile = (contents) => {
  let raw;
  try {
    raw = JSON.parse(contents);
  } catch {
    throw new Error('That file is not valid JSON. Choose a file saved with "Save a copy".');
  }
  if (!isObject(raw) || !isObject(raw.personal)) {
    throw new Error('That file does not contain a resume or CV. Choose a file saved with "Save a copy".');
  }
  return normalizeCv(raw);
};

export const hasContent = (entry) =>
  Object.entries(entry).some(([key, value]) => key !== 'id' && value.trim() !== '');

export const isCvEmpty = (cv) =>
  !hasContent(cv.personal) && SECTIONS.every(({ id }) => !cv[id].some(hasContent));

// How many filled-in entries the current document type leaves out.
export const countHiddenEntries = (cv) =>
  SECTIONS.filter((section) => !isShownOn(cv.type, section))
    .flatMap(({ id }) => cv[id])
    .filter(hasContent).length;

export const toLines = (value) =>
  value
    .split('\n')
    .map((line) => line.replace(/^\s*[-•*]\s+/, '').trim())
    .filter(Boolean);

export const toList = (value) =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const joinText = (parts, separator) =>
  parts.map((part) => part.trim()).filter(Boolean).join(separator);

export const isEmailValid = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

// Returns a web address that is safe to use in href, or null.
export const toUrl = (value) => {
  const trimmed = value.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  const doi = trimmed.match(/^(?:doi:)?(10\.\d{4,9}\/.+)$/i);
  if (doi) return `https://doi.org/${encodeURI(doi[1])}`;
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    return url.hostname.includes('.') ? url.href : null;
  } catch {
    return null;
  }
};
