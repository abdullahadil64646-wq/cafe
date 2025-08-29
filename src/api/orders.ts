import { supabase } from "@/integrations/supabase/client"

export type UUID = string
export type CartRow = { menu_item_id: UUID; qty: number; unit_price: number }

export async function createOrder(
  cafe_id: UUID,
  items: CartRow[],
  opts?: {
    fulfillment?: "dine-in" | "takeaway" | "delivery"
    contact_name?: string
    contact_phone?: string
    contact_email?: string
    table_number?: string
    delivery_address?: string
  }
) {
  const { data: sess } = await supabase.auth.getSession()
  const uid = sess.session?.user.id ?? null

  const subtotal = items.reduce((s, i) => s + i.qty * i.unit_price, 0)
  const tax = 0
  const total = subtotal + tax

  const { data: order, error } = await supabase
    .from("orders")
    .insert([
      {
        cafe_id,
        user_id: uid, // if your RLS requires user_id=auth.uid()
        status: "pending",
        fulfillment: opts?.fulfillment ?? "takeaway",
        subtotal,
        tax,
        total,
        contact_name: opts?.contact_name ?? null,
        contact_phone: opts?.contact_phone ?? null,
        contact_email: opts?.contact_email ?? null,
        table_number: opts?.table_number ?? null,
        delivery_address: opts?.delivery_address ?? null,
      },
    ])
    .select("id")
    .single()
  if (error) throw error

  if (items.length) {
    const rows = items.map((i) => ({
      order_id: order.id,
      menu_item_id: i.menu_item_id,
      qty: i.qty,
      unit_price: i.unit_price,
    }))
    const { error: e2 } = await supabase.from("order_items").insert(rows)
    if (e2) throw e2
  }

  return order.id
}
