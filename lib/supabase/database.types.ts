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
          email: string
          full_name: string | null
          role: 'founder' | 'investor'
          avatar_url: string | null
          company: string | null
          location: string | null
          bio: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          role: 'founder' | 'investor'
          avatar_url?: string | null
          company?: string | null
          location?: string | null
          bio?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          role?: 'founder' | 'investor'
          avatar_url?: string | null
          company?: string | null
          location?: string | null
          bio?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      pitches: {
        Row: {
          id: string
          founder_id: string
          company_name: string
          tagline: string | null
          description: string
          industry: string | null
          stage: string | null
          funding_goal: number | null
          location: string | null
          website: string | null
          logo_url: string | null
          status: 'draft' | 'published' | 'closed'
          // Additional fields from the image
          video_url: string | null
          pitch_deck_url: string | null
          one_pager_url: string | null
          business_plan_url: string | null
          team_size: number | null
          founded_year: number | null
          revenue: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          founder_id: string
          company_name: string
          tagline?: string | null
          description: string
          industry?: string | null
          stage?: string | null
          funding_goal?: number | null
          location?: string | null
          website?: string | null
          logo_url?: string | null
          status?: 'draft' | 'published' | 'closed'
          video_url?: string | null
          pitch_deck_url?: string | null
          one_pager_url?: string | null
          business_plan_url?: string | null
          team_size?: number | null
          founded_year?: number | null
          revenue?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          founder_id?: string
          company_name?: string
          tagline?: string | null
          description?: string
          industry?: string | null
          stage?: string | null
          funding_goal?: number | null
          location?: string | null
          website?: string | null
          logo_url?: string | null
          status?: 'draft' | 'published' | 'closed'
          video_url?: string | null
          pitch_deck_url?: string | null
          one_pager_url?: string | null
          business_plan_url?: string | null
          team_size?: number | null
          founded_year?: number | null
          revenue?: number | null
          created_at?: string
          updated_at?: string
        }
      }
      interests: {
        Row: {
          id: string
          pitch_id: string
          investor_id: string
          message: string | null
          status: 'pending' | 'accepted' | 'declined'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          pitch_id: string
          investor_id: string
          message?: string | null
          status?: 'pending' | 'accepted' | 'declined'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          pitch_id?: string
          investor_id?: string
          message?: string | null
          status?: 'pending' | 'accepted' | 'declined'
          created_at?: string
          updated_at?: string
        }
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
  }
}
