import { supabase } from "@/integrations/supabase/client";
export async function createReservation(payload: {
  cafe_id: string; reserved_for: string; party_size: number; name: string; phone: string; email?: string;
}) {
  const { data, error } = await supabase.from('reservations').insert(payload).select().single()
  if (error) throw error
  return data
}
