import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { CategoryBadge, PriorityBadge } from '@/components/CategoryBadge'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import type { Post, Mode } from '@/lib/types'
import { FileText, AlertTriangle, BarChart2, Users, Plus, ClipboardList } from 'lucide-react'

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const modeCookie = cookieStore.get('mode')

  if (!modeCookie) redirect('/landing')

  const mode = modeCookie.value as Mode

  if (mode === 'staff') redirect('/board')

  const [postsRes, staffRes, readLogsRes, recentPostsRes] = await Promise.all([
    supabase.from('posts').select('id, priority, created_at'),
    supabase.from('employees').select('id', { count: 'exact', head: true }).eq('role', 'staff'),
    supabase.from('read_logs').select('post_id'),
    supabase.from('posts').select('*').order('created_at', { ascending: false }).limit(5),
  ])

  const allPostMeta = postsRes.data ?? []
  const totalStaff = staffRes.count ?? 12
  const allReadLogs = readLogsRes.data ?? []
  const recentPosts: Post[] = recentPostsRes.data ?? []

  const readCountMap: Record<string, number> = {}
  for (const log of allReadLogs) {
    readCountMap[log.post_id] = (readCountMap[log.post_id] ?? 0) + 1
  }

  const totalPosts = allPostMeta.length

  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  startOfMonth.setHours(0, 0, 0, 0)
  const urgentThisMonth = allPostMeta.filter(
    (p: { id: string; priority: string; created_at: string }) =>
      p.priority === 'urgent' && new Date(p.created_at) >= startOfMonth
  ).length

  const avgReadRate =
    totalPosts === 0
      ? 0
      : Math.round(
          (allPostMeta.reduce(
            (sum: number, p: { id: string; priority: string; created_at: string }) =>
              sum + (readCountMap[p.id] ?? 0),
            0
          ) /
            (totalPosts * totalStaff)) *
            100
        )

  const postsWithUnread = allPostMeta.filter(
    (p: { id: string; priority: string; created_at: string }) =>
      (readCountMap[p.id] ?? 0) < totalStaff
  ).length

  const kpiCards = [
    {
      label: '総投稿数',
      value: totalPosts,
      icon: <FileText size={22} className="text-blue-500" />,
      bg: 'bg-blue-50',
      border: 'border-blue-100',
    },
    {
      label: '緊急投稿（今月）',
      value: urgentThisMonth,
      icon: <AlertTriangle size={22} className="text-red-500" />,
      bg: 'bg-red-50',
      border: 'border-red-100',
    },
    {
      label: '平均既読率',
      value: `${avgReadRate}%`,
      icon: <BarChart2 size={22} className="text-emerald-500" />,
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
    },
    {
      label: '未読者がいる投稿',
      value: postsWithUnread,
      icon: <Users size={22} className="text-amber-500" />,
      bg: 'bg-amber-50',
      border: 'border-amber-100',
    },
  ]

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">ダッシュボード</h2>
          <p className="text-sm text-slate-500 mt-0.5">管理職向け — 全社情報共有の状況を確認</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/board"
            className="flex items-center gap-2 px-4 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition"
          >
            <ClipboardList size={16} />
            掲示板一覧へ
          </Link>
          <Link
            href="/post/new"
            className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 rounded-lg text-white hover:bg-blue-700 transition font-medium"
          >
            <Plus size={16} />
            新規投稿
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {kpiCards.map((card) => (
          <div
            key={card.label}
            className={`${card.bg} ${card.border} border rounded-xl p-4 flex items-start justify-between`}
          >
            <div>
              <p className="text-xs text-slate-500 font-medium">{card.label}</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">{card.value}</p>
            </div>
            <div className={`${card.bg} rounded-lg p-2`}>{card.icon}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800">直近の投稿</h3>
          <Link href="/board" className="text-xs text-blue-600 hover:underline">
            すべて表示 →
          </Link>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500">タイトル</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">カテゴリ</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">優先度</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">投稿日</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">既読率</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {recentPosts.map((post) => {
              const readCount = readCountMap[post.id] ?? 0
              const readRate = Math.round((readCount / totalStaff) * 100)
              return (
                <tr key={post.id} className="hover:bg-slate-50 transition">
                  <td className="px-5 py-3.5">
                    <Link
                      href={`/board/${post.id}`}
                      className="text-slate-800 hover:text-blue-600 font-medium line-clamp-1"
                    >
                      {post.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5">
                    <CategoryBadge category={post.category} />
                  </td>
                  <td className="px-4 py-3.5">
                    <PriorityBadge priority={post.priority} />
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap text-xs">
                    {formatDate(post.created_at)}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            readRate < 30
                              ? 'bg-red-400'
                              : readRate < 70
                              ? 'bg-amber-400'
                              : 'bg-emerald-400'
                          }`}
                          style={{ width: `${readRate}%` }}
                        />
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          readRate < 30
                            ? 'text-red-600'
                            : readRate < 70
                            ? 'text-amber-600'
                            : 'text-emerald-600'
                        }`}
                      >
                        {readRate}%
                      </span>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
