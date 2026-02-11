import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';

interface ComplaintCardProps {
    complaint: {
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
}

export default function ComplaintCard({ complaint }: ComplaintCardProps) {
    const getStatusBadge = (status: ComplaintCardProps['complaint']['status']) => {
        const statusConfig = {
            pending: { label: 'পেন্ডিং', color: 'bg-muted text-muted-foreground' },
            approved: { label: 'অনুমোদিত', color: 'bg-success/10 text-success' },
            under_review: { label: 'রিভিউতে', color: 'bg-warning/10 text-warning' },
            resolved: { label: 'সমাধান', color: 'bg-primary/10 text-primary' },
            rejected: { label: 'প্রত্যাখ্যাত', color: 'bg-error/10 text-error' },
        }
        return statusConfig[status]
    }

    const statusBadge = getStatusBadge(complaint.status)

    return (
        <div className="bg-card border border-border rounded-2xl overflow-hidden hover-lift">
            {/* Image */}
            {complaint.image && (
                <div className="relative h-48 overflow-hidden">
                    <AppImage
                        src={complaint.image}
                        alt={complaint.imageAlt || 'Complaint evidence photo'}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-white text-xs">
                        <Icon name="PhotoIcon" size={14} />
                        {complaint.evidenceCount}
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="p-6">
                {/* Status Badge */}
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${statusBadge.color}`}>
                    {statusBadge.label}
                </span>

                {/* Title */}
                <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
                    {complaint.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {complaint.description}
                </p>

                {/* Category */}
                <div className="flex items-center gap-2 mb-2">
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

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                        {complaint.date}
                    </span>
                    <Link
                        href={`/complaint-detail/${complaint.id}`}
                        className="text-xs font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
                    >
                        বিস্তারিত
                        <Icon name="ArrowRightIcon" size={12} />
                    </Link>
                </div>
            </div>
        </div>
    )
}