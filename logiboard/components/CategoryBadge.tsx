import type { Category, Priority } from '@/lib/types'

const categoryConfig: Record<Category, { label: string; className: string }> = {
  accident: { label: '事故情報', className: 'bg-red-100 text-red-700 border border-red-200' },
  notice: { label: 'お知らせ', className: 'bg-blue-100 text-blue-700 border border-blue-200' },
  video: { label: '動画', className: 'bg-purple-100 text-purple-700 border border-purple-200' },
  photo: { label: '写真', className: 'bg-emerald-100 text-emerald-700 border border-emerald-200' },
}

export function CategoryBadge({ category }: { category: Category }) {
  const config = categoryConfig[category]
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  )
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  if (priority === 'urgent') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-red-500 text-white urgent-pulse">
        緊急
      </span>
    )
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
      通常
    </span>
  )
}

export function categoryLabel(category: Category): string {
  return categoryConfig[category]?.label ?? category
}
