export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
};

export type Kpi = {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: '%' | 'items' | 'hours';
  status: 'On Track' | 'At Risk' | 'Off Track';
  goalId: string;
};

export type ActionItem = {
    id: string;
    task: string;
    completed: boolean;
}

export type Goal = {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: 'In Progress' | 'Completed' | 'Archived';
  actionItems: ActionItem[];
};

export type Record = {
  id: string;
  title: string;
  date: string;
  participants: User[];
  status: 'Published' | 'Draft';
  goal_id: string;
};
