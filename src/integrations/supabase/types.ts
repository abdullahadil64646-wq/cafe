// src/integrations/supabase/types.ts
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          phone: string | null
          role: 'customer' | 'staff' | 'admin'
          default_cafe_id: string | null
          created_at: string | null
        }
        Insert: {
          id: string
          full_name?: string | null
          phone?: string | null
          role?: 'customer' | 'staff' | 'admin'
          default_cafe_id?: string | null
          created_at?: string | null
        }
        Update: Partial<Database['public']['Tables']['profiles']['Row']>
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey",
            columns: ["id"],
            referencedRelation: "users",
            referencedColumns: ["id"]
          }
        ]
      }

      cafes: {
        Row: {
          id: string
          slug: string
          name: string
          city: string
          neighborhood: string | null
          address: string | null
          phone: string | null
          whatsapp: string | null
          is_public: boolean | null
          is_open: boolean | null
          hours: Json | null
          logo_url: string | null
          cover_url: string | null
          instagram_url: string | null
          latitude: number | null
          longitude: number | null
          created_at: string | null
        }
        Insert: {
          id?: string
          slug: string
          name: string
          city?: string
          neighborhood?: string | null
          address?: string | null
          phone?: string | null
          whatsapp?: string | null
          is_public?: boolean | null
          is_open?: boolean | null
          hours?: Json | null
          logo_url?: string | null
          cover_url?: string | null
          instagram_url?: string | null
          latitude?: number | null
          longitude?: number | null
          created_at?: string | null
        }
        Update: Partial<Database['public']['Tables']['cafes']['Row']>
        Relationships: []
      }

      cafe_members: {
        Row: {
          cafe_id: string
          user_id: string
          role: 'admin' | 'staff'
          created_at: string | null
        }
        Insert: {
          cafe_id: string
          user_id: string
          role: 'admin' | 'staff'
          created_at?: string | null
        }
        Update: Partial<Database['public']['Tables']['cafe_members']['Row']>
        Relationships: [
          {
            foreignKeyName: "cafe_members_cafe_id_fkey",
            columns: ["cafe_id"],
            referencedRelation: "cafes",
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cafe_members_user_id_fkey",
            columns: ["user_id"],
            referencedRelation: "users",
            referencedColumns: ["id"]
          }
        ]
      }

      menu_categories: {
        Row: {
          id: string
          cafe_id: string
          name: string
          sort_order: number | null
          is_public: boolean | null
        }
        Insert: {
          id?: string
          cafe_id: string
          name: string
          sort_order?: number | null
          is_public?: boolean | null
        }
        Update: Partial<Database['public']['Tables']['menu_categories']['Row']>
        Relationships: [
          {
            foreignKeyName: "menu_categories_cafe_id_fkey",
            columns: ["cafe_id"],
            referencedRelation: "cafes",
            referencedColumns: ["id"]
          }
        ]
      }

      menu_items: {
        Row: {
          id: string
          cafe_id: string
          category_id: string
          name: string
          description: string | null
          price: string              // numeric -> string in Row
          is_available: boolean | null
          image_url: string | null
          tags: string[] | null      // text[]
          sort_order: number | null
          is_public: boolean | null
          created_at: string | null
        }
        Insert: {
          id?: string
          cafe_id: string
          category_id: string
          name: string
          description?: string | null
          price: number | string     // allow number on Insert
          is_available?: boolean | null
          image_url?: string | null
          tags?: string[] | null
          sort_order?: number | null
          is_public?: boolean | null
          created_at?: string | null
        }
        Update: Partial<Database['public']['Tables']['menu_items']['Row']>
        Relationships: [
          {
            foreignKeyName: "menu_items_cafe_id_fkey",
            columns: ["cafe_id"],
            referencedRelation: "cafes",
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_items_category_id_fkey",
            columns: ["category_id"],
            referencedRelation: "menu_categories",
            referencedColumns: ["id"]
          }
        ]
      }

      orders: {
        Row: {
          id: string
          cafe_id: string
          user_id: string | null
          status: 'draft' | 'pending' | 'paid' | 'preparing' | 'ready' | 'completed' | 'canceled'
          fulfillment: 'dine-in' | 'takeaway' | 'delivery' | null
          subtotal: string
          tax: string
          total: string
          contact_name: string | null
          contact_phone: string | null
          contact_email: string | null
          table_number: string | null
          delivery_address: string | null
          payment_ref: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          cafe_id: string
          user_id?: string | null
          status?: 'draft' | 'pending' | 'paid' | 'preparing' | 'ready' | 'completed' | 'canceled'
          fulfillment?: 'dine-in' | 'takeaway' | 'delivery'
          subtotal?: number | string
          tax?: number | string
          total?: number | string
          contact_name?: string | null
          contact_phone?: string | null
          contact_email?: string | null
          table_number?: string | null
          delivery_address?: string | null
          payment_ref?: string | null
          created_at?: string | null
        }
        Update: Partial<Database['public']['Tables']['orders']['Row']>
        Relationships: [
          {
            foreignKeyName: "orders_cafe_id_fkey",
            columns: ["cafe_id"],
            referencedRelation: "cafes",
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_user_id_fkey",
            columns: ["user_id"],
            referencedRelation: "users",
            referencedColumns: ["id"]
          }
        ]
      }

      order_items: {
        Row: {
          id: string
          order_id: string
          menu_item_id: string
          qty: number
          unit_price: string
          line_total: string | null
        }
        Insert: {
          id?: string
          order_id: string
          menu_item_id: string
          qty: number
          unit_price: number | string
        }
        Update: Partial<Database['public']['Tables']['order_items']['Row']>
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey",
            columns: ["order_id"],
            referencedRelation: "orders",
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_menu_item_id_fkey",
            columns: ["menu_item_id"],
            referencedRelation: "menu_items",
            referencedColumns: ["id"]
          }
        ]
      }

      reservations: {
        Row: {
          id: string
          cafe_id: string
          user_id: string | null
          name: string
          phone: string
          email: string | null
          party_size: number
          reserved_for: string
          status: 'requested' | 'confirmed' | 'seated' | 'completed' | 'canceled' | null
          notes: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          cafe_id: string
          user_id?: string | null
          name: string
          phone: string
          email?: string | null
          party_size: number
          reserved_for: string
          status?: 'requested' | 'confirmed' | 'seated' | 'completed' | 'canceled'
          notes?: string | null
          created_at?: string | null
        }
        Update: Partial<Database['public']['Tables']['reservations']['Row']>
        Relationships: [
          {
            foreignKeyName: "reservations_cafe_id_fkey",
            columns: ["cafe_id"],
            referencedRelation: "cafes",
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservations_user_id_fkey",
            columns: ["user_id"],
            referencedRelation: "users",
            referencedColumns: ["id"]
          }
        ]
      }
    }

    Views: {}

    Functions: {
      is_cafe_admin: { Args: { cid: string }; Returns: boolean }
      is_cafe_staff: { Args: { cid: string }; Returns: boolean }
    }

    Enums: {
      order_status: 'draft' | 'pending' | 'paid' | 'preparing' | 'ready' | 'completed' | 'canceled'
      reservation_status: 'requested' | 'confirmed' | 'seated' | 'completed' | 'canceled'
    }

    CompositeTypes: {}
  }
}

