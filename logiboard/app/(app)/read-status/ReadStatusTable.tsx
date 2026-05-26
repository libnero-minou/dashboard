'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CategoryBadge } from '@/components/CategoryBadge'
import type { Post, Employee } from '@/lib/types'

interface ReadLog {
  post_id: string
  employee_id: string
  read_at: string
}

interface Props {
  posts: Post[]
  staffList: Employee[]
  readLogsByPost: Record<string, ReadLog[]>
  totalStaff: number
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('ja-JP', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatPostDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('ja-JP', {
    month: 'numeric',
    day: 'numeric',
  })
}

export default function ReadStatusTable({ posts, staffList, readLogsByPost, totalStaff }: Props) {
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'read' | 'unread'>('unread')

  return (
    <div>
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50">
            <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500">投稿タイトル</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">カテゴリ</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">投稿日</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">既読</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">未読</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-500 w-36">既読率</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => {
            const logs = readLogsByPost[post.id] ?? []
            const readCount = logs.length
            const unreadCount = totalStaff - readCount
            const readRate = Math.round((readCount / totalStaff) * 100)
            const isExpanded = expandedPostId === post.id
            const isLowRate = readRate < 30

            return (
              <>
                <tr
                  key={post.id}
                  onClick={() => {
                    setExpandedPostId(isExpanded ? null : post.id)
                    setActiveTab('unread')
                  }}
                  className={`cursor-pointer border-t border-slate-100 transition-colors ${
                    isLowRate ? 'bg-red-50 hover:bg-red-100' : 'hover:bg-slate-50'
                  } ${isExpanded ? (isLowRate ? 'bg-red-100' : 'bg-slate-50') : ''}`}
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-300 text-xs">{isExpanded ? '▼' : '▶'}</span>
                      <Link
                        href={`/board/${post.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className={`font-medium hover:text-blue-600 line-clamp-1 ${
                          isLowRate ? 'text-red-800' : 'text-slate-800'
                        }`}
                      >
                        {post.title}
                      </Link>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <CategoryBadge category={post.category} />
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 text-xs whitespace-nowrap">
                    {formatPostDate(post.created_at)}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-emerald-700 font-semibold">{readCount}</span>
                    <span className="text-slate-400 text-xs"> / {totalStaff}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`font-semibold ${unreadCount > 0 ? 'text-red-600' : 'text-slate-400'}`}>
                      {unreadCount}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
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
                        className={`text-xs font-medium w-8 text-right ${
                          readRate < 30 ? 'text-red-600' : readRate < 70 ? 'text-amber-600' : 'text-emerald-600'
                        }`}
                      >
                        {readRate}%
                      </span>
                    </div>
                  </td>
                </tr>

                {isExpanded && (
                  <tr key={`${post.id}-expanded`} className="border-t border-slate-100">
                    <td colSpan={6} className="px-5 py-0">
                      <div className="py-4 space-y-3">
                        <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit">
                          <button
                            onClick={() => setActiveTab('unread')}
                            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                              activeTab === 'unread'
                                ? 'bg-white text-red-600 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            未読 ({unreadCount}名)
                          </button>
                          <button
                            onClick={() => setActiveTab('read')}
                            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                              activeTab === 'read'
                                ? 'bg-white text-emerald-600 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            既読 ({readCount}名)
                          </button>
                        </div>

                        <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                          {activeTab === 'unread' ? (
                            staffList
                              .filter((emp) => !logs.find((l) => l.employee_id === emp.id))
                              .map((emp) => (
                                <div
                                  key={emp.id}
                                  className="flex items-center gap-2 px-3 py-2 bg-red-50 rounded-lg border border-red-100"
                                >
                                  <div className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center text-xs font-bold text-red-700">
                                    {emp.name[0]}
                                  </div>
                                  <div>
                                    <p className="text-xs font-medium text-slate-800">{emp.name}</p>
                                    <p className="text-xs text-slate-400">{emp.department}</p>
                                  </div>
                                </div>
                              ))
                          ) : (
                            staffList
                              .filter((emp) => logs.find((l) => l.employee_id === emp.id))
                              .map((emp) => {
                                const log = logs.find((l) => l.employee_id === emp.id)
                                return (
                                  <div
                                    key={emp.id}
                                    className="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-lg border border-emerald-100"
                                  >
                                    <div className="w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-700">
                                      {emp.name[0]}
                                    </div>
                                    <div>
                                      <p className="text-xs font-medium text-slate-800">{emp.name}</p>
                                      <p className="text-xs text-slate-400">
                                        {log ? formatDate(log.read_at) : ''}
                                      </p>
                                    </div>
                                  </div>
                                )
                              })
                          )}
                          {activeTab === 'unread' && unreadCount === 0 && (
                            <div className="col-span-3 text-center py-4 text-sm text-emerald-600 font-medium">
                              ✓ 全員が既読済みです
                            </div>
                          )}
                          {activeTab === 'read' && readCount === 0 && (
                            <div className="col-span-3 text-center py-4 text-sm text-slate-400">
                              まだ誰も読んでいません
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
