'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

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

interface EvidenceFile {
    id: string;
    name: string;
    type: 'image' | 'video' | 'document';
    url: string;
    size: string;
}

export default function ComplaintDetailPage() {
    const params = useParams();
    const complaintId = params.id as string;
    const [shareModalOpen, setShareModalOpen] = useState(false);
    const [reportModalOpen, setReportModalOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length) return;

        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
            { threshold: 0.1 }
        );
        reveals.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const allComplaints: Complaint[] = [
        {
            id: 'complaint_001',
            title: 'স্থানীয় বাজারে চাঁদাবাজি',
            category: 'চাঁদাবাজি',
            location: 'ঢাকা, মিরপুর',
            status: 'approved',
            date: '২০২৬-০২-১০',
            evidenceCount: 3,
            description: 'প্রতিদিন দোকানদারদের কাছ থেকে জোরপূর্বক টাকা আদায় করা হচ্ছে। পুলিশে অভিযোগ করলেও কোনো ব্যবস্থা নেওয়া হয়নি। স্থানীয় প্রভাবশালীরা প্রতি সপ্তাহে ৫০০-১০০০ টাকা করে আদায় করছে। ছোট ব্যবসায়ীরা ভয়ে কথা বলতে পারছে না। অনেকে ব্যবসা বন্ধ করে দিতে বাধ্য হয়েছে।',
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
            description: 'সরকারি খাস জমিতে প্রভাবশালীরা অবৈধভাবে দখল নিয়ে ঘর তৈরি করছে। স্থানীয় প্রশাসন নীরব দর্শক। প্রায় ৫ একর জমি দখল করা হয়েছে। স্থানীয় বাসিন্দারা প্রতিবাদ করলে হুমকি দেওয়া হয়।',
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
            description: 'সড়ক নির্মাণ প্রকল্পে নিম্নমানের উপকরণ ব্যবহার করা হচ্ছে। বিল বেশি করে প্রশাসনে জমা দেওয়া হয়েছে। ৫ কিলোমিটার সড়ক নির্মাণে ২ কোটি টাকা বরাদ্দ ছিল কিন্তু মাত্র ৫০ লাখ টাকার কাজ হয়েছে।',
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
            description: 'প্রকাশ্য রাস্তায় নারীদের উত্ত্যক্ত করা হচ্ছে। পুলিশ উপস্থিত থাকলেও কোনো ব্যবস্থা নিচ্ছে না। প্রতিদিন সন্ধ্যার পর এই এলাকায় নারীরা নিরাপদ নয়। অনেক পরিবার মেয়েদের বাইরে যেতে নিষেধ করছে।',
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
            description: 'স্থানীয় রাজনৈতিক নেতারা চাঁদা না দেওয়ায় ব্যবসা বন্ধ করতে বাধ্য করেছে। হুমকি-ধমকি দেওয়া হচ্ছে। মাসিক ৫০০০ টাকা চাঁদা দাবি করা হচ্ছে। না দিলে দোকান ভাঙচুর করার হুমকি।',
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
            description: 'পানির লাইন সংযোগে ঘুষ দাবি করা হচ্ছে। বিনা ঘুষে কানেকশন দেওয়া হচ্ছে না। নির্ধারিত ফি ৩০০০ টাকা কিন্তু ১৫০০০ টাকা দাবি করা হচ্ছে। অনেক পরিবার মাসের পর মাস অপেক্ষা করছে।',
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
            description: 'শিক্ষার্থীদের কোচিং করতে বাধ্য করা হচ্ছে। না করলে পরীক্ষায় কম নম্বর দেওয়ার হুমকি। মাসিক ৫০০০ টাকা কোচিং ফি। দরিদ্র পরিবারের ছেলেমেয়েরা ক্ষতিগ্রস্ত হচ্ছে।',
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
            description: 'জন্ম নিবন্ধন সনদ পেতে অতিরিক্ত টাকা দাবি করা হচ্ছে। নির্ধারিত ফি\'র চেয়ে ৫ গুণ বেশি। সাধারণ মানুষ হয়রানির শিকার হচ্ছে। সনদ পেতে মাসের পর মাস অপেক্ষা করতে হচ্ছে।',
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
            description: 'কারখানা থেকে বর্জ্য সরাসরি নদীতে ফেলা হচ্ছে। স্থানীয় মাছ এবং পানি দূষিত হয়ে গেছে। হাজার হাজার মানুষ বিশুদ্ধ পানি পাচ্ছে না। মাছ ধরে জীবিকা নির্বাহকারীরা বেকার হয়ে পড়েছে।',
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
            description: 'সরকারি হাসপাতালে বিনামূল্যের ওষুধ বিক্রি করা হচ্ছে। দরিদ্র রোগীরা চিকিৎসা পাচ্ছে না। ডাক্তাররা প্রাইভেট প্র্যাকটিসে বেশি সময় দিচ্ছে। জরুরি রোগীরা সময়মত সেবা পাচ্ছে না।',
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
            description: 'রাস্তার পাশে অবৈধ দোকান বসিয়ে যানজট সৃষ্টি করা হচ্ছে। ফুটপাথ দখল করা হয়েছে। পথচারীরা রাস্তায় হাঁটতে বাধ্য হচ্ছে। প্রতিদিন দুর্ঘটনার ঝুঁকি বাড়ছে।',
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
            description: 'প্রভাবশালীরা বিদ্যুৎ চুরি করছে। মিটার বাইপাস করে সরাসরি লাইন থেকে নিচ্ছে। সাধারণ মানুষ বিল দিচ্ছে কিন্তু লোডশেডিং ভুগছে। বিদ্যুৎ অফিসে অভিযোগ করলেও কোনো ব্যবস্থা নেওয়া হয়নি।',
            image: "https://images.unsplash.com/photo-1655582440727-f57066a831fb",
            imageAlt: 'Electrical power lines and utility poles against sky, power infrastructure'
        }
    ];

    const complaint = allComplaints.find(c => c.id === complaintId);

    if (!complaint) {
        return (
            <>
                <Header />
                <main className="min-h-screen pt-20 flex items-center justify-center">
                    <div className="text-center">
                        <Icon name="ExclamationTriangleIcon" size={64} className="text-error mx-auto mb-4" />
                        <h1 className="text-2xl font-bold text-foreground mb-2">অভিযোগ পাওয়া যায়নি</h1>
                        <p className="text-muted-foreground mb-6">এই অভিযোগটি বিদ্যমান নেই বা মুছে ফেলা হয়েছে।</p>
                        <Link href="/complaint-list" className="text-primary hover:underline">
                            অভিযোগ তালিকায় ফিরে যান
                        </Link>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    const getStatusBadge = (status: Complaint['status']) => {
        const statusConfig: Record<Complaint['status'], { label: string; color: string; icon: string }> = {
            pending: { label: 'পেন্ডিং', color: 'bg-muted text-muted-foreground', icon: 'ClockIcon' },
            approved: { label: 'অনুমোদিত', color: 'bg-success/10 text-success', icon: 'CheckCircleIcon' },
            under_review: { label: 'রিভিউতে', color: 'bg-warning/10 text-warning', icon: 'EyeIcon' },
            resolved: { label: 'সমাধান', color: 'bg-primary/10 text-primary', icon: 'CheckBadgeIcon' },
            rejected: { label: 'প্রত্যাখ্যাত', color: 'bg-error/10 text-error', icon: 'XCircleIcon' },
        };
        return statusConfig[status];
    };

    const statusBadge = getStatusBadge(complaint.status);

    const evidenceFiles: EvidenceFile[] = ([
        { id: 'ev1', name: 'প্রমাণ-ছবি-১.jpg', type: 'image', url: complaint.image || '', size: '২.৩ MB' },
        { id: 'ev2', name: 'ভিডিও-প্রমাণ.mp4', type: 'video', url: '#', size: '১৫.৭ MB' },
        { id: 'ev3', name: 'নথি-প্রমাণ.pdf', type: 'document', url: '#', size: '১.২ MB' },
    ] as EvidenceFile[]).slice(0, complaint.evidenceCount);

    const relatedComplaints = allComplaints
        .filter(c => c.id !== complaint.id && (c.category === complaint.category || c.location.includes(complaint.location.split(',')[0])))
        .slice(0, 3);

    const handleShare = () => {
        setShareModalOpen(true);
    };

    const handleReport = () => {
        setReportModalOpen(true);
    };

    const handleCopyLink = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const getFileIcon = (type: EvidenceFile['type']) => {
        switch (type) {
            case 'image': return 'PhotoIcon';
            case 'video': return 'VideoCameraIcon';
            case 'document': return 'DocumentTextIcon';
            default: return 'DocumentIcon';
        }
    };

    return (
        <>
            <Header />
            <main className="min-h-screen pt-20 pb-16">
                {/* Breadcrumb */}
                <div className="max-w-6xl mx-auto px-6 md:px-12 py-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Link href="/homepage" className="hover:text-primary transition-colors">হোম</Link>
                        <Icon name="ChevronRightIcon" size={14} />
                        <Link href="/complaint-list" className="hover:text-primary transition-colors">অভিযোগ তালিকা</Link>
                        <Icon name="ChevronRightIcon" size={14} />
                        <span className="text-foreground">{complaint.title}</span>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-6xl mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column - Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Header Section */}
                            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 reveal">
                                {/* Status Badge */}
                                <div className="flex items-center gap-3 mb-4">
                                    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${statusBadge.color}`}>
                                        <Icon name={statusBadge.icon} size={16} />
                                        {statusBadge.label}
                                    </span>
                                    <span className="text-xs text-muted-foreground">ID: {complaint.id}</span>
                                </div>

                                {/* Title */}
                                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                                    {complaint.title}
                                </h1>

                                {/* Meta Info */}
                                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                                    <div className="flex items-center gap-2">
                                        <Icon name="CalendarIcon" size={16} />
                                        <span>{complaint.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Icon name="MapPinIcon" size={16} />
                                        <span>{complaint.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Icon name="TagIcon" size={16} />
                                        <span>{complaint.category}</span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={handleShare}
                                        className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors text-sm font-medium"
                                    >
                                        <Icon name="ShareIcon" size={16} />
                                        শেয়ার করুন
                                    </button>
                                    <button
                                        onClick={handleReport}
                                        className="flex items-center gap-2 px-4 py-2 bg-error/10 text-error rounded-lg hover:bg-error/20 transition-colors text-sm font-medium"
                                    >
                                        <Icon name="FlagIcon" size={16} />
                                        রিপোর্ট করুন
                                    </button>
                                </div>
                            </div>

                            {/* Main Image */}
                            {complaint.image && (
                                <div className="bg-card border border-border rounded-2xl overflow-hidden reveal">
                                    <AppImage
                                        src={complaint.image}
                                        alt={complaint.imageAlt || 'Complaint evidence photo'}
                                        className="w-full h-96 object-cover"
                                    />
                                </div>
                            )}

                            {/* Description */}
                            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 reveal">
                                <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                                    <Icon name="DocumentTextIcon" size={24} />
                                    বিস্তারিত বিবরণ
                                </h2>
                                <p className="text-foreground leading-relaxed whitespace-pre-line">
                                    {complaint.description}
                                </p>
                            </div>

                            {/* Evidence Files */}
                            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 reveal">
                                <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                                    <Icon name="PaperClipIcon" size={24} />
                                    প্রমাণ ফাইল ({evidenceFiles.length})
                                </h2>
                                <div className="space-y-3">
                                    {evidenceFiles.map((file) => (
                                        <div
                                            key={file.id}
                                            className="flex items-center justify-between p-4 bg-muted/20 border border-border rounded-lg hover:bg-muted/30 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                                    <Icon name={getFileIcon(file.type)} size={20} className="text-primary" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-foreground">{file.name}</p>
                                                    <p className="text-xs text-muted-foreground">{file.size}</p>
                                                </div>
                                            </div>
                                            <button className="text-primary hover:text-primary/80 transition-colors">
                                                <Icon name="ArrowDownTrayIcon" size={20} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Related Complaints */}
                            {relatedComplaints.length > 0 && (
                                <div className="bg-card border border-border rounded-2xl p-6 md:p-8 reveal">
                                    <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                                        <Icon name="LinkIcon" size={24} />
                                        সম্পর্কিত অভিযোগ
                                    </h2>
                                    <div className="space-y-3">
                                        {relatedComplaints.map((related) => (
                                            <Link
                                                key={related.id}
                                                href={`/complaint-detail/${related.id}`}
                                                className="block p-4 bg-muted/20 border border-border rounded-lg hover:bg-muted/30 transition-colors"
                                            >
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="flex-1">
                                                        <h3 className="text-sm font-semibold text-foreground mb-1 line-clamp-1">
                                                            {related.title}
                                                        </h3>
                                                        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                                                            {related.description}
                                                        </p>
                                                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                                            <span className="flex items-center gap-1">
                                                                <Icon name="MapPinIcon" size={12} />
                                                                {related.location}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <Icon name="CalendarIcon" size={12} />
                                                                {related.date}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <Icon name="ChevronRightIcon" size={20} className="text-muted-foreground" />
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right Column - Sidebar */}
                        <div className="space-y-6">
                            {/* Timeline */}
                            <div className="bg-card border border-border rounded-2xl p-6 reveal">
                                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                    <Icon name="ClockIcon" size={20} />
                                    টাইমলাইন
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex gap-3">
                                        <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                                            <Icon name="CheckIcon" size={16} className="text-success" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-foreground">অভিযোগ দাখিল</p>
                                            <p className="text-xs text-muted-foreground">{complaint.date}</p>
                                        </div>
                                    </div>
                                    {complaint.status !== 'pending' && (
                                        <div className="flex gap-3">
                                            <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center flex-shrink-0">
                                                <Icon name="EyeIcon" size={16} className="text-warning" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-foreground">রিভিউ শুরু</p>
                                                <p className="text-xs text-muted-foreground">{complaint.date}</p>
                                            </div>
                                        </div>
                                    )}
                                    {complaint.status === 'resolved' && (
                                        <div className="flex gap-3">
                                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                                <Icon name="CheckBadgeIcon" size={16} className="text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-foreground">সমাধান সম্পন্ন</p>
                                                <p className="text-xs text-muted-foreground">{complaint.date}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Statistics */}
                            <div className="bg-card border border-border rounded-2xl p-6 reveal">
                                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                    <Icon name="ChartBarIcon" size={20} />
                                    পরিসংখ্যান
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">প্রমাণ ফাইল</span>
                                        <span className="text-sm font-semibold text-foreground">{complaint.evidenceCount} টি</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">ভিউ</span>
                                        <span className="text-sm font-semibold text-foreground">১২৩ বার</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">শেয়ার</span>
                                        <span className="text-sm font-semibold text-foreground">৪৫ বার</span>
                                    </div>
                                </div>
                            </div>

                            {/* Help Box */}
                            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 reveal">
                                <div className="flex items-start gap-3">
                                    <Icon name="InformationCircleIcon" size={24} className="text-primary flex-shrink-0" />
                                    <div>
                                        <h3 className="text-sm font-semibold text-foreground mb-2">সাহায্য প্রয়োজন?</h3>
                                        <p className="text-xs text-muted-foreground mb-3">
                                            এই অভিযোগ সম্পর্কে কোনো প্রশ্ন থাকলে আমাদের সাথে যোগাযোগ করুন।
                                        </p>
                                        <Link
                                            href="#"
                                            className="text-xs font-medium text-primary hover:underline"
                                        >
                                            যোগাযোগ করুন →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Share Modal */}
            {shareModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-card border border-border rounded-2xl p-6 max-w-md w-full">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-foreground">শেয়ার করুন</h3>
                            <button onClick={() => setShareModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                                <Icon name="XMarkIcon" size={24} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            <button
                                onClick={handleCopyLink}
                                className="w-full flex items-center gap-3 p-3 bg-muted/20 border border-border rounded-lg hover:bg-muted/30 transition-colors"
                            >
                                <Icon name="LinkIcon" size={20} className="text-primary" />
                                <span className="text-sm font-medium text-foreground">
                                    {copied ? 'লিংক কপি হয়েছে!' : 'লিংক কপি করুন'}
                                </span>
                            </button>
                            <button className="w-full flex items-center gap-3 p-3 bg-muted/20 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                                <Icon name="ShareIcon" size={20} className="text-primary" />
                                <span className="text-sm font-medium text-foreground">সোশ্যাল মিডিয়ায় শেয়ার</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Report Modal */}
            {reportModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-card border border-border rounded-2xl p-6 max-w-md w-full">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-foreground">রিপোর্ট করুন</h3>
                            <button onClick={() => setReportModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                                <Icon name="XMarkIcon" size={24} />
                            </button>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">
                            এই অভিযোগে কোনো সমস্যা থাকলে রিপোর্ট করুন। আমরা দ্রুত পর্যালোচনা করব।
                        </p>
                        <div className="space-y-3">
                            <button className="w-full text-left p-3 bg-muted/20 border border-border rounded-lg hover:bg-muted/30 transition-colors text-sm">
                                মিথ্যা তথ্য
                            </button>
                            <button className="w-full text-left p-3 bg-muted/20 border border-border rounded-lg hover:bg-muted/30 transition-colors text-sm">
                                অনুপযুক্ত কন্টেন্ট
                            </button>
                            <button className="w-full text-left p-3 bg-muted/20 border border-border rounded-lg hover:bg-muted/30 transition-colors text-sm">
                                স্প্যাম
                            </button>
                            <button className="w-full text-left p-3 bg-muted/20 border border-border rounded-lg hover:bg-muted/30 transition-colors text-sm">
                                অন্যান্য
                            </button>
                        </div>
                        <button
                            onClick={() => setReportModalOpen(false)}
                            className="w-full mt-4 px-4 py-2 bg-error text-white rounded-lg hover:bg-error/90 transition-colors font-medium"
                        >
                            রিপোর্ট সাবমিট করুন
                        </button>
                    </div>
                </div>
            )}

            <Footer />
        </>
    );
}