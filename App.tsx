
import React, { useState, useMemo } from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, Legend
} from 'recharts';
import { 
  Users, MessageSquare, Heart, TrendingUp, TrendingDown, 
  Award, AlertCircle, CheckCircle2, LayoutDashboard, Settings,
  ArrowUpRight, ArrowDownRight, UserPlus, Zap, Calendar, Trophy, ChevronRight, BarChart3, LineChart as LucideLineChart
} from 'lucide-react';
import { 
  GROUP_DATA, INSIGHTS 
} from './constants';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#10b981'];

const DashboardCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-2">
    <div className="flex items-center justify-between">
      <div className="p-2 bg-indigo-50 rounded-lg">
        <Icon className="w-5 h-5 text-indigo-600" />
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-sm font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
          {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {change}
        </div>
      )}
    </div>
    <div>
      <p className="text-slate-500 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
    </div>
  </div>
);

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-6">
    <h2 className="text-xl font-bold text-slate-900">{title}</h2>
    {subtitle && <p className="text-slate-500 text-sm">{subtitle}</p>}
  </div>
);

const MiniTrendChart = ({ title, data, dataKey, color, type = 'bar', unit = '', label = 'Last 5 Months' }: any) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col h-full">
    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-4">{title}</p>
    <div className="flex-1 min-h-[120px]">
      <ResponsiveContainer width="100%" height="100%">
        {type === 'bar' ? (
          <BarChart data={data}>
            <XAxis dataKey="month" hide />
            <Tooltip 
              cursor={{fill: '#f8fafc'}}
              contentStyle={{ fontSize: '12px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
          </BarChart>
        ) : (
          <LineChart data={data}>
            <XAxis dataKey="month" hide />
            <Tooltip 
              contentStyle={{ fontSize: '12px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={3} dot={{ r: 4, fill: color }} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
    <div className="mt-2 flex justify-between items-end">
      <div className="text-lg font-bold text-slate-900">
        {data[data.length-1][dataKey]}{unit}
      </div>
      <div className="text-[10px] text-slate-400 font-medium">{label}</div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<'BOA' | 'ILD'>('BOA');
  const [performanceMonth, setPerformanceMonth] = useState<'November' | 'December'>('December');

  const activeGroupData = GROUP_DATA[activeGroupId];
  const currentAdminStats = activeGroupData.admins[performanceMonth];
  const allAdmins = Array.from(new Set([
    ...activeGroupData.admins.November.map(a => a.name), 
    ...activeGroupData.admins.December.map(a => a.name)
  ]));

  const augToDecData = useMemo(() => {
    return activeGroupData.monthly.filter(m => ['Aug', 'Sep', 'Oct', 'Nov', 'Dec'].includes(m.month));
  }, [activeGroupData]);

  const topPerformer = useMemo(() => {
    return [...currentAdminStats].sort((a, b) => (b.posts + b.comments) - (a.posts + a.comments))[0];
  }, [currentAdminStats]);

  const stats = useMemo(() => {
    const last = activeGroupData.daily[activeGroupData.daily.length - 1];
    const month = activeGroupData.monthly[activeGroupData.monthly.length - 1];
    return {
      totalMembers: last.totalMembers.toLocaleString(),
      activeDaily: last.activeMembers.toLocaleString(),
      avgGrowth: month.memberGrowth > 0 ? `+${month.memberGrowth}` : month.memberGrowth,
      engagementRate: `${month.engagementRate}%`
    };
  }, [activeGroupData]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-slate-900 text-slate-300 p-6 flex flex-col border-r border-slate-800">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">EngageHub</h1>
            <p className="text-xs text-slate-500">CEO Executive Suite</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <button className="flex items-center gap-3 w-full px-4 py-3 bg-indigo-600 text-white rounded-xl transition-all shadow-lg shadow-indigo-900/20">
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium text-sm">Overview</span>
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-slate-800 rounded-xl transition-all text-slate-400 hover:text-white">
            <Users className="w-5 h-5" />
            <span className="font-medium text-sm">Team Activity</span>
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-slate-800 rounded-xl transition-all text-slate-400 hover:text-white">
            <Settings className="w-5 h-5" />
            <span className="font-medium text-sm">Reports</span>
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800 px-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-bold text-white text-xs">CEO</div>
            <div>
              <p className="text-sm font-medium text-white">Admin Dashboard</p>
              <p className="text-xs text-slate-500">Role: Executive</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 lg:p-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{activeGroupId === 'BOA' ? 'Business of Aesthetics' : 'I Love Dentistry'}</h1>
            <p className="text-slate-500 mt-1">Strategic performance overview from August to December 2025</p>
          </div>
          
          <div className="flex items-center bg-white p-1 rounded-xl shadow-sm border border-slate-200 self-start">
            <button 
              onClick={() => setActiveGroupId('BOA')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${activeGroupId === 'BOA' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              BOA Group
            </button>
            <button 
              onClick={() => setActiveGroupId('ILD')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${activeGroupId === 'ILD' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              ILD Group
            </button>
          </div>
        </header>

        {/* Top Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <DashboardCard title="Total Members" value={stats.totalMembers} change={stats.avgGrowth} icon={Users} trend="up" />
          <DashboardCard title="Active Daily" value={stats.activeDaily} change="+12.1%" icon={TrendingUp} trend="up" />
          <DashboardCard title="Engagement Rate" value={stats.engagementRate} change="+0.8%" icon={MessageSquare} trend="up" />
          <DashboardCard title="Pending Requests" value="76" change="Requires Action" icon={UserPlus} trend="neutral" />
        </div>

        {/* Group Performance Trend: Aug to Dec */}
        <div className="mb-10">
          <SectionHeader title="Group Performance Trend: Aug to Dec 2025" subtitle="Tracking growth momentum and algorithmic health" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <MiniTrendChart title="Total Posts per Month" data={augToDecData} dataKey="totalPosts" color="#6366f1" label="Aug - Dec" />
            <MiniTrendChart title="Total Comments per Month" data={augToDecData} dataKey="totalComments" color="#ec4899" label="Aug - Dec" />
            <MiniTrendChart title="Engagement Rate Trend" data={augToDecData} dataKey="engagementRate" color="#10b981" type="line" unit="%" label="Aug - Dec" />
            <MiniTrendChart title="Active Admins per Month" data={augToDecData} dataKey="activeAdmins" color="#f59e0b" label="Aug - Dec" />
          </div>
          
          {/* Trend Insight Box */}
          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl flex items-start gap-4 shadow-sm">
            <div className="p-2 bg-indigo-600 rounded-lg text-white">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-indigo-900 mb-1 text-base">Trend Insight for {activeGroupId}</h4>
              <ul className="text-sm text-indigo-700 space-y-1 list-disc list-inside">
                <li><strong>Engagement peaked in November</strong> due to concentrated admin activity.</li>
                <li><strong>December saw {activeGroupId === 'ILD' ? 'increased' : 'stable'} comment volume</strong> despite seasonal slowdown.</li>
                <li><strong>Comment-driven content</strong> is the primary driver of member growth in both groups.</li>
                <li><strong>Team Health</strong>: {activeGroupId === 'ILD' ? 'Okitha has initiated active involvement following Sachintha.' : 'Consistent team lineup in BOA is maintaining steady posting schedules.'}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="h-px bg-slate-200 mb-10" />

        {/* ADMIN PERFORMANCE COMPARISON TABLE */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-10 overflow-hidden">
          <SectionHeader title={`${activeGroupId} Monthly Admin Breakdown`} subtitle="Direct performance comparison: November vs December 2025" />
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider text-left">
                  <th className="px-6 py-4 rounded-tl-xl">Admin Name</th>
                  <th className="px-6 py-4 text-center border-x border-slate-100">Nov Posts</th>
                  <th className="px-6 py-4 text-center">Dec Posts</th>
                  <th className="px-6 py-4 text-center border-x border-slate-100">Nov Comments</th>
                  <th className="px-6 py-4 text-center rounded-tr-xl">Dec Comments</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {allAdmins.map((name, idx) => {
                  const nov = activeGroupData.admins.November.find(a => a.name === name) || { posts: 0, comments: 0 };
                  const dec = activeGroupData.admins.December.find(a => a.name === name) || { posts: 0, comments: 0 };
                  const postDiff = dec.posts - nov.posts;
                  const commDiff = dec.comments - nov.comments;

                  return (
                    <tr key={name} className="hover:bg-slate-50 transition-all">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">
                            {name[0]}
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">{name}</span>
                            {activeGroupId === 'ILD' && name === 'Sachintha' && <span className="text-[10px] text-rose-500 font-bold uppercase">Nov Only</span>}
                            {activeGroupId === 'ILD' && name === 'Okitha' && <span className="text-[10px] text-indigo-500 font-bold uppercase">New Admin</span>}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-medium text-slate-600 bg-slate-50/30">{nov.posts || '-'}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-slate-900">{dec.posts || '-'}</span>
                          {dec.posts > 0 && nov.posts > 0 && (
                            <span className={`text-[10px] font-bold ${postDiff >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                              {postDiff > 0 ? '+' : ''}{postDiff}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-medium text-slate-600 bg-slate-50/30">{nov.comments || '-'}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-slate-900">{dec.comments || '-'}</span>
                          {dec.comments > 0 && nov.comments > 0 && (
                            <span className={`text-[10px] font-bold ${commDiff >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                              {commDiff > 0 ? '+' : ''}{commDiff}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex justify-end">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-xs font-bold border border-indigo-100">
              <AlertCircle className="w-4 h-4" />
              {activeGroupId === 'ILD' ? 'Sachintha successfully handed over Coaching duties to Okitha in December.' : 'Niyas leads BOA engagement.'}
            </div>
          </div>
        </div>

        {/* Admin Performance Cards Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
          <div className="xl:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <SectionHeader title={`${activeGroupId} Admin Leaderboard`} subtitle={`Monthly focus: ${performanceMonth}`} />
              <div className="flex bg-slate-100 p-1 rounded-lg">
                <button 
                  onClick={() => setPerformanceMonth('November')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${performanceMonth === 'November' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  November
                </button>
                <button 
                  onClick={() => setPerformanceMonth('December')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${performanceMonth === 'December' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  December
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {currentAdminStats.map((admin, idx) => (
                <div key={idx} className={`p-5 rounded-2xl border-2 transition-all relative overflow-hidden ${admin.name === topPerformer?.name ? 'border-indigo-500 bg-indigo-50/30' : 'border-slate-50 bg-white'}`}>
                  {admin.name === topPerformer?.name && (
                    <div className="absolute top-0 right-0 p-2 bg-indigo-500 text-white rounded-bl-xl shadow-lg">
                      <Trophy className="w-4 h-4" />
                    </div>
                  )}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-sm`} style={{ backgroundColor: COLORS[idx % COLORS.length] }}>
                      {admin.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 truncate max-w-[100px]">{admin.name}</h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Admin</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 text-xs">Posts</span>
                      <span className="text-slate-900 font-bold">{admin.posts}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 text-xs">Comments</span>
                      <span className="text-slate-900 font-bold">{admin.comments}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-2">
                       <div className="bg-indigo-500 h-full" style={{ width: `${Math.min(100, (admin.posts / 80) * 100)}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
            <SectionHeader title="Team Intelligence" subtitle={`Key observations for ${activeGroupId}`} />
            <div className="flex-1 space-y-6">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="flex items-center gap-2 text-emerald-700 font-bold mb-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm">MVP: {topPerformer?.name}</span>
                </div>
                <p className="text-xs text-emerald-600 leading-relaxed">
                  Leading {activeGroupId} in combined activities during {performanceMonth}. High interaction rate is vital for community health.
                </p>
              </div>

              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="flex items-center gap-2 text-indigo-700 font-bold mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Admin Performance</span>
                </div>
                <p className="text-xs text-indigo-600 leading-relaxed">
                  {activeGroupId === 'ILD' ? 'Niyas is currently the strongest engagement driver for I Love Dentistry with 260+ comments in Dec.' : 'Consistent team lineup in BOA is maintaining steady posting schedules.'}
                </p>
              </div>

              <div className="pt-4 mt-auto">
                <div className="bg-slate-900 p-4 rounded-xl text-white">
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-2 tracking-widest">Recommended Action</p>
                  <p className="text-sm font-medium">Standardize the comment-to-post ratio across the team to 4:1 for better algorithm exposure.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Insights & Monthly Trend */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <SectionHeader title="CEO Executive Summaries" subtitle="Cross-group strategic findings" />
            <div className="space-y-4">
              {INSIGHTS.map((insight, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl shadow-sm flex gap-4 items-start border-l-4 border-l-indigo-500">
                  <div className="mt-1">
                    {insight.type === 'positive' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                    {insight.type === 'negative' && <AlertCircle className="w-5 h-5 text-rose-500" />}
                    {insight.type === 'neutral' && <Award className="w-5 h-5 text-indigo-500" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{insight.title}</h4>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
            <SectionHeader title="Total Engagement Trend" subtitle="Posts & Reactions Growth (Aug - Dec)" />
             <div className="h-[250px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={augToDecData}>
                  <defs>
                    <linearGradient id="colorReactions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="totalReactions" name="Reactions" stroke="#6366f1" fillOpacity={1} fill="url(#colorReactions)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Action Call for CEO */}
        <div className="mt-10 bg-indigo-600 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-white shadow-xl shadow-indigo-100">
          <div>
            <h3 className="text-2xl font-bold">Strategic Q4 Report Generated</h3>
            <p className="text-indigo-100 mt-2 max-w-lg">
              The {activeGroupId} data set shows that community re-engagement is effectively moving from 'volume' (posts) to 'depth' (comments).
            </p>
          </div>
          <button className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition-all whitespace-nowrap">
            Print Full CEO Summary
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;
