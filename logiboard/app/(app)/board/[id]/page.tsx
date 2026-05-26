import { supabase } from '@/lib/supabase'
import { cookies } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CategoryBadge, PriorityBadge } from '@/components/CategoryBadge'
import { markAsRead } from '@/app/actions'
import type { Post, Mode } from '@/lib/types'
import { DEMO_STAFF_EMPLOYEE_ID } from '@/lib/types'

interface PageProps {
  params: Promise<{ id: string }>
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function isYouTubeUrl(url: string): boolean {
  return url.includes('youtube.com') || url.includes('youtu.be')
}

export default async function PostDetailPage({ params }: PageProps) {
  const { id } = await params
  const cookieStore = await cookies()
  const mode = (cookieStore.get('mode')?.value as Mode) ?? 'manager'

  const { data: postData } = await supabase.from('posts').select('*').eq('id', id).single()
  if (!postData) notFound()
  const post = postData as Post

  const { data: readLogData } = await supabase
    .from('read_logs')
    .select('id, read_at')
    .eq('post_id', id)
    .eq('employee_id', DEMO_STAFF_EMPLOYEE_ID)
    .maybeSingle()

  const hasRead = !!readLogData
  const readAt = readLogData?.read_at as string | null

  const { count: readCount } = await supabase
    .from('read_logs')
    .select('id', { count: 'exact', head: true })
    .eq('post_id', id)

  const { count: totalStaff } = await supabase
    .from('employees')
    .select('id', { count: 'exact', head: true })
    .eq('role', 'staff')

  return (
    <div className="p-6 max-w-3xl space-y-5">
      <nav className="flex items-center gap-2 text-sm text-slate-400">
        <Link href="/board" className="hover:text-blue-600 transition-colors">掲示板</Link>
        <span>/</span>
        <span className="text-slate-600 line-clamp-1">{post.title}</span>
      </nav>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {post.priority === 'urgent' && (
          <div className="bg-red-500 text-white text-sm font-bold text-center py-2 tracking-wide">
            ⚠ 緊急情報 — 必ず内容を確認してください
          </div>
        )}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <CategoryBadge category={post.category} />
            <PriorityBadge priority={post.priority} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{post.title}</h1>
          <div className="flex items-center gap-3 mt-3 text-sm text-slate-500">
            <span className="font-medium text-slate-700">{post.author_name}</span>
            <span className="text-slate-300">|</span>
            <span>{post.author_department}</span>
            <span className="text-slate-300">|</span>
            <span>{formatDate(post.created_at)}</span>
          </div>

          {mode === 'manager' && (
            <div className="mt-4 flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
              <div className="text-center">
                <p className="text-xs text-slate-500">既読数</p>
                <p className="text-lg font-bold text-slate-900">{readCount ?? 0}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500">未読数</p>
                <p className="text-lg font-bold text-red-600">
                  {(totalStaff ?? 0) - (readCount ?? 0)}
                </p>
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 mb-1">
                  既読率 {Math.round(((readCount ?? 0) / (totalStaff ?? 1)) * 100)}%
                </p>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{
                      width: `${Math.round(((readCount ?? 0) / (totalStaff ?? 1)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
              <Link
                href="/read-status"
                className="text-xs text-blue-600 hover:underline whitespace-nowrap"
              >
                既読状況を確認 →
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-sm font-semibold text-slate-500 mb-3">内容</h2>
        <div className="text-slate-800 whitespace-pre-wrap leading-relaxed">{post.body}</div>
      </div>

      {post.media_url && (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-sm font-semibold text-slate-500 mb-4">
            {post.category === 'video' ? '添付動画' : '添付写真'}
          </h2>
          {isYouTubeUrl(post.media_url) ? (
            <div className="aspect-video rounded-lg overflow-hidden bg-black">
              <iframe
                src={post.media_url}
                className="w-full h-full"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          ) : (
            <img
              src={post.media_url}
              alt={post.title}
              className="w-full rounded-lg object-cover max-h-96"
            />
          )}
        </div>
      )}

      {mode === 'staff' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700">既読状況</p>
            {hasRead ? (
              <p className="text-xs text-slate-500 mt-0.5">
                {readAt ? formatDate(readAt) : ''} に確認済み
              </p>
            ) : (
              <p className="text-xs text-slate-500 mt-0.5">
                この投稿をまだ確認していません
              </p>
            )}
          </div>
          {hasRead ? (
            <span className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-50 text-emerald-700 text-sm font-medium border border-emerald-200">
              ✓ 既読済み
            </span>
          ) : (
            <form action={markAsRead.bind(null, id)}>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
              >
                既読にする
              </button>
            </form>
          )}
        </div>
      )}

      <div>
        <Link href="/board" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">
          ← 掲示板一覧に戻る
        </Link>
      </div>
    </div>
  )
}
