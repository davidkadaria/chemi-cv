'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useDictionary } from '@/lib/dictionary';
import { dataFilename, readResumeFile, saveFile } from '@/lib/files';
import { uid } from '@/lib/resume';
import type { Resume } from '@/lib/resume';
import { useResume } from '@/lib/store';
import type { TemplateId } from '@/pdf/templates/list';
import { Icon } from '../Icon';
import { Undo, useUndo } from '../Undo';
import './ResumeMenu.css';

// The visitor's resumes, behind one button of the toolbar: the list of
// them, a new one, and the file of the open one. Things used once in a
// while stand here, so the toolbar keeps its room for the two buttons
// about the finished PDF.
export function ResumeMenu() {
  const { dictionary } = useDictionary();
  const {
    resume,
    documents,
    currentId,
    add,
    select,
    setDocuments,
    openWizard,
  } = useResume();
  const labels = dictionary.resumes;
  const fileInput = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const { canUndo, remove, undo } = useUndo(documents, setDocuments);

  // A click outside the menu, or the Escape key, closes it.
  useEffect(() => {
    if (!open) return;

    function onPointer(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // What a resume is called in the list: whose it is and for what job.
  function describe(item: Resume) {
    const templates = dictionary.templates;
    const template =
      item.meta.template in templates
        ? templates[item.meta.template as TemplateId].name
        : '';
    return {
      name: item.personal.fullName.trim() || labels.untitled,
      details: [
        item.personal.headline.trim(),
        template,
        item.meta.language.toUpperCase(),
      ]
        .filter(Boolean)
        .join(' · '),
    };
  }

  function duplicate(item: Resume) {
    // A copy with ids of its own, so the two never share an entry.
    const copy = JSON.parse(JSON.stringify(item)) as Resume;
    copy.links.forEach((link) => (link.id = uid()));
    copy.sections.forEach((section) => {
      section.id = uid();
      section.items.forEach((entry) => (entry.id = uid()));
    });
    add(copy);
    setOpen(false);
  }

  function exportData() {
    const json = JSON.stringify(resume, null, 2);
    saveFile(
      new Blob([json], { type: 'application/json' }),
      dataFilename(resume),
    );
    setOpen(false);
  }

  async function importData(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Empty the field, so the same file can be chosen again.
    event.target.value = '';
    if (!file) return;

    const saved = await readResumeFile(file);
    setError(saved ? '' : labels.importError);
    // A file is opened as one more resume: it replaces nothing.
    if (saved) {
      add(saved);
      setOpen(false);
    }
  }

  return (
    <div className="ResumeMenu" ref={menu}>
      <button
        type="button"
        className="ResumeMenu__toggle"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
      >
        {labels.title}
        <span className="ResumeMenu__count">{documents.length}</span>
        <Icon name="chevron" />
      </button>

      {open && (
        <div className="ResumeMenu__panel">
          <ul className="ResumeMenu__list">
            {documents.map((document, index) => {
              const { name, details } = describe(document.resume);
              const isOpen = document.id === currentId;

              return (
                <li
                  key={document.id}
                  className={
                    isOpen
                      ? 'ResumeMenu__item ResumeMenu__item--open'
                      : 'ResumeMenu__item'
                  }
                >
                  <button
                    type="button"
                    className="ResumeMenu__choose"
                    aria-current={isOpen ? 'true' : undefined}
                    onClick={() => {
                      select(document.id);
                      setOpen(false);
                    }}
                  >
                    <span className="ResumeMenu__name">{name}</span>
                    <span className="ResumeMenu__details">{details}</span>
                  </button>
                  <button
                    type="button"
                    className="ResumeMenu__action"
                    aria-label={labels.duplicate}
                    title={labels.duplicate}
                    onClick={() => duplicate(document.resume)}
                  >
                    <Icon name="copy" />
                  </button>
                  <button
                    type="button"
                    className="ResumeMenu__action ResumeMenu__action--danger"
                    aria-label={labels.remove}
                    title={labels.remove}
                    // The last resume stays: the editor needs one.
                    disabled={documents.length === 1}
                    onClick={() => remove(index)}
                  >
                    <Icon name="trash" />
                  </button>
                </li>
              );
            })}
          </ul>

          {canUndo && (
            <Undo text={labels.removed} label={labels.undo} onUndo={undo} />
          )}

          <div className="ResumeMenu__commands">
            <button
              type="button"
              className="ResumeMenu__command"
              onClick={() => {
                setOpen(false);
                openWizard();
              }}
            >
              <Icon name="plus" />
              {labels.new}
            </button>
            <button
              type="button"
              className="ResumeMenu__command"
              onClick={() => fileInput.current?.click()}
            >
              <Icon name="up" />
              {labels.import}
            </button>
            <button
              type="button"
              className="ResumeMenu__command"
              onClick={exportData}
            >
              <Icon name="download" />
              {labels.export}
            </button>
          </div>
          <p className="ResumeMenu__hint">{labels.hint}</p>
          {error && (
            <p className="ResumeMenu__error" role="alert">
              {error}
            </p>
          )}
        </div>
      )}

      <input
        ref={fileInput}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={importData}
      />
    </div>
  );
}
