'use client';

import { useEffect, useRef } from 'react';
import type { AtsCheck, AtsReport } from '@/lib/ats';
import { useDictionary } from '@/lib/dictionary';
import { Icon } from '../Icon';
import './AtsDialog.css';

type AtsDialogProps = {
  // The dialog is open while there is a report.
  report: AtsReport | null;
  onClose: () => void;
};

// Shows how well software can read the PDF: a score, the checks behind it
// and a few suggestions.
export function AtsDialog({ report, onClose }: AtsDialogProps) {
  const { dictionary } = useDictionary();
  const labels = dictionary.ats;
  const dialog = useRef<HTMLDialogElement>(null);

  // The browser's own dialog: it keeps the focus inside and closes on Esc.
  useEffect(() => {
    if (report) dialog.current?.showModal();
    else dialog.current?.close();
  }, [report]);

  function foundText(check: AtsCheck) {
    if (!check.found || (!check.pass && check.id !== 'headings')) {
      return check.pass ? '' : labels.notFound;
    }
    const units = labels.units as Record<string, string>;
    const value = units[check.id]
      ? units[check.id].replace('{value}', check.found)
      : check.found;
    return labels.found.replace('{value}', value);
  }

  const level = !report
    ? ''
    : report.score >= 85
      ? 'good'
      : report.score >= 60
        ? 'fair'
        : 'poor';

  return (
    <dialog
      ref={dialog}
      className="AtsDialog"
      onClose={onClose}
      // A click on the dark area around the box closes it.
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      {report && (
        <div className="AtsDialog__box">
          <header className="AtsDialog__header">
            <h2 className="AtsDialog__title">{labels.title}</h2>
            <button
              type="button"
              className="AtsDialog__close"
              aria-label={labels.close}
              title={labels.close}
              onClick={onClose}
            >
              <Icon name="close" />
            </button>
          </header>

          <div className="AtsDialog__summary">
            <span className={`AtsDialog__score AtsDialog__score--${level}`}>
              {report.score}
            </span>
            <p className="AtsDialog__explain">{labels.explain}</p>
          </div>

          <ul className="AtsDialog__checks">
            {report.checks.map((check) => (
              <li key={check.id} className="AtsDialog__check">
                <span
                  className={
                    check.pass
                      ? 'AtsDialog__mark AtsDialog__mark--pass'
                      : 'AtsDialog__mark AtsDialog__mark--fail'
                  }
                >
                  <Icon name={check.pass ? 'check' : 'close'} />
                </span>
                <span className="AtsDialog__check-text">
                  <span>{labels.checks[check.id]}</span>
                  <span className="AtsDialog__found">{foundText(check)}</span>
                </span>
                <span className="AtsDialog__points">
                  {labels.points.replace('{value}', String(check.weight))}
                </span>
              </li>
            ))}
          </ul>

          {report.advice.length > 0 && (
            <>
              <h3 className="AtsDialog__subtitle">{labels.adviceTitle}</h3>
              <ul className="AtsDialog__advice">
                {report.advice.map((id) => (
                  <li key={id}>{labels.advice[id]}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
