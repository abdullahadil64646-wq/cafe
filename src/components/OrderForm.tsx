import { supabase } from "@/integrations/supabase/client";
export async function createOrder(cafe_id: string, items: {menu_item_id:string; qty:number; unit_price:number;}[]) {
  const { data: order, error } = await supabase
    .from('orders')
    .insert({ cafe_id })
    .select()
    .single()
  if (error) throw error

  const rows = items.map(i => ({ order_id: order.id, ...i }))
  const { error: e2 } = await supabase.from('order_items').insert(rows)
  if (e2) throw e2
  return order
}
