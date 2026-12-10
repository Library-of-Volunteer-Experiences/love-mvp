export type DashboardEvent = {
  id: string;
  name: string;
  start: string;
  end: string;
  spotsTaken: number;
  spotsTotal: number;
  saveCount: number;
};

export type NonprofitMember = {
  id: string;
  name: string;
  isOwner: boolean;
};

export type NonprofitDashboardData = {
  nonprofit: { slug: string; name: string };
  events: DashboardEvent[];
  members: NonprofitMember[];
  currentMemberId: string;
  isOwner: boolean;
  invitePath: string | null;
  now: number;
};
