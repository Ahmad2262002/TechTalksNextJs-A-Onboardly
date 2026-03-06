'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Company {
    _id: string;
    name: string;
    logoUrl?: string;
}

const EXPERIENCE_TYPES = ['Struggle', 'Warning', 'Tip', 'Expectation vs Reality'];
const TIME_PERIODS = ['Week 1', 'Month 1', 'Month 3'];

export default function ShareExperience() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loadingCompanies, setLoadingCompanies] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        type: 'Tip',
        content: '',
        tags: '',
        timePeriod: 'Week 1',
        companyId: '',
    });

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const res = await fetch('/api/companies');
                if (res.ok) {
                    const data = await res.json();
                    setCompanies(data);
                    if (data.length > 0) {
                        setFormData(prev => ({ ...prev, companyId: data[0]._id }));
                    }
                }
            } catch (error) {
                console.error('Failed to fetch companies:', error);
            } finally {
                setLoadingCompanies(false);
            }
        };

        fetchCompanies();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/experience', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
                }),
            });

            if (response.ok) {
                alert('Experience shared successfully!');
                router.push('/');
            } else {
                const error = await response.json();
                alert(`Error: ${error.error}`);
            }
        } catch (err) {
            alert('Failed to submit experience');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-2xl mx-auto">
                <button
                    onClick={() => router.back()}
                    className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors mb-6"
                >
                    &larr; Go Back
                </button>
                <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                    <div className="px-8 py-10">
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                                Share Your Experience
                            </h1>
                            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                                Help the next person joining your team by sharing what you&apos;ve learned.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                                    Company
                                </label>
                                <select
                                    value={formData.companyId}
                                    disabled={loadingCompanies}
                                    onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
                                    className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-zinc-100 outline-none transition-all disabled:opacity-50"
                                    required
                                >
                                    {loadingCompanies ? (
                                        <option value="">Loading companies...</option>
                                    ) : (
                                        <>
                                            <option value="" disabled>Select a company</option>
                                            {companies.map(company => (
                                                <option key={company._id} value={company._id}>{company.name}</option>
                                            ))}
                                        </>
                                    )}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                                        What kind of insight is this?
                                    </label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-zinc-100 outline-none transition-all"
                                    >
                                        {EXPERIENCE_TYPES.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                                        When did this happen?
                                    </label>
                                    <select
                                        value={formData.timePeriod}
                                        onChange={(e) => setFormData({ ...formData, timePeriod: e.target.value })}
                                        className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-zinc-100 outline-none transition-all"
                                    >
                                        {TIME_PERIODS.map(period => (
                                            <option key={period} value={period}>{period}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    minLength={5}
                                    maxLength={120}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="A brief title for your experience"
                                    className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-zinc-100 outline-none transition-all mb-6"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                                    Your Experience
                                </label>
                                <textarea
                                    required
                                    rows={5}
                                    value={formData.content}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    placeholder="Share the details, tips, or warnings..."
                                    className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-zinc-100 outline-none transition-all resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                                    Keywords (comma separated)
                                </label>
                                <input
                                    type="text"
                                    value={formData.tags}
                                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                    placeholder="e.g. documentation, tools, meetings"
                                    className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-zinc-100 outline-none transition-all"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all ${loading
                                    ? 'bg-zinc-400 cursor-not-allowed'
                                    : 'bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 shadow-md'
                                    }`}
                            >
                                {loading ? 'Submitting...' : 'Share Experience'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
