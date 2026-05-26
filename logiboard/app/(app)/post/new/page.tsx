import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createPost } from '@/app/actions'
import type { Mode } from '@/lib/types'
import Link from 'next/link'

export default async function NewPostPage() {
  const cookieStore = await cookies()
  const mode = (cookieStore.get('mode')?.value as Mode) ?? 'manager'

  if (mode === 'staff') redirect('/board')

  return (
    <div className="p-6 max-w-2xl space-y-5">
      <div>
        <nav className="flex items-center gap-2 text-sm text-slate-400 mb-4">
          <Link href="/" className="hover:text-blue-600 transition-colors">ダッシュボード</Link>
          <span>/</span>
          <span className="text-slate-600">新規投稿</span>
        </nav>
        <h2 className="text-xl font-bold text-slate-900">新規投稿</h2>
        <p className="text-sm text-slate-500 mt-0.5">投稿後、全従業員の掲示板に即時公開されます</p>
      </div>

      <form action={createPost} className="space-y-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3">基本情報</h3>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700" htmlFor="title">
              タイトル <span className="text-red-500">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              placeholder="例：【緊急】○○での事故発生について"
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700" htmlFor="category">
                カテゴリ <span className="text-red-500">*</span>
              </label>
              <select
                id="category"
                name="category"
                required
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">選択してください</option>
                <option value="accident">事故情報</option>
                <option value="notice">お知らせ</option>
                <option value="video">動画</option>
                <option value="photo">写真</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700" htmlFor="priority">
                優先度 <span className="text-red-500">*</span>
              </label>
              <select
                id="priority"
                name="priority"
                required
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="normal">通常</option>
                <option value="urgent">緊急</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3">本文</h3>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700" htmlFor="body">
              内容 <span className="text-red-500">*</span>
            </label>
            <textarea
              id="body"
              name="body"
              required
              rows={8}
              placeholder="事故の状況、注意事項、対応内容などを記入してください..."
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3">メディア（任意）</h3>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700" htmlFor="media_url">
              動画・画像 URL
            </label>
            <input
              id="media_url"
              name="media_url"
              type="url"
              placeholder="https://www.youtube.com/embed/... または画像URL"
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-slate-400">YouTube埋め込みURL（/embed/形式）または画像のURLを入力</p>
          </div>

          <div className="border-2 border-dashed border-slate-200 rounded-lg p-5 text-center">
            <div className="text-2xl mb-1">📎</div>
            <p className="text-sm text-slate-500">ファイルを選択（デモ版：URLのみ保存）</p>
            <button
              type="button"
              className="mt-2 px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition"
            >
              ファイルを選択
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Link
            href="/board"
            className="px-4 py-2 text-sm text-slate-600 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 transition"
          >
            キャンセル
          </Link>
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            全従業員に投稿する
          </button>
        </div>
      </form>
    </div>
  )
}
