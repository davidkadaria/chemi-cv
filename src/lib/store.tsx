'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import type { ReactNode } from 'react';
import { emptyResume, sampleResume } from '@/data/sample';
import type { Resume, ResumeLanguage } from './resume';

const STORAGE_KEY = 'chemi-cv-resume-v1';

export type Path = (string | number)[];

type State = {
  resume: Resume;
  // False until the saved resume has been read from the browser.
  ready: boolean;
};

type Action =
  | { type: 'set'; path: Path; value: unknown }
  | { type: 'replace'; value: Resume }
  | { type: 'loaded'; saved: Resume | null };

// Path-based updates keep the editor components small:
// set(['personal', 'email'], value)
// set(['sections', 0, 'items', 2, 'position'], value)
function setPath(target: unknown, path: Path, value: unknown): unknown {
  if (path.length === 0) return value;

  const [head, ...rest] = path;
  const source = target as Record<string | number, unknown>;
  const copy = Array.isArray(target) ? [...target] : { ...source };
  (copy as Record<string | number, unknown>)[head] = setPath(
    source[head],
    rest,
    value,
  );
  return copy;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'set':
      return {
        ...state,
        resume: setPath(state.resume, action.path, action.value) as Resume,
      };
    case 'replace':
      return { ...state, resume: action.value };
    case 'loaded':
      return { resume: action.saved ?? state.resume, ready: true };
  }
}

function loadSaved(): Resume | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Resume) : null;
  } catch {
    // Damaged data: start again from the sample.
    return null;
  }
}

// A new visitor starts with the English sample, whatever the language of
// the interface: most resumes are written in English.
const DEFAULT_LANGUAGE: ResumeLanguage = 'en';

function start(): State {
  return { resume: sampleResume(DEFAULT_LANGUAGE), ready: false };
}

type ResumeStore = {
  resume: Resume;
  // False until the saved resume has been read from the browser.
  ready: boolean;
  set: (path: Path, value: unknown) => void;
  replace: (resume: Resume) => void;
  loadSample: () => void;
  clear: () => void;
};

const ResumeContext = createContext<ResumeStore | null>(null);

type ResumeProviderProps = {
  children: ReactNode;
};

export function ResumeProvider({ children }: ResumeProviderProps) {
  const [{ resume, ready }, dispatch] = useReducer(reducer, null, start);

  // localStorage exists only in the browser, so it is read after the first
  // render. Until then nothing is saved, or the sample would overwrite it.
  useEffect(() => {
    dispatch({ type: 'loaded', saved: loadSaved() });
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
    } catch {
      // Storage is full or blocked. The resume still works for this visit.
    }
  }, [resume, ready]);

  const store = useMemo<ResumeStore>(
    () => ({
      resume,
      ready,
      set: (path, value) => dispatch({ type: 'set', path, value }),
      replace: (value) => dispatch({ type: 'replace', value }),
      loadSample: () =>
        dispatch({
          type: 'replace',
          value: sampleResume(resume.meta.language),
        }),
      clear: () =>
        dispatch({ type: 'replace', value: emptyResume(resume.meta.language) }),
    }),
    [resume, ready],
  );

  return (
    <ResumeContext.Provider value={store}>{children}</ResumeContext.Provider>
  );
}

export function useResume() {
  const store = useContext(ResumeContext);
  if (!store) throw new Error('useResume must be used inside ResumeProvider');
  return store;
}
