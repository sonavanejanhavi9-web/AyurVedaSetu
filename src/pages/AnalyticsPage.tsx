import React, { useState } from 'react';
import { 
  BarChart3, 
  BookOpen, 
  Leaf, 
  CheckCircle2, 
  Trophy, 
  History, 
  RotateCcw,
  MessageSquareText,
  PieChart,
  Calendar
} from 'lucide-react';
import { db } from '../services/db';

interface AnalyticsPageProps {
  onNavigate: (tab: string, entryId?: string) => void;
}

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ onNavigate }) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const analytics = db.getAnalyticsSummary();
  const attempts = db.getQuizAttempts();
  const activities = db.getActivityHistory();
  const feedback = db.getFeedbackRecords();

  const handleResetData = () => {
    if (window.confirm('Reset local activity, quiz attempts, and restore default seed state?')) {
      db.resetToDefaultSeed();
      setRefreshKey(prev => prev + 1);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-150 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6DCBA] pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#996515]">
            Scholarly Metric Tracker · Live Relational Registry
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#163826] mt-1">
            Learning Analytics & Activity
          </h1>
          <p className="text-xs text-[#6B5F4A]">
            Real-time analytics computed directly from the local SQLite-backed knowledge and assessment store.
          </p>
        </div>

        <button
          onClick={handleResetData}
          className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#D9CDAE] text-[#7A401D] hover:bg-[#FAF0E6] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Store</span>
        </button>
      </div>

      {/* Top Stat Cards (Calculated directly from stored data) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-[#E6DCBA] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#8C6D1F]">
            <span className="font-semibold uppercase tracking-wider">Total Records</span>
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="text-3xl font-bold font-serif text-[#163826]">
            {analytics.totalEntries}
          </div>
          <div className="text-[11px] text-[#25613D] flex items-center gap-1 pt-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>{analytics.verifiedEntries} verified against texts</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6DCBA] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#8C6D1F]">
            <span className="font-semibold uppercase tracking-wider">Medicinal Flora</span>
            <Leaf className="w-4 h-4" />
          </div>
          <div className="text-3xl font-bold font-serif text-[#163826]">
            {analytics.totalPlants}
          </div>
          <div className="text-[11px] text-[#6E614D] pt-1">
            Rasa Panchaka monographs
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6DCBA] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#8C6D1F]">
            <span className="font-semibold uppercase tracking-wider">Quiz Attempts</span>
            <Trophy className="w-4 h-4" />
          </div>
          <div className="text-3xl font-bold font-serif text-[#163826]">
            {analytics.totalQuizzesAttempted}
          </div>
          <div className="text-[11px] text-[#6E614D] pt-1">
            Avg Score: <strong>{analytics.averageQuizScore}%</strong>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6DCBA] space-y-1">
          <div className="flex items-center justify-between text-xs text-[#8C6D1F]">
            <span className="font-semibold uppercase tracking-wider">Authoritative Sources</span>
            <BarChart3 className="w-4 h-4" />
          </div>
          <div className="text-3xl font-bold font-serif text-[#163826]">
            {analytics.totalSources}
          </div>
          <div className="text-[11px] text-[#6E614D] pt-1">
            API, Charaka, Sushruta, Kew
          </div>
        </div>

      </div>

      {/* Category Breakdown & Topic Coverage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Category Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-[#E6DCBA] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-[#163826] flex items-center gap-2">
              <PieChart className="w-4 h-4 text-[#8C6D1F]" />
              <span>Knowledge Distribution by IKS Category</span>
            </h3>
          </div>

          <div className="space-y-2.5">
            {Object.entries(analytics.categoryDistribution).map(([cat, count]) => {
              const pct = Math.round((count / analytics.totalEntries) * 100);
              return (
                <div key={cat} className="space-y-1 text-xs">
                  <div className="flex justify-between text-[#473D2C]">
                    <span className="font-medium">{cat}</span>
                    <span className="font-mono text-[#8C6D1F]">{count} ({pct}%)</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#F2ECDD] overflow-hidden">
                    <div 
                      className="h-full bg-[#163826] rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quiz Topic Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-[#E6DCBA] space-y-4">
          <h3 className="font-serif text-base font-bold text-[#163826] flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#8C6D1F]" />
            <span>Assessment Question Bank Coverage</span>
          </h3>

          <div className="space-y-2.5">
            {Object.entries(analytics.topicDistribution).map(([topic, count]) => {
              const pct = Math.round((count / analytics.totalQuestions) * 100);
              return (
                <div key={topic} className="space-y-1 text-xs">
                  <div className="flex justify-between text-[#473D2C]">
                    <span className="font-medium">{topic}</span>
                    <span className="font-mono text-[#8C6D1F]">{count} Qs ({pct}%)</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#F2ECDD] overflow-hidden">
                    <div 
                      className="h-full bg-[#996515] rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 text-[11px] text-[#786D58] border-t border-[#F2EADB]">
            Total questions in active repository: <strong>{analytics.totalQuestions}</strong>
          </div>
        </div>

      </div>

      {/* Quiz Attempts History Table */}
      <div className="bg-white p-6 rounded-2xl border border-[#E6DCBA] space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-base font-bold text-[#163826] flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#8C6D1F]" />
            <span>Recent Quiz Performance Logs</span>
          </h3>
          <span className="text-xs text-[#706550]">
            {attempts.length} attempts logged
          </span>
        </div>

        {attempts.length === 0 ? (
          <div className="text-center py-8 text-xs text-[#7A6F5B] bg-[#FAF7F0] rounded-xl border border-[#EBE1C9]">
            No quiz attempts recorded yet. Take an interactive quiz in the <strong>IKS Quiz</strong> section to see live performance tracking.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-[#E6DCBA] text-[#8C6D1F] uppercase font-semibold text-[10px]">
                  <th className="py-2 px-3">Topic</th>
                  <th className="py-2 px-3">Score</th>
                  <th className="py-2 px-3">Percentage</th>
                  <th className="py-2 px-3">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EADB]">
                {attempts.slice(0, 8).map(att => (
                  <tr key={att.id} className="hover:bg-[#FAF7F0]">
                    <td className="py-2.5 px-3 font-semibold text-[#163826]">{att.topic}</td>
                    <td className="py-2.5 px-3 font-mono">{att.score} / {att.totalQuestions}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        att.percentage >= 70 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {att.percentage}%
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#786D58]">
                      {new Date(att.attemptedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · {new Date(att.attemptedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Activity History & User Feedback */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Activity Log */}
        <div className="bg-white p-6 rounded-2xl border border-[#E6DCBA] space-y-4">
          <h3 className="font-serif text-base font-bold text-[#163826] flex items-center gap-2">
            <History className="w-4 h-4 text-[#8C6D1F]" />
            <span>Session Activity Stream</span>
          </h3>

          <div className="space-y-3 max-h-72 overflow-y-auto">
            {activities.length === 0 ? (
              <p className="text-xs text-[#7A6F5B]">No activity recorded yet.</p>
            ) : (
              activities.slice(0, 10).map(act => (
                <div key={act.id} className="text-xs p-3 rounded-xl bg-[#FAF7F0] border border-[#EBE1C9] space-y-0.5">
                  <div className="font-semibold text-[#163826]">{act.title}</div>
                  {act.details && <div className="text-[11px] text-[#635742]">{act.details}</div>}
                  <div className="text-[10px] text-[#8C7A5F] pt-0.5">
                    {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Feedback Log */}
        <div className="bg-white p-6 rounded-2xl border border-[#E6DCBA] space-y-4">
          <h3 className="font-serif text-base font-bold text-[#163826] flex items-center gap-2">
            <MessageSquareText className="w-4 h-4 text-[#8C6D1F]" />
            <span>Community Feedback & Corrections Log</span>
          </h3>

          <div className="space-y-3 max-h-72 overflow-y-auto">
            {feedback.length === 0 ? (
              <div className="p-4 bg-[#FAF7F0] rounded-xl border border-[#EBE1C9] text-xs text-[#7A6F5B] text-center">
                No correction reports submitted. Use the <em>Suggest Correction</em> button on any entry to log feedback into the SQLite database.
              </div>
            ) : (
              feedback.map(fb => (
                <div key={fb.id} className="text-xs p-3 rounded-xl bg-[#FAF7F0] border border-[#EBE1C9] space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold text-[#163826]">{fb.feedbackType}</span>
                    <span className="text-[10px] text-[#8C6D1F] bg-[#FAF3DE] px-1.5 py-0.5 rounded">
                      {fb.userRole || 'Scholar'}
                    </span>
                  </div>
                  <div className="text-[#3D3321]">{fb.message}</div>
                  <div className="text-[10px] text-[#8C7A5F]">
                    Target: <strong>{fb.recordTitle}</strong> · By {fb.userName || 'Scholar'}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
