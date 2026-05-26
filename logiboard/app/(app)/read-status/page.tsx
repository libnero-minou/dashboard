import { supabase } from '@/lib/supabase'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import type { Post, Employee, Mode } from '@/lib/types'
import ReadStatusTable from './ReadStatusTable'

export default async function ReadStatusPage() {
  const cookieStore = await cookies()
  const mode = (cookieStore.get('mode')?.value as Mode) ?? 'manager'

  if (mode === 'staff') redirect('/board')

  const [postsRes, employeesRes, readLogsRes] = await Promise.all([
    supabase.from('posts').select('*').order('created_at', { ascending: false }),
    supabase.from('employees').select('*').eq('role', 'staff'),
    supabase.from('read_logs').select('post_id, employee_id, read_at'),
  ])

  const posts: Post[] = postsRes.data ?? []
  const staffList: Employee[] = employeesRes.data ?? []
  const allReadLogs: { post_id: string; employee_id: string; read_at: string }[] =
    readLogsRes.data ?? []

  const totalStaff = staffList.length

  const readLogsByPost: Record<string, { post_id: string; employee_id: string; read_at: string }[]> = {}
  for (const log of allReadLogs) {
    if (!readLogsByPost[log.post_id]) readLogsByPost[log.post_id] = []
    readLogsByPost[log.post_id].push(log)
  }

  return (
    <div className="p-6 space-y-5 max-w-5xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900">既読管理</h2>
        <p className="text-sm text-slate-500 mt-0.5">投稿ごとの既読・未読状況を確認できます</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <p className="text-sm text-slate-600">
            対象スタッフ: <strong>{totalStaff}名</strong>
          </p>
        </div>
        <ReadStatusTable
          posts={posts}
          staffList={staffList}
          readLogsByPost={readLogsByPost}
          totalStaff={totalStaff}
        />
      </div>
    </div>
  )
}
