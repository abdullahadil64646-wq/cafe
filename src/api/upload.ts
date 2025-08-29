import { supabase } from "@/integrations/supabase/client";

// bucket: 'public-images'  :contentReference[oaicite:14]{index=14}
export async function uploadCafeImage(cafe_id: string, file: File, filename = "logo.jpg") {
  const path = `cafes/${cafe_id}/${Date.now()}-${filename}`;
  const { data, error } = await supabase.storage.from("public-images").upload(path, file, { upsert: false });
  if (error) throw error;

  const { data: pub } = supabase.storage.from("public-images").getPublicUrl(path);
  return { path: data?.path ?? path, publicUrl: pub.publicUrl };
}
