'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { DEMO_STAFF_EMPLOYEE_ID } from '@/lib/types'

export async function setMode(mode: 'manager' | 'staff') {
  const cookieStore = await cookies()
  cookieStore.set('mode', mode, { maxAge: 60 * 60 * 24 * 7, path: '/' })
  revalidatePath('/', 'layout')
}

export async function startAsManager() {
  const cookieStore = await cookies()
  cookieStore.set('mode', 'manager', { maxAge: 60 * 60 * 24 * 7, path: '/' })
  redirect('/')
}

export async function startAsStaff() {
  const cookieStore = await cookies()
  cookieStore.set('mode', 'staff', { maxAge: 60 * 60 * 24 * 7, path: '/' })
  redirect('/board')
}

export async function markAsRead(postId: string) {
  await supabase
    .from('read_logs')
    .upsert(
      { post_id: postId, employee_id: DEMO_STAFF_EMPLOYEE_ID },
      { onConflict: 'post_id,employee_id', ignoreDuplicates: true }
    )
  revalidatePath(`/board/${postId}`)
}

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const priority = formData.get('priority') as string
  const body = formData.get('body') as string
  const media_url = (formData.get('media_url') as string) || null

  if (!title || !category || !priority || !body) return

  const { data } = await supabase
    .from('posts')
    .insert({
      title,
      category,
      priority,
      body,
      media_url: media_url || null,
      author_name: '田中 康夫',
      author_department: '管理部',
    })
    .select('id')
    .single()

  revalidatePath('/board')
  revalidatePath('/')
  if (data?.id) redirect(`/board/${data.id}`)
  else redirect('/board')
}
