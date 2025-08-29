import { supabase } from "@/integrations/supabase/client"

export async function createReservation(input: {
  cafe_id: string
  reserved_for: string | Date   // timestamptz
  party_size: number
  name: string
  phone: string
  email?: string
  notes?: string
}) {
  const { data: sess } = await supabase.auth.getSession()
  const uid = sess.session?.user.id ?? null

  const reserved_for =
    typeof input.reserved_for === "string"
      ? input.reserved_for
      : input.reserved_for.toISOString()

  const { data, error } = await supabase
    .from("reservations")
    .insert([
      {
        cafe_id: input.cafe_id,
        user_id: uid,
        name: input.name,
        phone: input.phone,
        email: input.email ?? null,
        party_size: input.party_size,
        reserved_for,
        status: "requested",
        notes: input.notes ?? null,
      },
    ])
    .select("id")
    .single()

  if (error) throw error
  return data.id
}
