'use client';
import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface Complaint {
    id: string
    title: string
    category: string
    location: string
    status: 'pending' | 'approved' | 'under_review' | 'resolved' | 'rejected'
    date: string
    evidenceCount: number
}

export default function RecentComplaintsSection() {
    const [isHydrated, setIsHydrated] = useState(false)

    useEffect(() => {
        setIsHydrated(true)
    }, [])

    const complaints: Complaint[] = [
        {
            id: 'complaint_001',
            title: 'স্থানীয় বাজারে চাঁদাবাজি',
            category: 'চাঁদাবাজি',
            location: 'ঢাকা, মিরপুর',
            status: 'approved',
            date: '২০২৬-০২-১০',
            evidenceCount: 3,
        },
        {
            id: 'complaint_002',
            title: 'সরকারি জমি অবৈধ দখল',
            category: 'জমি দখল',
            location: 'চট্টগ্রাম, পাঁচলাইশ',
            status: 'under_review',
            date: '২০২৬-০২-০৯',
            evidenceCount: 5,
        },
        {
            id: 'complaint_003',
            title: 'ঠিকাদারি কাজে দুর্নীতি',
            category: 'দুর্নীতি',
            location: 'রাজশাহী, বোয়ালিয়া',
            status: 'resolved',
            date: '২০২৬-০২-০৮',
            evidenceCount: 7,
        },
        {
            id: 'complaint_004',
            title: 'নারী হয়রানির ঘটনা',
            category: 'হয়রানি',
            location: 'সিলেট, জিন্দাবাজার',
            status: 'approved',
            date: '২০২৬-০২-০৭',
            evidenceCount: 2,
        },
        {
            id: 'complaint_005',
            title: 'রাজনৈতিক চাপে ব্যবসা বন্ধ',
            category: 'রাজনৈতিক চাপ',
            location: 'খুলনা, দৌলতপুর',
            status: 'pending',
            date: '২০২৬-০২-০৬',
            evidenceCount: 4,
        },
    ]

    const getStatusBadge = (status: Complaint['status']) => {
        const statusConfig = {
            pending: { label: 'পেন্ডিং', color: 'bg-muted text-muted-foreground' },
            approved: { label: 'অনুমোদিত', color: 'bg-success/10 text-success' },
            under_review: { label: 'রিভিউতে', color: 'bg-warning/10 text-warning' },
            resolved: { label: 'সমাধান', color: 'bg-primary/10 text-primary' },
            rejected: { label: 'প্রত্যাখ্যাত', color: 'bg-error/10 text-error' },
        }
        return statusConfig[status]
    }

    if (!isHydrated) {
        return null
    }

    return (
        <section className="py-20 md:py-32 px-6 md:px-12 max-w-8xl mx-auto overflow-hidden">
            <div className="flex items-end justify-between mb-12 reveal">
                <div>
                    <span className="inline-block py-1.5 px-4 bg-accent/10 text-accent rounded-full text-xs uppercase tracking-wider mb-4 font-semibold">
                        সাম্প্রতিক অভিযোগ
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
                        সাম্প্রতিক <span className="text-accent italic">রিপোর্ট</span>
                    </h2>
                </div>
                <Link
                    href="/complaint-list"
                    className="hidden md:flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
                >
                    সব দেখুন
                    <Icon name="ArrowRightIcon" size={16} />
                </Link>
            </div>

            <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x">
                {complaints.map((complaint, index) => {
                    const statusBadge = getStatusBadge(complaint.status)
                    return (
                        <div
                            key={complaint.id}
                            className="min-w-[320px] md:min-w-[380px] snap-center reveal"
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            <div className="bg-card border border-border rounded-2xl p-6 hover-lift h-full">
                                {/* Status Badge */}
                                <div className="flex items-center justify-between mb-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge.color}`}>
                                        {statusBadge.label}
                                    </span>
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Icon name="PhotoIcon" size={14} />
                                        {complaint.evidenceCount}
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-2">
                                    {complaint.title}
                                </h3>

                                {/* Category */}
                                <div className="flex items-center gap-2 mb-3">
                                    <Icon name="TagIcon" size={16} className="text-muted-foreground" />
                                    <span className="text-sm text-muted-foreground">
                                        {complaint.category}
                                    </span>
                                </div>

                                {/* Location */}
                                <div className="flex items-center gap-2 mb-4">
                                    <Icon name="MapPinIcon" size={16} className="text-muted-foreground" />
                                    <span className="text-sm text-muted-foreground">
                                        {complaint.location}
                                    </span>
                                </div>

                                {/* Date */}
                                <div className="flex items-center justify-between pt-4 border-t border-border">
                                    <span className="text-xs text-muted-foreground">
                                        {complaint.date}
                                    </span>
                                    <Link
                                        href={`/complaint-list`}
                                        className="text-xs font-medium text-accent hover:text-accent/80 transition-colors flex items-center gap-1"
                                    >
                                        বিস্তারিত
                                        <Icon name="ArrowRightIcon" size={12} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="text-center mt-8 md:hidden reveal">
                <Link
                    href="/complaint-list"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
                >
                    সব দেখুন
                    <Icon name="ArrowRightIcon" size={16} />
                </Link>
            </div>
        </section>
    )
}