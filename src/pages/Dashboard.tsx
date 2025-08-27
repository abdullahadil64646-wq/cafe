export async function myMembership(cafe_id: string) {
  // RLS will filter to auth.uid() only; returns row if member
  return supabase.from('cafe_members').select('role').eq('cafe_id', cafe_id).maybeSingle()
}
