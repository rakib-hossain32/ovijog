'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Icon from '@/components/ui/AppIcon';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signIn } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await signIn(email, password);
        } catch (err: any) {
            setError(err.message || 'লগইন ব্যর্থ হয়েছে');
        } finally {
            setLoading(false);
        }
    };

    const fillDemoCredentials = (role: 'admin' | 'reporter') => {
        if (role === 'admin') {
            setEmail('admin@complainthub.com');
            setPassword('admin123');
        } else {
            setEmail('reporter@complainthub.com');
            setPassword('reporter123');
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

                {/* Login Card */}
                <div className="bg-card rounded-2xl shadow-medium p-8">
                    <h1 className="text-2xl font-bold text-foreground mb-2">লগইন করুন</h1>
                    <p className="text-muted-foreground mb-6">আপনার অ্যাকাউন্টে প্রবেश করুন</p>

                    {/* Demo Credentials */}
                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6">
                        <p className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                            <Icon name="InformationCircleIcon" size={18} className="text-accent" />
                            ডেমো অ্যাকাউন্ট
                        </p>
                        <div className="space-y-2">
                            <button
                                type="button"
                                onClick={() => fillDemoCredentials('admin')}
                                className="w-full text-left px-3 py-2 bg-white rounded-lg text-sm hover:bg-accent/5 transition-colors"
                            >
                                <span className="font-medium text-foreground">অ্যাডমিন:</span>
                                <span className="text-muted-foreground ml-2">admin@complainthub.com / admin123</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => fillDemoCredentials('reporter')}
                                className="w-full text-left px-3 py-2 bg-white rounded-lg text-sm hover:bg-accent/5 transition-colors"
                            >
                                <span className="font-medium text-foreground">রিপোর্টার:</span>
                                <span className="text-muted-foreground ml-2">reporter@complainthub.com / reporter123</span>
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="bg-error/10 border border-error/20 rounded-lg p-4 mb-6 flex items-start gap-2">
                            <Icon name="ExclamationCircleIcon" size={20} className="text-error flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-error">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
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
                                placeholder="আপনার পাসওয়ার্ড লিখুন"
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
                                    লগইন হচ্ছে...
                                </>
                            ) : (
                                <>
                                    <Icon name="ArrowRightOnRectangleIcon" size={20} />
                                    লগইন করুন
                                </>
                            )}
                        </button>
                    </form>

                    {/* Signup Link */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            নতুন ব্যবহারকারী?{' '}
                            <Link href="/signup" className="text-primary font-medium hover:underline">
                                রেজিস্ট্রেশন করুন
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