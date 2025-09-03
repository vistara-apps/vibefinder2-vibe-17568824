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
      users: {
        Row: {
          userId: string
          preferences: string[] | null
          saved_locations: string[] | null
          onboarding_complete: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          userId: string
          preferences?: string[] | null
          saved_locations?: string[] | null
          onboarding_complete?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          userId?: string
          preferences?: string[] | null
          saved_locations?: string[] | null
          onboarding_complete?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "users_userId_fkey"
            columns: ["userId"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      venues: {
        Row: {
          venueId: string
          name: string
          address: string
          latitude: number
          longitude: number
          categories: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          venueId?: string
          name: string
          address: string
          latitude: number
          longitude: number
          categories?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          venueId?: string
          name?: string
          address?: string
          latitude?: number
          longitude?: number
          categories?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      recommendations: {
        Row: {
          recommendationId: string
          title: string
          description: string
          venue_name: string
          location: string
          social_media_url: string
          trend_score: number
          vibe_tags: string[] | null
          image_url: string
          video_url: string | null
          timestamp: string
          latitude: number
          longitude: number
          created_at: string
          updated_at: string
        }
        Insert: {
          recommendationId?: string
          title: string
          description: string
          venue_name: string
          location: string
          social_media_url: string
          trend_score: number
          vibe_tags?: string[] | null
          image_url: string
          video_url?: string | null
          timestamp: string
          latitude: number
          longitude: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          recommendationId?: string
          title?: string
          description?: string
          venue_name?: string
          location?: string
          social_media_url?: string
          trend_score?: number
          vibe_tags?: string[] | null
          image_url?: string
          video_url?: string | null
          timestamp?: string
          latitude?: number
          longitude?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recommendations_venue_name_fkey"
            columns: ["venue_name"]
            referencedRelation: "venues"
            referencedColumns: ["name"]
          }
        ]
      }
      saved_recommendations: {
        Row: {
          id: string
          userId: string
          recommendationId: string
          created_at: string
        }
        Insert: {
          id?: string
          userId: string
          recommendationId: string
          created_at?: string
        }
        Update: {
          id?: string
          userId?: string
          recommendationId?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_recommendations_recommendationId_fkey"
            columns: ["recommendationId"]
            referencedRelation: "recommendations"
            referencedColumns: ["recommendationId"]
          },
          {
            foreignKeyName: "saved_recommendations_userId_fkey"
            columns: ["userId"]
            referencedRelation: "users"
            referencedColumns: ["userId"]
          }
        ]
      }
      user_interactions: {
        Row: {
          id: string
          userId: string
          recommendationId: string
          interaction_type: string
          created_at: string
        }
        Insert: {
          id?: string
          userId: string
          recommendationId: string
          interaction_type: string
          created_at?: string
        }
        Update: {
          id?: string
          userId?: string
          recommendationId?: string
          interaction_type?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_interactions_recommendationId_fkey"
            columns: ["recommendationId"]
            referencedRelation: "recommendations"
            referencedColumns: ["recommendationId"]
          },
          {
            foreignKeyName: "user_interactions_userId_fkey"
            columns: ["userId"]
            referencedRelation: "users"
            referencedColumns: ["userId"]
          }
        ]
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

