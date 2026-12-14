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
import { uid } from './resume';
import type { Resume, ResumeLanguage } from './resume';

// Where the resumes are kept in the browser. The first version of the
// site kept one resume, under the first key; it is still read, so nobody
// loses the resume they have.
const STORAGE_KEY = 'chemi-cv-resumes-v2';
const OLD_STORAGE_KEY = 'chemi-cv-resume-v1';

export type Path = (string | number)[];

// One of the visitor's resumes. A visitor can keep several: one for each
// kind of job, or one in each language.
export type SavedResume = {
  id: string;
  resume: Resume;
};

type State = {
  documents: SavedResume[];
  // The resume that is open in the editor.
  currentId: string;
  // False until the browser storage has been read.
  ready: boolean;
  // True once the visitor has a resume of their own. Only then is anything
  // saved.
  started: boolean;
  // True while the first-steps wizard is shown in place of the editor.
  wizard: boolean;
};

type Stored = Pick<State, 'documents' | 'currentId'>;

type Action =
  | { type: 'loaded'; saved: Stored | null }
  | { type: 'set'; path: Path; value: unknown }
  | { type: 'replace'; value: Resume }
  | { type: 'add'; value: Resume }
  | { type: 'select'; id: string }
  | { type: 'documents'; value: SavedResume[] }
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

// The resume that is open. There is always one.
function current(state: Stored) {
  return (
    state.documents.find((document) => document.id === state.currentId) ??
    state.documents[0]
  );
}

// Puts another resume in place of the open one.
function withCurrent(state: State, resume: Resume): SavedResume[] {
  const open = current(state);
  return state.documents.map((document) =>
    document === open ? { ...document, resume } : document,
  );
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'loaded':
      // A visitor with no saved resume begins with the wizard.
      return {
        ...state,
        ...(action.saved ?? {}),
        ready: true,
        started: action.saved !== null,
        wizard: action.saved === null,
      };
    case 'set':
      return {
        ...state,
        documents: withCurrent(
          state,
          setPath(current(state).resume, action.path, action.value) as Resume,
        ),
      };
    case 'replace':
      return {
        ...state,
        documents: withCurrent(state, action.value),
        started: true,
        wizard: false,
      };
    case 'add': {
      // The first resume takes the place of the sample the site began
      // with. Every later one is kept beside the others.
      const added = { id: uid(), resume: action.value };
      return {
        ...state,
        documents: state.started ? [...state.documents, added] : [added],
        currentId: added.id,
        started: true,
        wizard: false,
      };
    }
    case 'select':
      return { ...state, currentId: action.id };
    case 'documents': {
      // The last resume cannot be taken away.
      if (action.value.length === 0) return state;
      const next = { ...state, documents: action.value };
      // When the open one was deleted, the first one is opened.
      return { ...next, currentId: current(next).id };
    }
    case 'wizard':
      return { ...state, wizard: action.open };
  }
}

// Until the saved resumes are read, and for a visitor who has none, there
// is one resume: the sample, in the language the site is read in.
function start(language: ResumeLanguage): State {
  const first = { id: uid(), resume: sampleResume(language) };
  return {
    documents: [first],
    currentId: first.id,
    ready: false,
    started: false,
    wizard: false,
  };
}

function loadSaved(): Stored | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<Stored>;
      const documents = (saved.documents ?? [])
        .filter((document) => isResume(document?.resume))
        .map((document) => ({
          id: String(document.id),
          resume: withDefaults(document.resume),
        }));
      if (documents.length > 0) {
        return { documents, currentId: String(saved.currentId) };
      }
    }

    // The one resume of the first version of the site.
    const old: unknown = JSON.parse(
      localStorage.getItem(OLD_STORAGE_KEY) ?? 'null',
    );
    if (isResume(old)) {
      const id = uid();
      return { documents: [{ id, resume: withDefaults(old) }], currentId: id };
    }
    return null;
  } catch {
    // Damaged data: begin again with the wizard.
    return null;
  }
}

type ResumeStore = State & {
  // The resume that is open in the editor.
  resume: Resume;
  set: (path: Path, value: unknown) => void;
  // Puts a whole new resume in place of the open one.
  replace: (resume: Resume) => void;
  // Keeps a resume as a new one, beside the others, and opens it.
  add: (resume: Resume) => void;
  // Opens another of the resumes.
  select: (id: string) => void;
  // Changes the list of resumes: their order, or one fewer.
  setDocuments: (documents: SavedResume[]) => void;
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
  const { documents, currentId, started } = state;

  // localStorage exists only in the browser, so it is read after the first
  // render.
  useEffect(() => {
    dispatch({ type: 'loaded', saved: loadSaved() });
  }, []);

  useEffect(() => {
    if (!started) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ documents, currentId }),
      );
    } catch {
      // Storage is full or blocked. The resumes still work for this visit.
    }
  }, [documents, currentId, started]);

  const store = useMemo<ResumeStore>(
    () => ({
      ...state,
      resume: current(state).resume,
      // The id of the open resume, even if the saved one was not found.
      currentId: current(state).id,
      set: (path, value) => dispatch({ type: 'set', path, value }),
      replace: (value) => dispatch({ type: 'replace', value }),
      add: (value) => dispatch({ type: 'add', value }),
      select: (id) => dispatch({ type: 'select', id }),
      setDocuments: (value) => dispatch({ type: 'documents', value }),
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
