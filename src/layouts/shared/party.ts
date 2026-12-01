import type { CoverPageData, VisibilityState } from '@/types/cover-page';

export interface FieldItem {
  key: keyof VisibilityState;
  /** Short label such as "ID" or "Section". Names have none. */
  label?: string;
  value: string;
  /** True for the person's name (rendered more prominently by layouts). */
  isName?: boolean;
  /** Punctuation appended to the value in comma-separated address-like blocks. */
  suffix?: string;
}

function visibleItems(items: FieldItem[], visibility: VisibilityState): FieldItem[] {
  return items.filter((item) => visibility[item.key] && item.value.trim() !== '');
}

/** Submitted-by rows that are switched on in `visibility` and not empty. */
export function buildSubmittedBy(data: CoverPageData, visibility: VisibilityState): FieldItem[] {
  return visibleItems(
    [
      { key: 'submittedByName', value: data.submittedBy.name, isName: true },
      { key: 'submittedById', label: 'ID', value: data.submittedBy.id },
      { key: 'submittedBySection', label: 'Section', value: data.submittedBy.section },
      { key: 'submittedBySession', label: 'Session', value: data.submittedBy.session },
      { key: 'submittedByProgram', label: 'Dept', value: data.submittedBy.program },
    ],
    visibility,
  );
}

/** Submitted-to rows that are switched on in `visibility` and not empty. */
export function buildSubmittedTo(data: CoverPageData, visibility: VisibilityState): FieldItem[] {
  const items = visibleItems(
    [
      { key: 'submittedToName', value: data.submittedTo.name, isName: true },
      { key: 'submittedToDesignation', value: data.submittedTo.designation, suffix: ',' },
      { key: 'submittedToDepartment', value: data.submittedTo.department, suffix: ',' },
      { key: 'submittedToUniversity', value: data.submittedTo.university },
    ],
    visibility,
  );
  // Drop the trailing comma on the last visible row.
  return items.map((item, i) => (i === items.length - 1 ? { ...item, suffix: undefined } : item));
}
