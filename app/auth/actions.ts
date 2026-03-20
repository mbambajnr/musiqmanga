'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
    const supabase = await createClient()

    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    }

    const { error } = await supabase.auth.signInWithPassword(data)

    if (error) {
        return { error: error.message }
    }

    redirect('/')
}

export async function signup(formData: FormData) {
    const supabase = await createClient()

    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    }

    const { error } = await supabase.auth.signUp(data)

    if (error) {
        return { error: error.message }
    }

    return { success: 'Check your email for a verification link.' }
}

export async function signInWithGoogle() {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
        },
    })

    if (error) {
        return { error: error.message }
    }

    if (data.url) {
        redirect(data.url)
    }
}

export async function signOut() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/auth')
}

export async function checkEmail(email: string) {
    const supabase = await createClient()

    // Supabase doesn't have a direct "email exists" public check for security (enumeration prevention)
    // But we can attempt a password reset or just follow the flow of "try sign in, if fails, sign up"
    // For this specific flowchart demand, we might have to use a workaround or just combine the views.

    // However, for the sake of the flowchart's specific logic "Is e-mail already registered?":
    // We can try to fetch the user's identities if we had a service role, but we don't.
    // Best practice: just ask for password if user thinks they have an account, or show both.

    // I'll implement a simple mock check or just proceed to a unified password screen.
    // Actually, I'll use a trick: attempt sign up with a dummy password. If it says "user already registered", then they exist.
    // BUT Supabase obfuscates this now to prevent enumeration.

    // So I'll just build the UI to be state-driven.
    return { registered: null }
}
