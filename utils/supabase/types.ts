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
            artists: {
                Row: {
                    id: string
                    name: string
                    slug: string
                    bio: string | null
                    genre: string | null
                    followers_count: number
                    hero_image_url: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    slug: string
                    bio?: string | null
                    genre?: string | null
                    followers_count?: number
                    hero_image_url?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    name?: string
                    slug?: string
                    bio?: string | null
                    genre?: string | null
                    followers_count?: number
                    hero_image_url?: string | null
                    created_at?: string
                }
            }
            albums: {
                Row: {
                    id: string
                    artist_id: string
                    slug: string
                    title: string
                    release_year: number | null
                    cover_url: string | null
                    price: number | null
                    rarity_level: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    artist_id: string
                    slug: string
                    title: string
                    release_year?: number | null
                    cover_url?: string | null
                    price?: number | null
                    rarity_level?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    artist_id?: string
                    slug?: string
                    title?: string
                    release_year?: number | null
                    cover_url?: string | null
                    price?: number | null
                    rarity_level?: string
                    created_at?: string
                }
            }
            tracks: {
                Row: {
                    id: string
                    album_id: string
                    track_number: number
                    title: string
                    duration: string | null
                    lyrics: string | null
                    commentary: string | null
                    audio_url: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    album_id: string
                    track_number: number
                    title: string
                    duration?: string | null
                    lyrics?: string | null
                    commentary?: string | null
                    audio_url?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    album_id?: string
                    track_number?: number
                    title?: string
                    duration?: string | null
                    lyrics?: string | null
                    commentary?: string | null
                    audio_url?: string | null
                    created_at?: string
                }
            }
            chapters: {
                Row: {
                    id: string
                    artist_id: string
                    chapter_number: number
                    title: string
                    excerpt: string | null
                    content: string | null
                    image_url: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    artist_id: string
                    chapter_number: number
                    title: string
                    excerpt?: string | null
                    content?: string | null
                    image_url?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    artist_id?: string
                    chapter_number?: number
                    title?: string
                    excerpt?: string | null
                    content?: string | null
                    image_url?: string | null
                    created_at?: string
                }
            }
        }
    }
}
