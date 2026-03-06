import Navbar from "@/components/Navbar";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, TrendingUp } from "lucide-react";

export default function Home() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50 font-sans selection:bg-blue-500/30">
            <Navbar />

            {/* Background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 dark:bg-purple-600/10 blur-[100px]" />
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
                <div className="text-center max-w-4xl mx-auto mb-24">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 dark:bg-blue-400/10 text-blue-600 dark:text-blue-400 text-sm font-medium mb-8 border border-blue-500/20 dark:border-blue-400/20">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Join the fastest growing dev community
                    </div>

                    <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
                        Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">Onboardly</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        A modern platform to share real-world engineering experiences, connect with peers, and accelerate your career growth.
                    </p>

                    <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            href="/auth/signin"
                            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-zinc-900 dark:bg-white dark:text-zinc-900 rounded-2xl hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                        <Link
                            href="/feed"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-zinc-900 dark:text-white bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-sm"
                        >
                            Explore Feed
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Share Knowledge",
                            description: "Post your tech talks and share your expertise with the community. Your experiences help others grow.",
                            icon: <BookOpen className="w-6 h-6 text-blue-500" />
                        },
                        {
                            title: "Connect",
                            description: "Network with other developers, discover shared struggles, and learn how others overcame engineering hurdles.",
                            icon: <Users className="w-6 h-6 text-purple-500" />
                        },
                        {
                            title: "Grow",
                            description: "Track your impact over time and uncover organization-wide insights into development culture.",
                            icon: <TrendingUp className="w-6 h-6 text-emerald-500" />
                        },
                    ].map((feature, i) => (
                        <div
                            key={i}
                            className="group p-8 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl rounded-3xl border border-zinc-200 dark:border-zinc-800/80 hover:border-blue-500/30 dark:hover:border-blue-400/30 transition-all hover:shadow-xl hover:-translate-y-1"
                        >
                            <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-zinc-900 dark:text-zinc-50">{feature.title}</h3>
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
