import { useQuery } from "@tanstack/react-query"
import { getCafeBySlug, getPublicMenu, listPublicCafes } from "@/api/cafe"
import type { Database } from "@/integrations/supabase/types"
import { supabase } from "@/integrations/supabase/client";

/**
 * Returns whether the current user is staff/admin for a given cafe.
 * Tries RPC `is_cafe_staff(cid uuid)` if it exists, otherwise falls back to cafe_members.
 */

type Cafe = Database["public"]["Tables"]["cafes"]["Row"]
type MenuCategory = Database["public"]["Tables"]["menu_categories"]["Row"]
type MenuItem = Database["public"]["Tables"]["menu_items"]["Row"]

export function useIsStaff(cafeId: string) {
  return useQuery({
    queryKey: ["isStaff", cafeId],
    enabled: !!cafeId,
    queryFn: async () => {
      // must be logged in
      const { data: sessionData } = await supabase.auth.getSession();
      const userId = sessionData.session?.user.id;
      if (!userId) return false;

      // 1) Try RPC if you created it in SQL
      const { data: rpcVal, error: rpcErr } = await supabase.rpc("is_cafe_staff", { cid: cafeId });
      if (!rpcErr && typeof rpcVal === "boolean") return rpcVal;

      // 2) Fallback: check cafe_members directly
      const { data, error } = await supabase
        .from("cafe_members")
        .select("role")
        .eq("cafe_id", cafeId)
        .eq("user_id", userId)
        .maybeSingle();

      if (error) {
        // If no row found, PostgREST may return a 406/empty result – just treat as false
        console.warn("useIsStaff fallback error:", error);
        return false;
      }

      return data?.role === "admin" || data?.role === "staff";
    },
  });
}

export function usePublicCafes() {
  return useQuery<Cafe[]>({
    queryKey: ["cafes", "public"],
    queryFn: () => listPublicCafes(),
    staleTime: 60_000,
  })
}

export function useCafeBySlug(slug?: string) {
  return useQuery<Cafe | null>({
    queryKey: ["cafe", "slug", slug],
    enabled: Boolean(slug),
    queryFn: () => (slug ? getCafeBySlug(slug) : Promise.resolve(null)),
    staleTime: 60_000,
  })
}

export function useCafeMenu(cafe_id?: string) {
  return useQuery<{ categories: MenuCategory[]; items: MenuItem[] }>({
    queryKey: ["cafe", cafe_id, "menu", "public"],
    enabled: Boolean(cafe_id),
    queryFn: () =>
      cafe_id ? getPublicMenu(cafe_id) : Promise.resolve({ categories: [], items: [] }),
    staleTime: 60_000,
  })
}

