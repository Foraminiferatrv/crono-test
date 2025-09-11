export enum SignalType {
  role_change = "role_change",
  company_change = "company_change",
  page_view = "page_view",
}

export type BaseSignal = {
  id: number;
  name: string;
  img: string;
  date: string;
  inSequence: boolean;
};

export type RoleChangeSignal = BaseSignal & {
  type: SignalType.role_change | SignalType.company_change;
  description: string;
};

export type PageViewSignal = BaseSignal & {
  type: SignalType.page_view;
  pagesCount: number;
  timeSpent: string;
};

export type Signal = RoleChangeSignal | PageViewSignal;
