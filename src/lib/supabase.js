import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase 환경변수가 설정되지 않았습니다.')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

export async function ensureSession() {
  const { data, error } = await supabase.auth.getSession()

  if (error) throw error

  if (!data.session) {
    throw new Error('사용자 인증이 필요합니다.')
  }

  return data.session
}

export async function signInWithCaptcha(captchaToken) {
  const { data, error } =
    await supabase.auth.signInAnonymously({
      options: { captchaToken },
    })

  if (error) throw error

  return data.session
}

// 학습 목록 조회
export async function getItems() {
  await ensureSession()

  const { data, error } = await supabase
    .from('study_items')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// 학습 상세 조회
export async function getItem(id) {
  await ensureSession()

  const { data, error } = await supabase
    .from('study_items')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) throw error
  return data
}

// 학습 등록
export async function createItem(values) {
  await ensureSession()

  const { data, error } = await supabase
    .from('study_items')
    .insert(values)
    .select()
    .single()

  if (error) throw error
  return data
}

// 학습 수정
export async function updateItem(id, values) {
  await ensureSession()

  const { data, error } = await supabase
    .from('study_items')
    .update({
      ...values,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

// 학습 삭제
export async function deleteItem(id) {
  await ensureSession()

  const { error } = await supabase
    .from('study_items')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw error
}