import Link from 'next/link'
import type { Mode } from '@/lib/types'
import {
  LayoutDashboard,
  ClipboardList,
  PenSquare,
  CheckSquare,
  Newspaper,
  Truck,
} from 'lucide-react'

interface NavItem {
  href: string
  label: string
  icon: React.ReactNode
  managerOnly?: boolean
}

const navItems: NavItem[] = [
  {
    href: '/',
    label: 'ダッシュボード',
    icon: <LayoutDashboard size={18} />,
    managerOnly: true,
  },
  {
    href: '/board',
    label: '掲示板一覧',
    icon: <Newspaper size={18} />,
  },
  {
    href: '/post/new',
    label: '新規投稿',
    icon: <PenSquare size={18} />,
    managerOnly: true,
  },
  {
    href: '/read-status',
    label: '既読管理',
    icon: <CheckSquare size={18} />,
    managerOnly: true,
  },
]

export function Sidebar({ mode }: { mode: Mode }) {
  const visibleItems =
    mode === 'manager'
      ? navItems
      : navItems.filter((item) => !item.managerOnly)

  return (
    <aside className="w-56 min-h-screen bg-slate-900 flex flex-col shrink-0">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Truck size={16} className="text-white" />
          </div>
          <div>
            <div className="text-white text-sm font-bold leading-tight">ロジボード</div>
            <div className="text-slate-400 text-xs">社内情報共有システム</div>
          </div>
        </div>
      </div>

      {/* Mode indicator */}
      <div className="px-4 py-3 border-b border-slate-700">
        <div
          className={`flex items-center gap-2 text-xs px-2 py-1.5 rounded-md font-medium ${
            mode === 'manager'
              ? 'bg-blue-500/20 text-blue-300'
              : 'bg-emerald-500/20 text-emerald-300'
          }`}
        >
          <span>{mode === 'manager' ? '👔' : '👷'}</span>
          <span>{mode === 'manager' ? '管理職モード' : '従業員モード'}</span>
        </div>
        {mode === 'staff' && (
          <p className="text-slate-500 text-xs mt-1.5 px-1">山田 太郎（デモ）</p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {visibleItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition-colors text-sm"
          >
            <span className="text-slate-400">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-slate-700">
        <p className="text-slate-500 text-xs">株式会社サン・エキスプレス</p>
        <p className="text-slate-600 text-xs">© 2025 デモ版</p>
      </div>
    </aside>
  )
}
