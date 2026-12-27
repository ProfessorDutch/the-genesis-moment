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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      content_redirects: {
        Row: {
          created_at: string
          from_slug: string
          id: string
          to_slug: string
          type: Database["public"]["Enums"]["content_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_slug: string
          id?: string
          to_slug: string
          type: Database["public"]["Enums"]["content_type"]
        }
        Update: {
          created_at?: string
          from_slug?: string
          id?: string
          to_slug?: string
          type?: Database["public"]["Enums"]["content_type"]
        }
        Relationships: []
      }
      episodes: {
        Row: {
          audio_duration: string | null
          audio_url: string | null
          author_id: string | null
          author_name: string | null
          body: string | null
          created_at: string
          description: string | null
          duration: string | null
          episode_number: number | null
          excerpt: string | null
          featured: boolean
          guest_description: string | null
          guest_id: string | null
          guest_name_override: string | null
          id: string
          image_url: string | null
          instagram_url: string | null
          preview_token: string
          published_at: string | null
          role_override: string | null
          scheduled_at: string | null
          short_description: string | null
          slug: string
          social_image: string | null
          status: Database["public"]["Enums"]["content_status"]
          tags: string[]
          title: string
          transcript: string | null
          type: Database["public"]["Enums"]["content_type"]
          updated_at: string
          youtube_id: string | null
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          audio_duration?: string | null
          audio_url?: string | null
          author_id?: string | null
          author_name?: string | null
          body?: string | null
          created_at?: string
          description?: string | null
          duration?: string | null
          episode_number?: number | null
          excerpt?: string | null
          featured?: boolean
          guest_description?: string | null
          guest_id?: string | null
          guest_name_override?: string | null
          id?: string
          image_url?: string | null
          instagram_url?: string | null
          preview_token?: string
          published_at?: string | null
          role_override?: string | null
          scheduled_at?: string | null
          short_description?: string | null
          slug: string
          social_image?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          tags?: string[]
          title: string
          transcript?: string | null
          type: Database["public"]["Enums"]["content_type"]
          updated_at?: string
          youtube_id?: string | null
          youtube_url?: string | null
        }
        Update: {
          audio_duration?: string | null
          audio_url?: string | null
          author_id?: string | null
          author_name?: string | null
          body?: string | null
          created_at?: string
          description?: string | null
          duration?: string | null
          episode_number?: number | null
          excerpt?: string | null
          featured?: boolean
          guest_description?: string | null
          guest_id?: string | null
          guest_name_override?: string | null
          id?: string
          image_url?: string | null
          instagram_url?: string | null
          preview_token?: string
          published_at?: string | null
          role_override?: string | null
          scheduled_at?: string | null
          short_description?: string | null
          slug?: string
          social_image?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          tags?: string[]
          title?: string
          transcript?: string | null
          type?: Database["public"]["Enums"]["content_type"]
          updated_at?: string
          youtube_id?: string | null
          youtube_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "episodes_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
        ]
      }
      guests: {
        Row: {
          bio: string | null
          business: string | null
          city: string | null
          created_at: string
          facebook: string | null
          headshot_url: string | null
          id: string
          instagram: string | null
          linkedin: string | null
          name: string
          role: string | null
          updated_at: string
          website: string | null
          x_handle: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          business?: string | null
          city?: string | null
          created_at?: string
          facebook?: string | null
          headshot_url?: string | null
          id?: string
          instagram?: string | null
          linkedin?: string | null
          name: string
          role?: string | null
          updated_at?: string
          website?: string | null
          x_handle?: string | null
        }
        Update: {
          bio?: string | null
          business?: string | null
          city?: string | null
          created_at?: string
          facebook?: string | null
          headshot_url?: string | null
          id?: string
          instagram?: string | null
          linkedin?: string | null
          name?: string
          role?: string | null
          updated_at?: string
          website?: string | null
          x_handle?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_preview_entry: {
        Args: { _token: string }
        Returns: {
          audio_duration: string | null
          audio_url: string | null
          author_id: string | null
          author_name: string | null
          body: string | null
          created_at: string
          description: string | null
          duration: string | null
          episode_number: number | null
          excerpt: string | null
          featured: boolean
          guest_description: string | null
          guest_id: string | null
          guest_name_override: string | null
          id: string
          image_url: string | null
          instagram_url: string | null
          preview_token: string
          published_at: string | null
          role_override: string | null
          scheduled_at: string | null
          short_description: string | null
          slug: string
          social_image: string | null
          status: Database["public"]["Enums"]["content_status"]
          tags: string[]
          title: string
          transcript: string | null
          type: Database["public"]["Enums"]["content_type"]
          updated_at: string
          youtube_id: string | null
          youtube_url: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "episodes"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin"
      content_status:
        | "draft"
        | "published"
        | "preview"
        | "scheduled"
        | "archived"
      content_type: "podcast" | "thoughtcast"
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
    Enums: {
      app_role: ["admin"],
      content_status: [
        "draft",
        "published",
        "preview",
        "scheduled",
        "archived",
      ],
      content_type: ["podcast", "thoughtcast"],
    },
  },
} as const
