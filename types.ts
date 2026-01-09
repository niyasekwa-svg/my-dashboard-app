
export interface DailyStat {
  date: string;
  totalMembers: number;
  pendingMembers: number;
  approvedRequests: number;
  declinedRequests: number;
  posts: number;
  comments: number;
  reactions: number;
  activeMembers: number;
}

export interface AdminActivity {
  owner: string;
  product: string;
  commentsMade: number;
  postsCreated: number;
  anonymousPosts: number;
}

export interface MonthlySummary {
  month: string;
  totalPosts: number;
  totalComments: number;
  totalReactions: number;
  avgActiveMembers: number;
  memberGrowth: number;
  engagementRate: number; // Percentage
  activeAdmins: number;
}

export interface Insight {
  title: string;
  description: string;
  type: 'positive' | 'negative' | 'neutral';
}
