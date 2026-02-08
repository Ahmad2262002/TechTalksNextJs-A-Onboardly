import Link from "next/link";
import { auth, signOut } from "@/auth";

export default async function Navbar() {
    const session = await auth();

    return (
        <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black p-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold dark:text-white">
                    TechTalks
                </Link>
                <div className="flex gap-4 items-center">
                    {session ? (
                        <>
                            <Link
                                href="/dashboard"
                                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Dashboard
                            </Link>
                            <form
                                action={async () => {
                                    "use server";
                                    await signOut({ redirectTo: "/" });
                                }}
                            >
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 dark:bg-black dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-900"
                                >
                                    Sign Out
                                </button>
                            </form>
                        </>
                    ) : (
                        <Link
                            href="/auth/signin"
                            className="px-4 py-2 text-sm font-medium text-white bg-black rounded-md hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
                        >
                            Sign In
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
