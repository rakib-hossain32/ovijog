import ComplaintCard from '@/app/complaint-list/components/ComplaintCard';
import Icon from '@/components/ui/AppIcon';


interface Complaint {
    id: string
    title: string
    category: string
    location: string
    status: 'pending' | 'approved' | 'under_review' | 'resolved' | 'rejected'
    date: string
    evidenceCount: number
    description: string
    image?: string
    imageAlt?: string
}

interface ComplaintGridProps {
    complaints: Complaint[]
}

export default function ComplaintGrid({ complaints }: ComplaintGridProps) {
    if (complaints.length === 0) {
        return (
            <div className="text-center py-20">
                <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="DocumentTextIcon" size={40} className="text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                    কোনো অভিযোগ পাওয়া যায়নি
                </h3>
                <p className="text-muted-foreground text-sm">
                    ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন
                </p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {complaints.map((complaint, index) => (
                <div
                    key={complaint.id}
                    className="reveal"
                    style={{ transitionDelay: `${index * 0.05}s` }}
                >
                    <ComplaintCard complaint={complaint} />
                </div>
            ))}
        </div>
    )
}