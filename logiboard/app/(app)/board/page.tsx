import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { CategoryBadge, PriorityBadge } from '@/components/CategoryBadge'
import { cookies } from 'next/headers'
import type { Post, Mode, Category, Priority } from '@/lib/types'
import { DEMO_STAFF_EMPLOYEE_ID } from '@/lib/types'

function formatRelative(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffH = Math.floor(diffMs / (1000 * 60 * 60))
  const diffD = Math.floor(diffH / 24)

  if (diffH < 1) return 'たった今'
  if (diffH < 24) return `${diffH}時間前`
  if (diffD < 7) return `${diffD}日前`
  return date.toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' })
}

interface PageProps {
  searchParams: Promise<{ category?: string; priority?: string }>
}

export default async function BoardPage({ searchParams }: PageProps) {
  const cookieStore = await cookies()
  const mode = (cookieStore.get('mode')?.value as Mode) ?? 'manager'
  const params = await searchParams
  const categoryFilter = params.category as Category | undefined
  const priorityFilter = params.priority as Priority | undefined

  let query = supabase.from('posts').select('*').order('created_at', { ascending: false })
  if (categoryFilter) query = query.eq('category', categoryFilter)
  if (priorityFilter) query = query.eq('priority', priorityFilter)

  const { data: posts } = await query
  const allPosts: Post[] = posts ?? []

  let readPostIds = new Set<string>()
  if (mode === 'staff') {
    const { data: readLogs } = await supabase
      .from('read_logs')
      .select('post_id')
      .eq('employee_id', DEMO_STAFF_EMPLOYEE_ID)
    readPostIds = new Set((readLogs ?? []).map((r: { post_id: string }) => r.post_id))
  }

  const categories: { value: Category | ''; label: string }[] = [
    { value: '', label: 'すべて' },
    { value: 'accident', label: '事故情報' },
    { value: 'notice', label: 'お知らせ' },
    { value: 'video', label: '動画' },
    { value: 'photo', label: '写真' },
  ]

  const priorities: { value: Priority | ''; label: string }[] = [
    { value: '', label: 'すべて' },
    { value: 'urgent', label: '緊急のみ' },
    { value: 'normal', label: '通常のみ' },
  ]

  return (
    <div className="p-6 space-y-5 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">掲示板</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {mode === 'staff' ? '情報を確認して「既読にする」ボタンを押してください' : '全社員への情報発信一覧'}
          </p>
        </div>
        {mode === 'manager' && (
          <Link
            href="/post/new"
            className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 rounded-lg text-white hover:bg-blue-700 transition font-medium"
          >
            + 新規投稿
          </Link>
        )}
      </div>

      <div className="flex gap-3 flex-wrap">
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5">
          <span className="text-xs text-slate-500 font-medium mr-1">カテゴリ:</span>
          {categories.map((c) => (
            <Link
              key={c.value}
              href={`/board?${new URLSearchParams({
                ...(c.value ? { category: c.value } : {}),
                ...(priorityFilter ? { priority: priorityFilter } : {}),
              }).toString()}`}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                (categoryFilter ?? '') === c.value
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5">
          <span className="text-xs text-slate-500 font-medium mr-1">優先度:</span>
          {priorities.map((p) => (
            <Link
              key={p.value}
              href={`/board?${new URLSearchParams({
                ...(categoryFilter ? { category: categoryFilter } : {}),
                ...(p.value ? { priority: p.value } : {}),
              }).toString()}`}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                (priorityFilter ?? '') === p.value
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {p.label}
            </Link>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-400">{allPosts.length} 件</p>

      <div className="space-y-3">
        {allPosts.length === 0 && (
          <div className="text-center py-12 text-slate-400 bg-white rounded-xl border border-slate-200">
            投稿がありません
          </div>
        )}
        {allPosts.map((post) => {
          const isUnread = mode === 'staff' && !readPostIds.has(post.id)
          const isUrgent = post.priority === 'urgent'

          return (
            <Link
              key={post.id}
              href={`/board/${post.id}`}
              className={`block bg-white rounded-xl border transition-all hover:shadow-md ${
                isUrgent
                  ? 'border-red-300 border-l-4 border-l-red-500'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="px-5 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <CategoryBadge category={post.category} />
                      <PriorityBadge priority={post.priority} />
                      {isUnread && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-blue-500 text-white">
                          NEW
                        </span>
                      )}
                    </div>
                    <h3
                      className={`font-semibold line-clamp-1 ${
                        isUrgent ? 'text-red-900' : 'text-slate-800'
                      }`}
                    >
                      {post.title}
                    </h3>
                    <p className="text-slate-500 text-sm mt-1 line-clamp-2">{post.body}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
                  <span>{post.author_name}</span>
                  <span>·</span>
                  <span>{post.author_department}</span>
                  <span>·</span>
                  <span>{formatRelative(post.created_at)}</span>
                  {post.media_url && (
                    <>
                      <span>·</span>
                      <span className="text-purple-500">
                        {post.category === 'video' ? '▶ 動画あり' : '📷 写真あり'}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
