'use client';
import Icon from '@/components/ui/AppIcon';

export default function HowItWorksSection() {
    const steps = [
        {
            id: 'step_1',
            icon: 'DocumentTextIcon',
            title: 'অভিযোগ লিখুন',
            description: 'বিস্তারিত বিবরণ, প্রমাণ (ছবি/ভিডিও), এবং লোকেশন যুক্ত করুন',
            color: 'text-primary',
        },
        {
            id: 'step_2',
            icon: 'CheckCircleIcon',
            title: 'রিভিউ প্রসেস',
            description: 'আমাদের টিম অভিযোগ যাচাই করে Approve/Reject করবে',
            color: 'text-warning',
        },
        {
            id: 'step_3',
            icon: 'EyeIcon',
            title: 'পাবলিক ভিউ',
            description: 'Approved অভিযোগ সবাই দেখতে পারবে এবং ট্র্যাক করতে পারবে',
            color: 'text-success',
        },
    ]

    return (
        <section className="py-20 md:py-32 px-6 md:px-12 max-w-8xl mx-auto bg-gradient-muted">
            <div className="text-center mb-16 reveal">
                <span className="inline-block py-1.5 px-4 bg-primary/10 text-primary rounded-full text-xs uppercase tracking-wider mb-4 font-semibold">
                    কীভাবে কাজ করে
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
                    তিন ধাপে <span className="text-primary italic">অভিযোগ</span> দাখিল
                </h2>
                <p className="text-muted-foreground text-base max-w-2xl mx-auto">
                    সহজ এবং স্বচ্ছ প্রক্রিয়ায় আপনার অভিযোগ জানান
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                {steps.map((step, index) => (
                    <div
                        key={step.id}
                        className="relative reveal"
                        style={{ transitionDelay: `${index * 0.1}s` }}
                    >
                        <div className="bg-card border border-border rounded-2xl p-8 hover-lift h-full">
                            {/* Step Number */}
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold shadow-soft">
                                {index + 1}
                            </div>

                            {/* Icon */}
                            <div className={`w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 ${step.color}`}>
                                <Icon name={step.icon as any} size={32} />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-semibold text-foreground mb-3">
                                {step.title}
                            </h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                {step.description}
                            </p>

                            {/* Connector Line (desktop only) */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -right-6 w-12 h-0.5 bg-border">
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full" />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}