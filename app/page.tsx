import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white font-sans">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center">
                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">
                        Welcome to <span className="text-blue-600">Onboardly</span>
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
                        A community to share knowledge, connect with peers, and grow your careers skills.
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        <Link
                            href="/auth/signin"
                            className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>

                {/* Feature section placeholder */}
                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Share Knowledge",
                            description: "Post your tech talks and share your expertise with the community.",
                        },
                        {
                            title: "Connect",
                            description: "Network with other developers and tech enthusiasts.",
                        },
                        {
                            title: "Grow",
                            description: "Learn from others and advance your career.",
                        },
                    ].map((feature, i) => (
                        <div
                            key={i}
                            className="p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-gray-100 dark:border-zinc-800"
                        >
                            <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
