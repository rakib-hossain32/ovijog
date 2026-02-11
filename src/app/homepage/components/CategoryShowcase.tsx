import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

export default function CategoryShowcase() {
    const categories = [
        {
            id: 'cat_extortion',
            name: 'চাঁদাবাজি',
            icon: 'BanknotesIcon',
            count: 142,
            color: 'bg-error/10 text-error',
            size: 'col-span-1 row-span-1',
        },
        {
            id: 'cat_land',
            name: 'জমি দখল',
            icon: 'HomeModernIcon',
            count: 89,
            color: 'bg-warning/10 text-warning',
            size: 'col-span-2 row-span-1',
        },
        {
            id: 'cat_corruption',
            name: 'দুর্নীতি',
            icon: 'ShieldExclamationIcon',
            count: 201,
            color: 'bg-error/10 text-error',
            size: 'col-span-1 row-span-2',
        },
        {
            id: 'cat_political',
            name: 'রাজনৈতিক চাপ',
            icon: 'FlagIcon',
            count: 67,
            color: 'bg-accent/10 text-accent',
            size: 'col-span-1 row-span-1',
        },
        {
            id: 'cat_harassment',
            name: 'হয়রানি',
            icon: 'ExclamationTriangleIcon',
            count: 134,
            color: 'bg-warning/10 text-warning',
            size: 'col-span-2 row-span-1',
        },
        {
            id: 'cat_admin',
            name: 'প্রশাসনিক অনিয়ম',
            icon: 'BuildingOffice2Icon',
            count: 78,
            color: 'bg-muted/30 text-muted-foreground',
            size: 'col-span-1 row-span-1',
        },
        {
            id: 'cat_other',
            name: 'অন্যান্য',
            icon: 'EllipsisHorizontalCircleIcon',
            count: 156,
            color: 'bg-muted/30 text-muted-foreground',
            size: 'col-span-1 row-span-1',
        },
    ]

    return (
        <section className="py-20 md:py-32 px-6 md:px-12 max-w-8xl mx-auto">
            <div className="text-center mb-16 reveal">
                <span className="inline-block py-1.5 px-4 bg-accent/10 text-accent rounded-full text-xs uppercase tracking-wider mb-4 font-semibold">
                    ক্যাটাগরি
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
                    কোন ধরনের <span className="text-accent italic">অভিযোগ</span> করবেন?
                </h2>
                <p className="text-muted-foreground text-base max-w-2xl mx-auto">
                    ৭টি প্রধান ক্যাটাগরিতে আপনার সমস্যা রিপোর্ট করুন
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">
                {categories.map((category, index) => (
                    <Link
                        key={category.id}
                        href={`/complaint-list?category=${category.name}`}
                        className={`${category.size} bg-card border border-border rounded-2xl p-6 hover-lift group reveal`}
                        style={{ transitionDelay: `${index * 0.05}s` }}
                    >
                        <div className="h-full flex flex-col justify-between">
                            {/* Icon */}
                            <div className={`w-14 h-14 rounded-xl ${category.color} flex items-center justify-center mb-auto`}>
                                <Icon name={category.icon as any} size={28} />
                            </div>

                            {/* Content */}
                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                                    {category.name}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    {category.count} টি অভিযোগ
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="text-center mt-12 reveal">
                <Link
                    href="/complaint-list"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                    সব ক্যাটাগরি দেখুন
                    <Icon name="ArrowRightIcon" size={16} />
                </Link>
            </div>
        </section>
    )
}