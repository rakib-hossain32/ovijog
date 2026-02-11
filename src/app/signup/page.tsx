'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Icon from '@/components/ui/AppIcon';

export default function SignupPage() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signUp } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validation
        if (password !== confirmPassword) {
            setError('পাসওয়ার্ড মিলছে না');
            return;
        }

        if (password.length < 6) {
            setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে');
            return;
        }

        setLoading(true);

        try {
            await signUp(email, password, fullName);
        } catch (err: any) {
            setError(err.message || 'রেজিস্ট্রেশন ব্যর্থ হয়েছে');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link href="/homepage" className="inline-flex items-center gap-2 group">
                        <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                            <Icon name="ShieldCheckIcon" size={28} className="text-white" />
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-2xl font-bold text-foreground">ComplaintHub</span>
                            <span className="text-xs text-muted-foreground">জনগণের কণ্ঠস্বর</span>
                        </div>
                    </Link>
                </div>

                {/* Signup Card */}
                <div className="bg-card rounded-2xl shadow-medium p-8">
                    <h1 className="text-2xl font-bold text-foreground mb-2">রেজিস্ট্রেশন করুন</h1>
                    <p className="text-muted-foreground mb-6">নতুন অ্যাকাউন্ট তৈরি করুন</p>

                    {error && (
                        <div className="bg-error/10 border border-error/20 rounded-lg p-4 mb-6 flex items-start gap-2">
                            <Icon name="ExclamationCircleIcon" size={20} className="text-error flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-error">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Full Name */}
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                পূর্ণ নাম <span className="text-error">*</span>
                            </label>
                            <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="আপনার পূর্ণ নাম লিখুন"
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                ইমেইল <span className="text-error">*</span>
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="আপনার ইমেইল লিখুন"
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                পাসওয়ার্ড <span className="text-error">*</span>
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="কমপক্ষে ৬ অক্ষর"
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                পাসওয়ার্ড নিশ্চিত করুন <span className="text-error">*</span>
                            </label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="পাসওয়ার্ড পুনরায় লিখুন"
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-soft disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
                                    রেজিস্ট্রেশন হচ্ছে...
                                </>
                            ) : (
                                <>
                                    <Icon name="UserPlusIcon" size={20} />
                                    রেজিস্ট্রেশন করুন
                                </>
                            )}
                        </button>
                    </form>

                    {/* Login Link */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            ইতিমধ্যে অ্যাকাউন্ট আছে?{' '}
                            <Link href="/login" className="text-primary font-medium hover:underline">
                                লগইন করুন
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Back to Home */}
                <div className="mt-6 text-center">
                    <Link
                        href="/homepage"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <Icon name="ArrowLeftIcon" size={16} />
                        হোমপেজে ফিরে যান
                    </Link>
                </div>
            </div>
        </div>
    );
}