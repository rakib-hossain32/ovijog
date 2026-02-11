import Icon from '@/components/ui/AppIcon';

export default function GuidelinesSidebar() {
    const guidelines = [
        {
            id: 'guide_do_1',
            type: 'do',
            icon: 'CheckCircleIcon',
            text: 'সত্য এবং সঠিক তথ্য প্রদান করুন',
        },
        {
            id: 'guide_do_2',
            type: 'do',
            icon: 'CheckCircleIcon',
            text: 'প্রমাণ (ছবি/ভিডিও) যুক্ত করুন',
        },
        {
            id: 'guide_do_3',
            type: 'do',
            icon: 'CheckCircleIcon',
            text: 'স্পষ্ট এবং বিস্তারিত বিবরণ দিন',
        },
        {
            id: 'guide_dont_1',
            type: 'dont',
            icon: 'XCircleIcon',
            text: 'মিথ্যা বা বানোয়াট তথ্য দেবেন না',
        },
        {
            id: 'guide_dont_2',
            type: 'dont',
            icon: 'XCircleIcon',
            text: 'কারো মানহানি করবেন না',
        },
        {
            id: 'guide_dont_3',
            type: 'dont',
            icon: 'XCircleIcon',
            text: 'প্রমাণ ছাড়া নাম প্রকাশ করবেন না',
        },
    ]

    return (
        <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Icon name="InformationCircleIcon" size={20} className="text-primary" />
                নির্দেশনা
            </h3>

            <div className="space-y-4">
                {/* Do's */}
                <div>
                    <p className="text-sm font-medium text-success mb-3">করণীয়</p>
                    <div className="space-y-2">
                        {guidelines
                            .filter((g) => g.type === 'do')
                            .map((guide) => (
                                <div key={guide.id} className="flex items-start gap-2">
                                    <Icon name={guide.icon as any} size={16} className="text-success mt-0.5" />
                                    <p className="text-xs text-muted-foreground">{guide.text}</p>
                                </div>
                            ))}
                    </div>
                </div>

                {/* Don'ts */}
                <div>
                    <p className="text-sm font-medium text-error mb-3">বর্জনীয়</p>
                    <div className="space-y-2">
                        {guidelines
                            .filter((g) => g.type === 'dont')
                            .map((guide) => (
                                <div key={guide.id} className="flex items-start gap-2">
                                    <Icon name={guide.icon as any} size={16} className="text-error mt-0.5" />
                                    <p className="text-xs text-muted-foreground">{guide.text}</p>
                                </div>
                            ))}
                    </div>
                </div>
            </div>

            {/* Help Link */}
            <div className="mt-6 pt-6 border-t border-border">
                <a
                    href="#"
                    className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                >
                    <Icon name="QuestionMarkCircleIcon" size={18} />
                    সাহায্য প্রয়োজন?
                </a>
            </div>
        </div>
    )
}