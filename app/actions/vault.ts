'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function purchaseAlbum(identifier: string) {
    const supabase = await createClient()

    // 1. Check if user is logged in
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'Please sign in to own this artifact.' }
    }

    // 2. Resolve album UUID from ID or Slug
    let albumId = identifier
    if (!identifier.includes('-') || identifier.length < 32) { // Rough check if it's a slug
        const { data: album } = await supabase
            .from('albums')
            .select('id')
            .eq('slug', identifier)
            .single()

        if (!album) return { error: 'Artifact not found in the collective.' }
        albumId = album.id
    }

    // 3. Check if already owns it
    const { data: existing, error: checkError } = await supabase
        .from('owned_artifacts')
        .select('id')
        .eq('user_id', user.id)
        .eq('album_id', albumId)
        .single()

    if (existing) {
        return { error: 'You already own this master artifact in your vault.' }
    }

    // 3. Create a unique serial number
    const serialNumber = `MM-${Math.floor(Math.random() * 900 + 100)}-${Math.random().toString(36).substring(2, 4).toUpperCase()}`

    // 4. Insert into owned_artifacts
    const { error: insertError } = await supabase
        .from('owned_artifacts')
        .insert({
            user_id: user.id,
            album_id: albumId,
            serial_number: serialNumber
        })

    if (insertError) {
        console.error('Purchase error:', insertError)
        return { error: 'Failed to bind artifact to identity. Try again.' }
    }

    revalidatePath('/vault')
    return { success: true, serialNumber }
}

export async function getOwnedArtifacts() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return []

    const { data, error } = await supabase
        .from('owned_artifacts')
        .select(`
            id,
            serial_number,
            collected_at,
            album:albums (
                id,
                slug,
                title,
                cover_url,
                rarity_level,
                price,
                artist:artists (
                    name
                )
            )
        `)
        .eq('user_id', user.id)

    if (error) {
        console.error('Error fetching vault:', error)
        return []
    }

    return data
}
