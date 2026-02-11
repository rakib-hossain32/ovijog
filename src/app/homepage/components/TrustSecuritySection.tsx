import Icon from '@/components/ui/AppIcon';

export default function TrustSecuritySection() {
    const features = [
        {
            id: 'feature_anonymous',
            icon: 'UserCircleIcon',
            title: 'সম্পূর্ণ বেনামে',
            description: 'আপনার পরিচয় গোপন রাখুন। কোনো নাম বা ইমেইল প্রয়োজন নেই।',
        },
        {
            id: 'feature_ip',
            icon: 'LockClosedIcon',
            title: 'IP সুরক্ষা',
            description: 'আপনার IP শুধুমাত্র সিকিউরিটির জন্য লগ করা হয়। তৃতীয় পক্ষের সাথে শেয়ার করা হয় না।',
        },
        {
            id: 'feature_evidence',
            icon: 'PhotoIcon',
            title: 'প্রমাণ-ভিত্তিক',
            description: 'ছবি, ভিডিও, বা PDF যুক্ত করে আপনার অভিযোগ শক্তিশালী করুন।',
        },
        {
            id: 'feature_transparent',
            icon: 'EyeIcon',
            title: 'স্বচ্ছ প্রক্রিয়া',
            description: 'প্রতিটি অভিযোগের স্ট্যাটাস রিয়েল-টাইমে ট্র্যাক করুন।',
        },
    ]

    return (
        <section className="py-20 md:py-32 px-6 md:px-12 max-w-8xl mx-auto bg-primary/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left Content */}
                <div className="reveal">
                    <span className="inline-block py-1.5 px-4 bg-success/10 text-success rounded-full text-xs uppercase tracking-wider mb-4 font-semibold">
                        নিরাপত্তা ও গোপনীয়তা
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
                        আপনার <span className="text-success italic">নিরাপত্তা</span>
                        <br />
                        আমাদের অগ্রাধিকার
                    </h2>
                    <p className="text-muted-foreground text-base leading-relaxed mb-8 border-l-2 border-success pl-6">
                        ComplaintHub একটি সম্পূর্ণ নিরাপদ এবং স্বচ্ছ প্ল্যাটফর্ম। আমরা আপনার পরিচয় গোপন রাখি এবং আপনার তথ্য সুরক্ষিত রাখি।
                    </p>
                    <div className="flex gap-4">
                        <div className="flex-1 bg-card border border-border rounded-xl p-4">
                            <div className="text-3xl font-bold text-success mb-1">100%</div>
                            <div className="text-xs text-muted-foreground">বেনামে সাপোর্ট</div>
                        </div>
                        <div className="flex-1 bg-card border border-border rounded-xl p-4">
                            <div className="text-3xl font-bold text-success mb-1">256-bit</div>
                            <div className="text-xs text-muted-foreground">এনক্রিপশন</div>
                        </div>
                        <div className="flex-1 bg-card border border-border rounded-xl p-4">
                            <div className="text-3xl font-bold text-success mb-1">24/7</div>
                            <div className="text-xs text-muted-foreground">মনিটরিং</div>
                        </div>
                    </div>
                </div>

                {/* Right Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className="bg-card border border-border rounded-2xl p-6 hover-lift reveal"
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            <div className="w-12 h-12 rounded-xl bg-success/10 text-success flex items-center justify-center mb-4">
                                <Icon name={feature.icon as any} size={24} />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}