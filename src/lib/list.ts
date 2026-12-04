// Small helpers for the lists of the resume. They return a new array and
// leave the old one untouched, as React state needs.

export function moveItem<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;

  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

export function removeItem<T>(list: T[], index: number): T[] {
  return list.filter((_, position) => position !== index);
}
