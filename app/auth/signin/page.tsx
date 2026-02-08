'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';

export default function SignInPage() {
    const [email, setEmail] = useState('');
    const [isEmailLoading, setIsEmailLoading] = useState(false);
    const [isGithubLoading, setIsGithubLoading] = useState(false);
    const [emailSent, setEmailSent] = useState(false);

    const handleEmailSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsEmailLoading(true);
        try {
            await signIn('nodemailer', { email, redirect: false });
            setEmailSent(true);
        } catch (error) {
            console.error('Error sending email:', error);
        } finally {
            setIsEmailLoading(false);
        }
    };

    const handleGithubSignIn = async () => {
        setIsGithubLoading(true);
        await signIn('github', { callbackUrl: '/dashboard' });
        setIsGithubLoading(false);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black p-4">
            <div className="w-full max-w-sm space-y-8 bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-extrabold text-zinc-900 dark:text-zinc-50">
                        Welcome back
                    </h2>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                        Sign in to your account
                    </p>
                </div>

                <div className="mt-8 space-y-6">
                    <button
                        onClick={handleGithubSignIn}
                        disabled={isGithubLoading}
                        className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#24292F] px-4 py-3 text-white transition-all hover:bg-[#24292F]/90 focus:ring-2 focus:ring-[#24292F]/50 disabled:opacity-50"
                    >
                        {isGithubLoading ? (
                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        ) : (
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        )}
                        <span className="font-medium">Continue with GitHub</span>
                    </button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-zinc-200 dark:border-zinc-800" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-white dark:bg-zinc-900 px-2 text-zinc-500">
                                Or continue with email
                            </span>
                        </div>
                    </div>

                    <form onSubmit={handleEmailSignIn} className="space-y-4">
                        {emailSent ? (
                            <div className="rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4">
                                <div className="flex items-start">
                                    <svg className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-green-800 dark:text-green-200">
                                            Check your email
                                        </h3>
                                        <p className="mt-1 text-sm text-green-700 dark:text-green-300">
                                            We sent a sign-in link to <strong>{email}</strong>
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setEmailSent(false)}
                                            className="mt-2 text-sm text-green-600 dark:text-green-400 hover:text-green-500 underline"
                                        >
                                            Try a different email
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div>
                                    <label htmlFor="email" className="sr-only">
                                        Email address
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-4 py-3 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="name@company.com"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isEmailLoading}
                                    className="flex w-full items-center justify-center rounded-lg bg-zinc-900 dark:bg-zinc-50 px-4 py-3 text-sm font-semibold text-white dark:text-zinc-900 shadow-sm hover:bg-zinc-700 dark:hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-all"
                                >
                                    {isEmailLoading ? 'Sending link...' : 'Sign in with Email'}
                                </button>
                            </>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
