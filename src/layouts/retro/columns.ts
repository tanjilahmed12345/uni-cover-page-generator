import type { LayoutProps } from '../types';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';

/** The non-empty Submitted By / Submitted To groups, for layouts that build their own party markup. */
export const partyColumns = (p: LayoutProps, titles: [string, string] = ['Submitted By', 'Submitted To']) =>
  [
    { title: titles[0], items: buildSubmittedBy(p.data, p.visibility) },
    { title: titles[1], items: buildSubmittedTo(p.data, p.visibility) },
  ].filter((c) => c.items.length > 0);
