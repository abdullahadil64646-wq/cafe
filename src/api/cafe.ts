import { supabase } from "@/integrations/supabase/client"
import type { Database } from "@/integrations/supabase/types"

type Cafe = Database["public"]["Tables"]["cafes"]["Row"]
type MenuCategory = Database["public"]["Tables"]["menu_categories"]["Row"]
type MenuItem = Database["public"]["Tables"]["menu_items"]["Row"]

export async function listPublicCafes(): Promise<Cafe[]> {
  const { data, error } = await supabase
    .from("cafes")
    .select("*")
    .eq("is_public", true)
    .order("created_at", { ascending: false })

  if (error) throw error
  return data ?? []
}

export async function getCafeBySlug(slug: string): Promise<Cafe | null> {
  const { data, error } = await supabase
    .from("cafes")
    .select("*")
    .eq("slug", slug)
    .maybeSingle()

  if (error) throw error
  return data ?? null
}

export async function getPublicMenu(cafe_id: string): Promise<{
  categories: MenuCategory[]
  items: MenuItem[]
}> {
  const cats = await supabase
    .from("menu_categories")
    .select("*")
    .eq("cafe_id", cafe_id)
    .eq("is_public", true)
    .order("sort_order", { ascending: true })
  if (cats.error) throw cats.error

  const items = await supabase
    .from("menu_items")
    .select("*")
    .eq("cafe_id", cafe_id)
    .eq("is_public", true)
    .eq("is_available", true)
    .order("sort_order", { ascending: true })
  if (items.error) throw items.error

  return {
    categories: cats.data ?? [],
    items: items.data ?? [],
  }
}

