'use client';
import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import FilterBar from '@/app/complaint-list/components/FilterBar';
import ComplaintGrid from '@/app/complaint-list/components/ComplaintGrid';
import Pagination from '@/app/complaint-list/components/Pagination';
import Icon from '@/components/ui/AppIcon';

interface Complaint {
    id: string;
    title: string;
    category: string;
    location: string;
    status: 'pending' | 'approved' | 'under_review' | 'resolved' | 'rejected';
    date: string;
    evidenceCount: number;
    description: string;
    image?: string;
    imageAlt?: string;
}

interface FilterState {
    search: string;
    category: string;
    location: string;
    status: string;
}

export default function ComplaintListPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState<FilterState>({
        search: '',
        category: 'all',
        location: 'all',
        status: 'all'
    });

    useEffect(() => {
        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length) return;

        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
            { threshold: 0.1 }
        );
        reveals.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [currentPage, filters]);

    const allComplaints: Complaint[] = [
        {
            id: 'complaint_001',
            title: 'স্থানীয় বাজারে চাঁদাবাজি',
            category: 'চাঁদাবাজি',
            location: 'ঢাকা, মিরপুর',
            status: 'approved',
            date: '২০২৬-০২-১০',
            evidenceCount: 3,
            description: 'প্রতিদিন দোকানদারদের কাছ থেকে জোরপূর্বক টাকা আদায় করা হচ্ছে। পুলিশে অভিযোগ করলেও কোনো ব্যবস্থা নেওয়া হয়নি।',
            image: "https://images.unsplash.com/photo-1723301190598-d447c6d37cc9",
            imageAlt: 'Local market street with shops and vendors, busy commercial area'
        },
        {
            id: 'complaint_002',
            title: 'সরকারি জমি অবৈধ দখল',
            category: 'জমি দখল',
            location: 'চট্টগ্রাম, পাঁচলাইশ',
            status: 'under_review',
            date: '২০২৬-০২-০৯',
            evidenceCount: 5,
            description: 'সরকারি খাস জমিতে প্রভাবশালীরা অবৈধভাবে দখল নিয়ে ঘর তৈরি করছে। স্থানীয় প্রশাসন নীরব দর্শক।',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_106916225-1766748992627.png",
            imageAlt: 'Empty land plot with construction materials, potential land grab site'
        },
        {
            id: 'complaint_003',
            title: 'ঠিকাদারি কাজে দুর্নীতি',
            category: 'দুর্নীতি',
            location: 'রাজশাহী, বোয়ালিয়া',
            status: 'resolved',
            date: '২০২৬-০২-০৮',
            evidenceCount: 7,
            description: 'সড়ক নির্মাণ প্রকল্পে নিম্নমানের উপকরণ ব্যবহার করা হচ্ছে। বিল বেশি করে প্রশাসনে জমা দেওয়া হয়েছে।',
            image: "https://images.unsplash.com/photo-1584844667967-e6475e461f19",
            imageAlt: 'Construction site with workers and building materials, infrastructure project'
        },
        {
            id: 'complaint_004',
            title: 'নারী হয়রানির ঘটনা',
            category: 'হয়রানি',
            location: 'সিলেট, জিন্দাবাজার',
            status: 'approved',
            date: '২০২৬-০২-০৭',
            evidenceCount: 2,
            description: 'প্রকাশ্য রাস্তায় নারীদের উত্ত্যক্ত করা হচ্ছে। পুলিশ উপস্থিত থাকলেও কোনো ব্যবস্থা নিচ্ছে না।',
            image: "https://images.unsplash.com/photo-1706983520014-cc71662663da",
            imageAlt: 'Busy city street with pedestrians walking, urban environment'
        },
        {
            id: 'complaint_005',
            title: 'রাজনৈতিক চাপে ব্যবসা বন্ধ',
            category: 'রাজনৈতিক চাপ',
            location: 'খুলনা, দৌলতপুর',
            status: 'pending',
            date: '২০২৬-০২-০৬',
            evidenceCount: 4,
            description: 'স্থানীয় রাজনৈতিক নেতারা চাঁদা না দেওয়ায় ব্যবসা বন্ধ করতে বাধ্য করেছে। হুমকি-ধমকি দেওয়া হচ্ছে।',
            image: "https://images.unsplash.com/photo-1693811394134-a9770e076200",
            imageAlt: 'Closed shop with shutters down, small business storefront'
        },
        {
            id: 'complaint_006',
            title: 'পানির লাইনে দুর্নীতি',
            category: 'দুর্নীতি',
            location: 'ঢাকা, উত্তরা',
            status: 'approved',
            date: '২০২৬-০২-০৫',
            evidenceCount: 6,
            description: 'পানির লাইন সংযোগে ঘুষ দাবি করা হচ্ছে। বিনা ঘুষে কানেকশন দেওয়া হচ্ছে না।',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fb909cb0-1767695054471.png",
            imageAlt: 'Water pipes and plumbing infrastructure, utility connection work'
        },
        {
            id: 'complaint_007',
            title: 'শিক্ষা প্রতিষ্ঠানে হয়রানি',
            category: 'হয়রানি',
            location: 'চট্টগ্রাম, হালিশহর',
            status: 'under_review',
            date: '২০২৬-০২-০৪',
            evidenceCount: 3,
            description: 'শিক্ষার্থীদের কোচিং করতে বাধ্য করা হচ্ছে। না করলে পরীক্ষায় কম নম্বর দেওয়ার হুমকি।',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_14ebb7d74-1768042097696.png",
            imageAlt: 'University classroom with students sitting at desks, educational setting'
        },
        {
            id: 'complaint_008',
            title: 'প্রশাসনিক অনিয়ম',
            category: 'প্রশাসনিক অনিয়ম',
            location: 'রাজশাহী, শাহমখদুম',
            status: 'approved',
            date: '২০২৬-০২-০৩',
            evidenceCount: 5,
            description: 'জন্ম নিবন্ধন সনদ পেতে অতিরিক্ত টাকা দাবি করা হচ্ছে। নির্ধারিত ফি\'র চেয়ে ৫ গুণ বেশি।',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c54dd5d6-1765040263594.png",
            imageAlt: 'Government office desk with papers and documents, administrative work'
        },
        {
            id: 'complaint_009',
            title: 'পরিবেশ দূষণ',
            category: 'অন্যান্য',
            location: 'সিলেট, জালালাবাদ',
            status: 'pending',
            date: '২০২৬-০২-০২',
            evidenceCount: 8,
            description: 'কারখানা থেকে বর্জ্য সরাসরি নদীতে ফেলা হচ্ছে। স্থানীয় মাছ এবং পানি দূষিত হয়ে গেছে।',
            image: "https://images.unsplash.com/photo-1615025295718-8ac0c6ba5f19",
            imageAlt: 'Polluted river water with industrial waste, environmental damage'
        },
        {
            id: 'complaint_010',
            title: 'চিকিৎসা সেবায় অনিয়ম',
            category: 'প্রশাসনিক অনিয়ম',
            location: 'খুলনা, খালিশপুর',
            status: 'resolved',
            date: '২০২৬-০২-০১',
            evidenceCount: 4,
            description: 'সরকারি হাসপাতালে বিনামূল্যের ওষুধ বিক্রি করা হচ্ছে। দরিদ্র রোগীরা চিকিৎসা পাচ্ছে না।',
            image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a7cf43e4-1764670836798.png",
            imageAlt: 'Hospital corridor with medical staff and patients, healthcare facility'
        },
        {
            id: 'complaint_011',
            title: 'যানজট সৃষ্টিকারী অবৈধ দোকান',
            category: 'অন্যান্য',
            location: 'ঢাকা, কাজীপাড়া',
            status: 'approved',
            date: '২০২৬-০১-৩১',
            evidenceCount: 3,
            description: 'রাস্তার পাশে অবৈধ দোকান বসিয়ে যানজট সৃষ্টি করা হচ্ছে। ফুটপাথ দখল করা হয়েছে।',
            image: "https://images.unsplash.com/photo-1667430828149-241620c3ec03",
            imageAlt: 'Crowded city street with traffic and roadside vendors, congestion'
        },
        {
            id: 'complaint_012',
            title: 'বিদ্যুৎ চুরির ঘটনা',
            category: 'দুর্নীতি',
            location: 'চট্টগ্রাম, আগ্রাবাদ',
            status: 'under_review',
            date: '২০২৬-০১-৩০',
            evidenceCount: 5,
            description: 'প্রভাবশালীরা বিদ্যুৎ চুরি করছে। মিটার বাইপাস করে সরাসরি লাইন থেকে নিচ্ছে।',
            image: "https://images.unsplash.com/photo-1655582440727-f57066a831fb",
            imageAlt: 'Electrical power lines and utility poles against sky, power infrastructure'
        }];


    const filteredComplaints = allComplaints.filter((complaint) => {
        const matchSearch = complaint.title.toLowerCase().includes(filters.search.toLowerCase()) ||
            complaint.description.toLowerCase().includes(filters.search.toLowerCase());
        const matchCategory = filters.category === 'all' || complaint.category === filters.category;
        const matchLocation = filters.location === 'all' || complaint.location.includes(filters.location);
        const matchStatus = filters.status === 'all' || complaint.status === filters.status;

        return matchSearch && matchCategory && matchLocation && matchStatus;
    });

    const itemsPerPage = 9;
    const totalPages = Math.ceil(filteredComplaints.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentComplaints = filteredComplaints.slice(startIndex, endIndex);

    const handleFilterChange = (newFilters: FilterState) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <Header />
            <main className="min-h-screen pt-20">
                {/* Page Header */}
                <section className="py-16 px-6 md:px-12 bg-gradient-muted">
                    <div className="max-w-8xl mx-auto text-center reveal">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <Icon name="DocumentTextIcon" size={32} className="text-primary" />
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 tracking-tight">
                            পাবলিক <span className="text-primary italic">অভিযোগ</span> তালিকা
                        </h1>
                        <p className="text-muted-foreground text-base max-w-2xl mx-auto">
                            সব অভিযোগ ব্রাউজ করুন এবং স্ট্যাটাস ট্র্যাক করুন
                        </p>
                        <div className="mt-6 flex items-center justify-center gap-4 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-success rounded-full" />
                                <span className="text-muted-foreground">
                                    {filteredComplaints.length} টি অভিযোগ পাওয়া গেছে
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filter Bar */}
                <FilterBar onFilterChange={handleFilterChange} />

                {/* Complaint Grid */}
                <section className="py-12 px-6 md:px-12 max-w-8xl mx-auto">
                    <ComplaintGrid complaints={currentComplaints} />
                </section>

                {/* Pagination */}
                {totalPages > 1 &&
                    <section className="py-12 px-6 md:px-12 max-w-8xl mx-auto">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange} />

                    </section>
                }
            </main>
            <Footer />
        </>);

}