'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import { useAuth } from '@/contexts/AuthContext';
import Logo from '@/components/common/Logo';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const pathname = usePathname()
    const { user, profile, signOut } = useAuth()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { id: 'nav_home', label: 'হোম', href: '/homepage' },
        { id: 'nav_complaints', label: 'অভিযোগ তালিকা', href: '/complaint-list' },
        { id: 'nav_submit', label: 'অভিযোগ দাখিল', href: '/submit-complaint' },
    ]

    const isActive = (href: string) => pathname === href

    const handleSignOut = async () => {
        try {
            await signOut()
        } catch (error) {
            console.error('Sign out error:', error)
        }
    }

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/95 backdrop-blur-md shadow-soft'
                : 'bg-white/80 backdrop-blur-sm'
                }`}
        >
            <nav className="max-w-8xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/homepage"
                    className="flex items-center gap-2 group"
                >
                    <Logo />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.id}
                            href={link.href}
                            className={`text-sm font-medium transition-colors relative ${isActive(link.href)
                                ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            {link.label}
                            {isActive(link.href) && (
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
                            )}
                        </Link>
                    ))}
                </div>

                {/* Auth Buttons (Desktop) */}
                <div className="hidden md:flex items-center gap-3">
                    {user ? (
                        <>
                            <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg">
                                <Icon name="UserCircleIcon" size={20} className="text-primary" />
                                <span className="text-sm font-medium text-foreground">
                                    {profile?.full_name || 'User'}
                                </span>
                                {profile?.role === 'admin' && (
                                    <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded">
                                        Admin
                                    </span>
                                )}
                            </div>
                            <button
                                onClick={handleSignOut}
                                className="flex items-center gap-2 bg-error text-error-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-error/90 transition-colors"
                            >
                                <Icon name="ArrowRightOnRectangleIcon" size={18} />
                                লগআউট
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="flex items-center gap-2 text-primary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/10 transition-colors"
                            >
                                <Icon name="ArrowRightOnRectangleIcon" size={18} />
                                লগইন
                            </Link>
                            <Link
                                href="/signup"
                                className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors shadow-soft"
                            >
                                <Icon name="UserPlusIcon" size={18} />
                                রেজিস্ট্রেশন
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden flex flex-col gap-1.5 w-8 h-8 items-center justify-center"
                    aria-label="Toggle menu"
                >
                    <span
                        className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''
                            }`}
                    />
                    <span
                        className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''
                            }`}
                    />
                    <span
                        className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                            }`}
                    />
                </button>
            </nav>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-border shadow-lg">
                    <div className="px-6 py-4 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.id}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className={`block py-2 text-base font-medium transition-colors ${isActive(link.href)
                                    ? 'text-primary' : 'text-muted-foreground'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Mobile Auth Buttons */}
                        <div className="pt-4 border-t border-border space-y-3">
                            {user ? (
                                <>
                                    <div className="flex items-center gap-2 px-4 py-3 bg-primary/10 rounded-lg">
                                        <Icon name="UserCircleIcon" size={20} className="text-primary" />
                                        <span className="text-sm font-medium text-foreground">
                                            {profile?.full_name || 'User'}
                                        </span>
                                        {profile?.role === 'admin' && (
                                            <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded">
                                                Admin
                                            </span>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => {
                                            handleSignOut()
                                            setIsMenuOpen(false)
                                        }}
                                        className="w-full flex items-center justify-center gap-2 bg-error text-error-foreground px-6 py-3 rounded-lg text-sm font-semibold hover:bg-error/90 transition-colors"
                                    >
                                        <Icon name="ArrowRightOnRectangleIcon" size={18} />
                                        লগআউট
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full flex items-center justify-center gap-2 text-primary px-6 py-3 rounded-lg text-sm font-semibold hover:bg-primary/10 transition-colors border border-primary"
                                    >
                                        <Icon name="ArrowRightOnRectangleIcon" size={18} />
                                        লগইন
                                    </Link>
                                    <Link
                                        href="/signup"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
                                    >
                                        <Icon name="UserPlusIcon" size={18} />
                                        রেজিস্ট্রেশন
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}