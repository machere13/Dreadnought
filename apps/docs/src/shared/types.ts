import type { ReactNode } from 'react';
import type { ApiGroup, ApiRow, Frameworks } from '../data/catalog/getCatalogDoc.ts';

export type ComponentDoc = {
  frameworks?: Frameworks;
  title: string;
  description: string;
  usage?: ReactNode;
  notes: readonly ReactNode[];
  primaryProps?: readonly string[];
  readyCode?: string;
  adapterCode: string;
  logicCode?: string;
  adapterDescription: string;
  logicDescription?: ReactNode;
  apiRows: readonly ApiRow[];
  apiGroups?: readonly ApiGroup[];
  demo?: ReactNode;
  examples?: readonly {
    id: string;
    title: string;
    description: string;
    demo: ReactNode;
    code: string;
  }[];
};
