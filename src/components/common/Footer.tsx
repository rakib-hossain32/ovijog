import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
    const platformLinks = [
        { id: 'footer_submit', label: 'অভিযোগ দাখিল', href: '/submit-complaint' },
        { id: 'footer_browse', label: 'অভিযোগ ব্রাউজ', href: '/complaint-list' },
        { id: 'footer_categories', label: 'ক্যাটাগরি', href: '/complaint-list' },
    ]

    const legalLinks = [
        { id: 'footer_privacy', label: 'গোপনীয়তা নীতি', href: '#' },
        { id: 'footer_terms', label: 'শর্তাবলী', href: '#' },
        { id: 'footer_status', label: 'স্ট্যাটাস', href: '#' },
    ]

    const connectLinks = [
        { id: 'footer_help', label: 'সাহায্য', href: '#' },
        { id: 'footer_faq', label: 'FAQ', href: '#' },
        { id: 'footer_contact', label: 'যোগাযোগ', href: '#' },
    ]

    const socialLinks = [
        { id: 'social_facebook', name: 'Facebook', icon: 'ShareIcon', href: '#' },
        { id: 'social_twitter', name: 'Twitter', icon: 'ChatBubbleLeftIcon', href: '#' },
        { id: 'social_email', name: 'Email', icon: 'EnvelopeIcon', href: '#' },
    ]

    return (
        <footer className="bg-secondary text-secondary-foreground border-t border-border">
            <div className="max-w-8xl mx-auto px-6 md:px-12 py-12 md:py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Platform Links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white">
                            প্ল্যাটফর্ম
                        </h3>
                        <ul className="space-y-3">
                            {platformLinks.map((link) => (
                                <li key={link.id}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-secondary-foreground/80 hover:text-white transition-colors inline-block"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white">
                            আইনি
                        </h3>
                        <ul className="space-y-3">
                            {legalLinks.map((link) => (
                                <li key={link.id}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-secondary-foreground/80 hover:text-white transition-colors inline-block"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect Links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white">
                            সংযোগ
                        </h3>
                        <ul className="space-y-3">
                            {connectLinks.map((link) => (
                                <li key={link.id}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-secondary-foreground/80 hover:text-white transition-colors inline-block"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    {/* Copyright */}
                    <p className="text-sm text-secondary-foreground/70">
                        © 2026 অভিযোগ। সর্বস্বত্ব সংরক্ষিত।
                    </p>

                    {/* Social Icons */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => (
                            <a
                                key={social.id}
                                href={social.href}
                                aria-label={social.name}
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                            >
                                <Icon name={social.icon as any} size={18} className="text-white" />
                            </a>
                        ))}
                    </div>

                    {/* Legal Links */}
                    <div className="flex items-center gap-4 text-sm text-secondary-foreground/70">
                        <Link href="#" className="hover:text-white transition-colors">
                            গোপনীয়তা
                        </Link>
                        <span>·</span>
                        <Link href="#" className="hover:text-white transition-colors">
                            শর্তাবলী
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}