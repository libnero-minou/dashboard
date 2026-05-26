import { cookies } from 'next/headers'
import { Sidebar } from '@/components/Sidebar'
import { ModeToggle } from '@/components/ModeToggle'
import type { Mode } from '@/lib/types'

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const mode = (cookieStore.get('mode')?.value as Mode) ?? 'manager'

  return (
    <div className="h-full flex">
      <Sidebar mode={mode} />

      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-base font-semibold text-slate-800">ロジボード</h1>
            <p className="text-xs text-slate-500">社内情報共有システム — 株式会社サン・エキスプレス</p>
          </div>
          <ModeToggle currentMode={mode} />
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-50">
          {children}
        </main>
      </div>
    </div>
  )
}
