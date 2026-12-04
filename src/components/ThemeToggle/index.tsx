'use client';

import { useSyncExternalStore } from 'react';
import { THEME_KEY } from '@/lib/theme';
import type { Theme } from '@/lib/theme';
import { Icon } from '../Icon';
import './ThemeToggle.css';

// The theme lives on <html data-theme>. The script in the layout sets it
// before the first paint; this component reads it from there and changes it.

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function getServerSnapshot(): Theme {
  return 'light';
}

type ThemeToggleProps = {
  toLight: string;
  toDark: string;
};

export function ThemeToggle({ toLight, toDark }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const label = theme === 'dark' ? toLight : toDark;

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage is blocked. The theme still changes for this visit.
    }
  }

  return (
    <button
      type="button"
      className="ThemeToggle"
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  );
}
