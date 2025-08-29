import { supabase } from "@/integrations/supabase/client";

export async function uploadCafeImage(cafe_id: string, file: File) {
  const path = `cafes/${cafe_id}/${Date.now()}-${file.name}`
  const { data, error } = await supabase.storage.from('public-images').upload(path, file)
  if (error) throw error
  const { data: url } = supabase.storage.from('public-images').getPublicUrl(path)
  return url?.publicUrl
}
