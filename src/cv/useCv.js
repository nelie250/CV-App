import { useEffect, useMemo, useReducer, useState } from 'react';
import { createEmptyCv, createEntry, normalizeCv } from './model';

// Keeps the app's original name, so CVs saved before it was renamed still load.
export const STORAGE_KEY = 'cv-app:cv';

const load = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeCv(JSON.parse(saved)) : createEmptyCv();
  } catch {
    return createEmptyCv();
  }
};

// `undo` holds the CV from before the last removal or replacement. Any later
// edit drops it, so undoing can never discard newer work.
const reducer = (state, action) => {
  const { cv } = state;
  const { section, id } = action;
  switch (action.type) {
    case 'set':
      return { cv: { ...cv, ...action.values }, undo: null };
    case 'setPersonal':
      return { cv: { ...cv, personal: { ...cv.personal, ...action.values } }, undo: null };
    case 'add':
      return { cv: { ...cv, [section]: [...cv[section], action.entry] }, undo: null };
    case 'update': {
      const entries = cv[section].map((e) => (e.id === id ? { ...e, ...action.values } : e));
      return { cv: { ...cv, [section]: entries }, undo: null };
    }
    case 'move': {
      const entries = [...cv[section]];
      const from = entries.findIndex((e) => e.id === id);
      const to = from + action.offset;
      if (from < 0 || to < 0 || to >= entries.length) return state;
      [entries[from], entries[to]] = [entries[to], entries[from]];
      return { cv: { ...cv, [section]: entries }, undo: null };
    }
    case 'remove':
      return {
        cv: { ...cv, [section]: cv[section].filter((e) => e.id !== id) },
        undo: { cv, message: action.message },
      };
    case 'replace':
      return { cv: action.cv, undo: { cv, message: action.message } };
    case 'undo':
      return state.undo ? { cv: state.undo.cv, undo: null } : state;
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
};

const useCv = () => {
  const [{ cv, undo }, dispatch] = useReducer(reducer, null, () => ({ cv: load(), undo: null }));
  const [isSaved, setIsSaved] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
      setIsSaved(true);
    } catch {
      setIsSaved(false);
    }
  }, [cv]);

  const actions = useMemo(
    () => ({
      set: (values) => dispatch({ type: 'set', values }),
      setPersonal: (values) => dispatch({ type: 'setPersonal', values }),
      add: (section) => {
        const entry = createEntry(section);
        dispatch({ type: 'add', section, entry });
        return entry.id;
      },
      update: (section, id, values) => dispatch({ type: 'update', section, id, values }),
      move: (section, id, offset) => dispatch({ type: 'move', section, id, offset }),
      remove: (section, id, message) => dispatch({ type: 'remove', section, id, message }),
      replace: (next, message) => dispatch({ type: 'replace', cv: next, message }),
      undo: () => dispatch({ type: 'undo' }),
    }),
    [],
  );

  return { cv, undo, isSaved, actions };
};

export default useCv;
