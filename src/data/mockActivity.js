/**
 * Initial mock recent-activity entries shown on dashboard load.
 */
export const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    type: 'viewed',
    message: 'React India Conference 2026 details viewed',
    timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
  },
  {
    id: 'act-2',
    type: 'status_updated',
    message: 'Cloud Computing Bootcamp marked as Completed',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: 'act-3',
    type: 'exported',
    message: 'CSV export generated (12 events)',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'act-4',
    type: 'created',
    message: 'Product Launch Night 2027 event created',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
  },
  {
    id: 'act-5',
    type: 'viewed',
    message: 'AI and Machine Learning Expo details viewed',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: 'act-6',
    type: 'status_updated',
    message: 'Women in Tech Conference status updated',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
  },
];
