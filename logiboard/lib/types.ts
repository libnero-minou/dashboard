export type Category = 'accident' | 'notice' | 'video' | 'photo'
export type Priority = 'urgent' | 'normal'
export type Role = 'manager' | 'staff'
export type Mode = 'manager' | 'staff'

export interface Post {
  id: string
  title: string
  category: Category
  priority: Priority
  body: string
  media_url: string | null
  author_name: string
  author_department: string
  created_at: string
}

export interface Employee {
  id: string
  name: string
  department: string
  role: Role
  created_at: string
}

export interface ReadLog {
  id: string
  post_id: string
  employee_id: string
  read_at: string
}

// 管理職ダッシュボード用の集計型
export interface PostWithReadStats extends Post {
  read_count: number
  total_staff: number
  read_rate: number
}

// 既読管理画面用
export interface ReadDetail {
  employee_id: string
  employee_name: string
  department: string
  read_at: string | null
  has_read: boolean
}

// デモ用固定の従業員ID (山田太郎 = スタッフモードのデモユーザー)
export const DEMO_STAFF_EMPLOYEE_ID = 'aa000000-0000-0000-0000-000000000004'
export const DEMO_STAFF_NAME = '山田 太郎'
