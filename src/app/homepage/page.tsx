'use client';
import { useEffect } from 'react';

import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HeroSection from '@/app/homepage/components/HeroSection';
import HowItWorksSection from '@/app/homepage/components/HowItWorksSection';
import CategoryShowcase from '@/app/homepage/components/CategoryShowcase';
import TrustSecuritySection from '@/app/homepage/components/TrustSecuritySection';
import RecentComplaintsSection from '@/app/homepage/components/RecentComplaintsSection';
import StatisticsSection from '@/app/homepage/components/StatisticsSection';

export default function Homepage() {
    useEffect(() => {
        const reveals = document.querySelectorAll('.reveal')
        if (!reveals.length) return

        const observer = new IntersectionObserver(
            (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('active')),
            { threshold: 0.1 }
        )
        reveals.forEach(el => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    return (
        <>
            <Header />
            <main className="min-h-screen">
                <HeroSection />
                <HowItWorksSection />
                <CategoryShowcase />
                <TrustSecuritySection />
                <RecentComplaintsSection />
                <StatisticsSection />
            </main>
            <Footer />
        </>
    )
}