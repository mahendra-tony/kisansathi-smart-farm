export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      chat_history: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      disease_results: {
        Row: {
          cause: string | null
          created_at: string
          disease_name: string | null
          id: string
          image_url: string | null
          medicines: Json | null
          organic_alternatives: Json | null
          precautions: Json | null
          raw_response: string | null
          severity: string | null
          symptoms: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cause?: string | null
          created_at?: string
          disease_name?: string | null
          id?: string
          image_url?: string | null
          medicines?: Json | null
          organic_alternatives?: Json | null
          precautions?: Json | null
          raw_response?: string | null
          severity?: string | null
          symptoms?: Json | null
          user_id: string
        }
        Update: {
          cause?: string | null
          created_at?: string
          disease_name?: string | null
          id?: string
          image_url?: string | null
          medicines?: Json | null
          organic_alternatives?: Json | null
          precautions?: Json | null
          raw_response?: string | null
          severity?: string | null
          symptoms?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      farm_jobs: {
        Row: {
          created_at: string
          id: string
          location: string
          user_id: string
          wage_per_day: number
          work_date: string
          work_type: string
          workers_needed: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          location: string
          user_id: string
          wage_per_day: number
          work_date: string
          work_type: string
          workers_needed: number
        }
        Update: {
          created_at?: string
          id?: string
          location?: string
          user_id?: string
          wage_per_day?: number
          work_date?: string
          work_type?: string
          workers_needed?: number
        }
        Relationships: []
      }
      land_listings: {
        Row: {
          acres: number
          contact: string
          created_at: string
          crop_type: string
          id: string
          location: string
          rent_amount: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acres: number
          contact: string
          created_at?: string
          crop_type: string
          id?: string
          location: string
          rent_amount: number
          user_id: string
        }
        Update: {
          acres?: number
          contact?: string
          created_at?: string
          crop_type?: string
          id?: string
          location?: string
          rent_amount?: number
          user_id?: string
        }
        Relationships: []
      }
      machine_listings: {
        Row: {
          available_dates: string
          contact: string
          created_at: string
          id: string
          location: string
          machine_type: string
          price_per_day: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          available_dates: string
          contact: string
          created_at?: string
          id?: string
          location: string
          machine_type: string
          price_per_day: number
          user_id: string
        }
        Update: {
          available_dates?: string
          contact?: string
          created_at?: string
          id?: string
          location?: string
          machine_type?: string
          price_per_day?: number
          user_id?: string
        }
        Relationships: []
      }
      organic_listings: {
        Row: {
          contact: string
          created_at: string
          id: string
          image_url: string | null
          location: string
          price: number
          product_name: string
          quantity: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact: string
          created_at?: string
          id?: string
          image_url?: string | null
          location: string
          price: number
          product_name: string
          quantity: string
          user_id: string
        }
        Update: {
          contact?: string
          created_at?: string
          id?: string
          image_url?: string | null
          location?: string
          price?: number
          product_name?: string
          quantity?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          farm_size: string | null
          full_name: string | null
          id: string
          location: string | null
          main_crops: string | null
          phone: string | null
          village: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          farm_size?: string | null
          full_name?: string | null
          id: string
          location?: string | null
          main_crops?: string | null
          phone?: string | null
          village?: string | null
        }
        Update: {
          created_at?: string
          farm_size?: string | null
          full_name?: string | null
          id?: string
          location?: string | null
          main_crops?: string | null
          phone?: string | null
          village?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
