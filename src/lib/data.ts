import type { User, Goal, Kpi, Record, ActionItem } from "@/types";

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', email: 'alice@example.com', avatar: 'https://placehold.co/100x100.png' },
  { id: 'user-2', name: 'Bob Williams', email: 'bob@example.com', avatar: 'https://placehold.co/100x100.png' },
  { id: 'user-3', name: 'Charlie Brown', email: 'charlie@example.com', avatar: 'https://placehold.co/100x100.png' },
];

export const actionItems: ActionItem[] = [
    { id: 'action-1', task: 'Draft initial project proposal', completed: true },
    { id: 'action-2', task: 'Schedule kickoff meeting with stakeholders', completed: false },
    { id: 'action-3', task: 'Finalize Q3 roadmap', completed: false },
];

export const goals: Goal[] = [
  {
    id: 'goal-1',
    title: 'Increase Q3 Customer Engagement',
    description: 'Boost user interaction across all platforms to drive retention.',
    deadline: '2024-09-30',
    status: 'In Progress',
    actionItems: [actionItems[0], actionItems[1]],
  },
  {
    id: 'goal-2',
    title: 'Launch New Feature "Analytics Dashboard"',
    description: 'Successfully develop and deploy the new analytics dashboard for premium users.',
    deadline: '2024-08-15',
    status: 'In Progress',
    actionItems: [actionItems[2]],
  },
  {
    id: 'goal-3',
    title: 'Improve Team Skillset in React',
    description: 'Complete advanced React courses and apply learnings to a new internal project.',
    deadline: '2024-10-31',
    status: 'Completed',
    actionItems: [],
  },
];

export const kpis: Kpi[] = [
  {
    id: 'kpi-1',
    goalId: 'goal-1',
    title: 'Weekly Active Users',
    current: 75,
    target: 80,
    unit: '%',
    status: 'At Risk',
  },
  {
    id: 'kpi-2',
    goalId: 'goal-1',
    title: 'Average Session Duration',
    current: 90,
    target: 100,
    unit: '%',
    status: 'On Track',
  },
  {
    id: 'kpi-3',
    goalId: 'goal-2',
    title: 'Development Sprint Points Completed',
    current: 50,
    target: 100,
    unit: '%',
    status: 'Off Track',
  },
  {
    id: 'kpi-4',
    goalId: 'goal-2',
    title: 'User Stories Implemented',
    current: 12,
    target: 20,
    unit: 'items',
    status: 'On Track',
  },
    {
    id: 'kpi-5',
    goalId: 'goal-3',
    title: 'React Course Completion',
    current: 100,
    target: 100,
    unit: '%',
    status: 'On Track',
  },
];

export const records: Record[] = [
  {
    id: 'rec-1',
    title: 'Q3 Kick-off',
    date: '2024-07-05',
    participants: [users[0], users[1]],
    status: 'Published',
    goal_id: 'goal-1',
  },
  {
    id: 'rec-2',
    title: 'Feature Brainstorm',
    date: '2024-07-02',
    participants: [users[0], users[2]],
    status: 'Published',
    goal_id: 'goal-2',
  },
  {
    id: 'rec-3',
    title: 'Mid-sprint Check-in',
    date: '2024-07-10',
    participants: [users[0], users[1]],
    status: 'Draft',
    goal_id: 'goal-2',
  },
];

export const loggedInUser: User = users[0];
