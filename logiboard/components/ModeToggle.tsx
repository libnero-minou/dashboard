'use client'

import { useTransition } from 'react'
import { setMode } from '@/app/actions'
import type { Mode } from '@/lib/types'

export function ModeToggle({ currentMode }: { currentMode: Mode }) {
  const [isPending, startTransition] = useTransition()

  const handleToggle = (mode: Mode) => {
    startTransition(() => {
      setMode(mode)
    })
  }

  return (
    <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
      <button
        onClick={() => handleToggle('manager')}
        disabled={isPending}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          currentMode === 'manager'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        <span>👔</span>
        <span>管理職モード</span>
      </button>
      <button
        onClick={() => handleToggle('staff')}
        disabled={isPending}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          currentMode === 'staff'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        <span>👷</span>
        <span>従業員モード</span>
      </button>
    </div>
  )
}
