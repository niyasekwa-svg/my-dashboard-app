
import { DailyStat, AdminActivity, MonthlySummary } from './types';

export const GROUP_DATA: Record<string, {
  daily: DailyStat[];
  monthly: MonthlySummary[];
  admins: {
    November: any[];
    December: any[];
  }
}> = {
  BOA: {
    daily: [
      { date: '2025-12-01', totalMembers: 9913, pendingMembers: 65, approvedRequests: 0, declinedRequests: 0, posts: 6, comments: 30, reactions: 34, activeMembers: 1312 },
      { date: '2025-12-10', totalMembers: 9918, pendingMembers: 102, approvedRequests: 0, declinedRequests: 0, posts: 7, comments: 73, reactions: 124, activeMembers: 2204 },
      { date: '2025-12-20', totalMembers: 9945, pendingMembers: 27, approvedRequests: 1, declinedRequests: 1, posts: 8, comments: 107, reactions: 166, activeMembers: 3907 },
      { date: '2025-12-31', totalMembers: 9966, pendingMembers: 76, approvedRequests: 1, declinedRequests: 1, posts: 14, comments: 40, reactions: 42, activeMembers: 1550 },
    ],
    monthly: [
      { month: 'Aug', totalPosts: 85, totalComments: 210, totalReactions: 240, avgActiveMembers: 450, memberGrowth: 150, engagementRate: 4.2, activeAdmins: 1 },
      { month: 'Sep', totalPosts: 125, totalComments: 580, totalReactions: 950, avgActiveMembers: 1100, memberGrowth: 800, engagementRate: 6.8, activeAdmins: 2 },
      { month: 'Oct', totalPosts: 210, totalComments: 1050, totalReactions: 1800, avgActiveMembers: 1850, memberGrowth: 1200, engagementRate: 7.4, activeAdmins: 2 },
      { month: 'Nov', totalPosts: 235, totalComments: 1354, totalReactions: 2540, avgActiveMembers: 1750, memberGrowth: 42, engagementRate: 8.9, activeAdmins: 3 },
      { month: 'Dec', totalPosts: 198, totalComments: 1845, totalReactions: 3120, avgActiveMembers: 2250, memberGrowth: 51, engagementRate: 8.4, activeAdmins: 3 },
    ],
    admins: {
      November: [
        { name: 'Naren', posts: 41, comments: 5, engagement: 210 },
        { name: 'Niyas', posts: 72, comments: 280, engagement: 1840 },
        { name: 'Nimsra', posts: 26, comments: 110, engagement: 620 },
      ],
      December: [
        { name: 'Naren', posts: 40, comments: 15, engagement: 250 },
        { name: 'Niyas', posts: 46, comments: 275, engagement: 1720 },
        { name: 'Nimsra', posts: 14, comments: 18, engagement: 180 },
      ]
    }
  },
  ILD: {
    daily: [
      { date: '2025-11-01', totalMembers: 9874, pendingMembers: 44, approvedRequests: 0, declinedRequests: 0, posts: 3, comments: 71, reactions: 175, activeMembers: 2470 },
      { date: '2025-11-15', totalMembers: 9895, pendingMembers: 51, approvedRequests: 0, declinedRequests: 0, posts: 9, comments: 52, reactions: 51, activeMembers: 1803 },
      { date: '2025-11-30', totalMembers: 9915, pendingMembers: 55, approvedRequests: 0, declinedRequests: 0, posts: 1, comments: 8, reactions: 25, activeMembers: 840 },
      { date: '2025-12-15', totalMembers: 9922, pendingMembers: 118, approvedRequests: 0, declinedRequests: 0, posts: 11, comments: 40, reactions: 47, activeMembers: 1835 },
      { date: '2025-12-31', totalMembers: 9966, pendingMembers: 76, approvedRequests: 1, declinedRequests: 1, posts: 14, comments: 40, reactions: 42, activeMembers: 1550 },
    ],
    monthly: [
      { month: 'Aug', totalPosts: 83, totalComments: 212, totalReactions: 268, avgActiveMembers: 480, memberGrowth: 120, engagementRate: 4.1, activeAdmins: 2 },
      { month: 'Sep', totalPosts: 128, totalComments: 518, totalReactions: 902, avgActiveMembers: 1120, memberGrowth: 600, engagementRate: 6.2, activeAdmins: 2 },
      { month: 'Oct', totalPosts: 204, totalComments: 1082, totalReactions: 1845, avgActiveMembers: 1890, memberGrowth: 1100, engagementRate: 7.9, activeAdmins: 3 },
      { month: 'Nov', totalPosts: 228, totalComments: 1386, totalReactions: 2410, avgActiveMembers: 1780, memberGrowth: 41, engagementRate: 8.6, activeAdmins: 4 },
      { month: 'Dec', totalPosts: 235, totalComments: 1812, totalReactions: 3085, avgActiveMembers: 2280, memberGrowth: 51, engagementRate: 8.2, activeAdmins: 4 },
    ],
    admins: {
      November: [
        { name: 'Naren', posts: 33, comments: 0, engagement: 145 },
        { name: 'Niyas', posts: 82, comments: 217, engagement: 1580 },
        { name: 'Pavithra', posts: 18, comments: 35, engagement: 290 },
        { name: 'Sachintha', posts: 8, comments: 16, engagement: 95 },
      ],
      December: [
        { name: 'Naren', posts: 37, comments: 0, engagement: 160 },
        { name: 'Niyas', posts: 80, comments: 262, engagement: 1690 },
        { name: 'Pavithra', posts: 21, comments: 12, engagement: 185 },
        { name: 'Okitha', posts: 4, comments: 8, engagement: 52 },
      ]
    }
  }
};

export const INSIGHTS = [
  { title: "Engagement Peak: Nov 2025", description: "Across both groups, November demonstrated the highest average daily interactions, driven by intensive admin commenting streaks.", type: 'positive' },
  { title: "Niyas: High Output MVP", description: "Niyas consistently maintains 70+ posts per month with 200+ comments across both groups, serving as the core engagement engine.", type: 'positive' },
  { title: "Holiday Deceleration", description: "While total posts dipped slightly in December for some admins, the 'Reactions' count surged, suggesting high member content consumption despite lower dialogue.", type: 'neutral' },
  { title: "Admin Transition Success", description: "ILD Coaching transition from Sachintha to Okitha was smooth; Okitha initiated 8 comments in the final days of Dec, showing early initiative.", type: 'positive' }
];

export const BOA_DAILY_STATS = GROUP_DATA.BOA.daily;
export const MONTHLY_TRENDS = GROUP_DATA.BOA.monthly;
export const MONTHLY_ADMIN_DATA = GROUP_DATA.BOA.admins;
