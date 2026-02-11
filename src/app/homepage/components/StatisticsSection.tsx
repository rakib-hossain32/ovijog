'use client';
import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Stat {
    id: string
    icon: string
    value: number
    label: string
    color: string
    suffix?: string
}

export default function StatisticsSection() {
    const [isHydrated, setIsHydrated] = useState(false)
    const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({})

    const stats: Stat[] = [
        {
            id: 'stat_total',
            icon: 'DocumentTextIcon',
            value: 867,
            label: 'মোট অভিযোগ',
            color: 'text-primary',
        },
        {
            id: 'stat_approved',
            icon: 'CheckCircleIcon',
            value: 623,
            label: 'অনুমোদিত',
            color: 'text-success',
        },
        {
            id: 'stat_resolved',
            icon: 'ShieldCheckIcon',
            value: 412,
            label: 'সমাধান',
            color: 'text-accent',
        },
        {
            id: 'stat_pending',
            icon: 'ClockIcon',
            value: 134,
            label: 'পেন্ডিং',
            color: 'text-warning',
        },
    ]

    useEffect(() => {
        setIsHydrated(true)

        // Animate counters
        const duration = 2000 // 2 seconds
        const steps = 60
        const interval = duration / steps

        stats.forEach((stat) => {
            let current = 0
            const increment = stat.value / steps

            const timer = setInterval(() => {
                current += increment
                if (current >= stat.value) {
                    current = stat.value
                    clearInterval(timer)
                }
                setAnimatedValues((prev) => ({
                    ...prev,
                    [stat.id]: Math.floor(current),
                }))
            }, interval)
        })
    }, [])

    if (!isHydrated) {
        return null
    }

    return (
        <section className="py-20 md:py-32 px-6 md:px-12 max-w-8xl mx-auto bg-gradient-muted">
            <div className="text-center mb-16 reveal">
                <span className="inline-block py-1.5 px-4 bg-primary/10 text-primary rounded-full text-xs uppercase tracking-wider mb-4 font-semibold">
                    পরিসংখ্যান
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
                    আমাদের <span className="text-primary italic">প্রভাব</span>
                </h2>
                <p className="text-muted-foreground text-base max-w-2xl mx-auto">
                    প্রতিদিন নতুন অভিযোগ যুক্ত হচ্ছে এবং সমাধান হচ্ছে
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div
                        key={stat.id}
                        className="bg-card border border-border rounded-2xl p-8 text-center hover-lift reveal"
                        style={{ transitionDelay: `${index * 0.1}s` }}
                    >
                        <div className={`w-16 h-16 rounded-2xl bg-primary/10 ${stat.color} flex items-center justify-center mx-auto mb-4`}>
                            <Icon name={stat.icon as any} size={32} />
                        </div>
                        <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}>
                            {animatedValues[stat.id] || 0}
                            {stat.suffix}
                        </div>
                        <div className="text-sm text-muted-foreground font-medium">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-16 text-center reveal">
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-full text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse-slow" />
                    রিয়েল-টাইমে আপডেট হচ্ছে
                </div>
            </div>
        </section>
    )
}