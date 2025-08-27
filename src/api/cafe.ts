import { supabase } from '@/integrations/supabase/client'

export async function listPublicCafes() {
  return await supabase.from('cafes').select('*').eq('is_public', true)
}

export async function listPublicMenu(cafe_id: string) {
  const { data: categories, error } = await supabase
    .from('menu_categories')
    .select('id,name,sort_order')
    .eq('cafe_id', cafe_id)
    .eq('is_public', true)
    .order('sort_order')
  if (error) throw error

  const { data: items, error: e2 } = await supabase
    .from('menu_items')
    .select('id,name,description,price,image_url,category_id,is_available')
    .eq('cafe_id', cafe_id)
    .eq('is_public', true)
    .eq('is_available', true)
    .order('sort_order')
  if (e2) throw e2

  return { categories, items }
}
