'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import type { ReactNode } from 'react';
import { sampleResume } from '@/data/sample';
import { isResume, withDefaults } from './factory';
import type { Resume, ResumeLanguage } from './resume';

const STORAGE_KEY = 'chemi-cv-resume-v1';

export type Path = (string | number)[];

type State = {
  resume: Resume;
  // False until the browser storage has been read.
  ready: boolean;
  // True once the visitor has a resume of their own. Only then is it saved.
  started: boolean;
  // True while the first-steps wizard is shown in place of the editor.
  wizard: boolean;
};

type Action =
  | { type: 'loaded'; saved: Resume | null }
  | { type: 'set'; path: Path; value: unknown }
  | { type: 'replace'; value: Resume }
  | { type: 'wizard'; open: boolean };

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
    case 'loaded':
      // A visitor with no saved resume begins with the wizard.
      return {
        resume: action.saved ?? state.resume,
        ready: true,
        started: action.saved !== null,
        wizard: action.saved === null,
      };
    case 'set':
      return {
        ...state,
        resume: setPath(state.resume, action.path, action.value) as Resume,
      };
    case 'replace':
      return { ...state, resume: action.value, started: true, wizard: false };
    case 'wizard':
      return { ...state, wizard: action.open };
  }
}

// Until the saved resume is read, and for a visitor who has none, the
// resume is the sample in the language the site is read in.
function start(language: ResumeLanguage): State {
  return {
    resume: sampleResume(language),
    ready: false,
    started: false,
    wizard: false,
  };
}

function loadSaved(): Resume | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const saved: unknown = JSON.parse(raw);
    return isResume(saved) ? withDefaults(saved) : null;
  } catch {
    // Damaged data: begin again with the wizard.
    return null;
  }
}

type ResumeStore = State & {
  set: (path: Path, value: unknown) => void;
  // Puts a whole new resume in place of the current one.
  replace: (resume: Resume) => void;
  openWizard: () => void;
  closeWizard: () => void;
};

const ResumeContext = createContext<ResumeStore | null>(null);

type ResumeProviderProps = {
  // The language of the interface: a new resume begins in it.
  language: ResumeLanguage;
  children: ReactNode;
};

export function ResumeProvider({ language, children }: ResumeProviderProps) {
  const [state, dispatch] = useReducer(reducer, language, start);
  const { resume, started } = state;

  // localStorage exists only in the browser, so it is read after the first
  // render.
  useEffect(() => {
    dispatch({ type: 'loaded', saved: loadSaved() });
  }, []);

  useEffect(() => {
    if (!started) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
    } catch {
      // Storage is full or blocked. The resume still works for this visit.
    }
  }, [resume, started]);

  const store = useMemo<ResumeStore>(
    () => ({
      ...state,
      set: (path, value) => dispatch({ type: 'set', path, value }),
      replace: (value) => dispatch({ type: 'replace', value }),
      openWizard: () => dispatch({ type: 'wizard', open: true }),
      closeWizard: () => dispatch({ type: 'wizard', open: false }),
    }),
    [state],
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
