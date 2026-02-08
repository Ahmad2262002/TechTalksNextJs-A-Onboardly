import { auth, signOut } from "@/auth";

export default async function DashboardPage() {
    const session = await auth();

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 font-sans">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                            Dashboard
                        </h1>
                        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                            Welcome back, {session?.user?.name || session?.user?.email}
                        </p>
                    </div>
                    <form
                        action={async () => {
                            "use server";
                            await signOut({ redirectTo: "/" });
                        }}
                    >
                        <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition">
                            Sign Out
                        </button>
                    </form>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                            Your Experiences
                        </h3>
                        <p className="text-3xl font-bold text-blue-600">0</p>
                        <p className="text-sm text-zinc-500 mt-2">Shared so far</p>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                            Joined
                        </h3>
                        <p className="text-zinc-600 dark:text-zinc-400">
                            {new Date().toLocaleDateString()}
                        </p>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                            Profile Status
                        </h3>
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                            Active
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
