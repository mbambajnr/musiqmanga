'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, Chrome, ArrowRight, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { login, signup, signInWithGoogle, signOut } from './actions'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

type AuthStep = 'email' | 'password-login' | 'password-signup' | 'success'

export default function AuthPage() {
    const [step, setStep] = useState<AuthStep>('email')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [message, setMessage] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (user) router.push('/')
        }
        checkUser()
    }, [supabase, router])

    const handleEmailSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!email) return

        // In a real unified flow, we might check if user exists here.
        // For now, let's provide a choice or assume signup if they don't have an account.
        // The flowchart says "Is email already registered?". 
        // Since we can't easily check without security risks, let's offer buttons or a toggle.
        // Or just try login, if fails, ask to sign up.

        // For the "Premium" experience, let's assume we go to a login view by default, 
        // but have a "Don't have an account?" toggle.
        setStep('password-login')
    }

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const formData = new FormData()
        formData.append('email', email)
        formData.append('password', password)

        const result = await login(formData)
        if (result?.error) {
            setError(result.error)
            setLoading(false)
        }
    }

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const formData = new FormData()
        formData.append('email', email)
        formData.append('password', password)

        const result = await signup(formData)
        if (result?.error) {
            setError(result.error)
            setLoading(false)
        } else {
            setMessage(result.success || 'Verification email sent!')
            setStep('success')
            setLoading(false)
        }
    }

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white p-4 font-sans">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px]" />
            </div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl relative z-10"
            >
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold tracking-tight mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        {step === 'success' ? 'Verification Sent' : 'Welcome Back'}
                    </h1>
                    <p className="text-gray-400">
                        {step === 'email' && 'Sign in or create an account to continue'}
                        {step === 'password-login' && 'Enter your password to sign in'}
                        {step === 'password-signup' && 'Create a password for your new account'}
                        {step === 'success' && 'We\'ve sent a link to your email'}
                    </p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 text-red-400 text-sm"
                    >
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <p>{error}</p>
                    </motion.div>
                )}

                <AnimatePresence mode="wait">
                    {step === 'email' && (
                        <motion.div
                            key="email-step"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="space-y-6"
                        >
                            <button
                                onClick={() => signInWithGoogle()}
                                className="w-full flex items-center justify-center gap-3 bg-white text-black font-semibold py-3.5 px-4 rounded-xl hover:bg-gray-200 transition-all active:scale-[0.98]"
                            >
                                <Chrome className="w-5 h-5" />
                                Continue with Google
                            </button>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-white/10"></div>
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-[#0c0c0c] px-2 text-gray-500">Or email</span>
                                </div>
                            </div>

                            <form onSubmit={handleEmailSubmit} className="space-y-4">
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="email"
                                        required
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white font-semibold py-3.5 px-4 rounded-xl hover:bg-purple-500 transition-all active:scale-[0.98]"
                                >
                                    Continue
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </form>
                        </motion.div>
                    )}

                    {(step === 'password-login' || step === 'password-signup') && (
                        <motion.div
                            key="password-step"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="space-y-6"
                        >
                            <button
                                onClick={() => setStep('email')}
                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-4"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                {email}
                            </button>

                            <form onSubmit={step === 'password-login' ? handleLogin : handleSignup} className="space-y-4">
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="password"
                                        required
                                        placeholder="Enter password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                                    />
                                </div>

                                <button
                                    disabled={loading}
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white font-semibold py-3.5 px-4 rounded-xl hover:bg-purple-500 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        step === 'password-login' ? 'Sign In' : 'Create Account'
                                    )}
                                </button>
                            </form>

                            <div className="text-center">
                                <button
                                    onClick={() => setStep(step === 'password-login' ? 'password-signup' : 'password-login')}
                                    className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                                >
                                    {step === 'password-login' ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 'success' && (
                        <motion.div
                            key="success-step"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="text-center py-8"
                        >
                            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 className="w-10 h-10 text-green-500" />
                            </div>
                            <p className="text-gray-300 mb-8">{message}</p>
                            <button
                                onClick={() => setStep('email')}
                                className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                            >
                                Back to sign in
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {step === 'password-login' && (
                    <div className="mt-6 text-center">
                        <button
                            onClick={() => {/* Implement forgot password logic */ }}
                            className="text-xs text-gray-500 hover:text-white transition-colors"
                        >
                            Forgot your password?
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
    )
}

