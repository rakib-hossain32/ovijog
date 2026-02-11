'use client';
import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface SuccessModalProps {
    isOpen: boolean
    trackingId: string
    onClose: () => void
}

export default function SuccessModal({ isOpen, trackingId, onClose }: SuccessModalProps) {
    const [isHydrated, setIsHydrated] = useState(false)

    useEffect(() => {
        setIsHydrated(true)
    }, [])

    if (!isHydrated || !isOpen) {
        return null
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl animate-scale-in">
                {/* Success Icon */}
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon name="CheckCircleIcon" size={40} className="text-success" />
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-foreground text-center mb-2">
                    অভিযোগ সফলভাবে দাখিল হয়েছে
                </h2>

                {/* Description */}
                <p className="text-sm text-muted-foreground text-center mb-6">
                    আপনার অভিযোগ রিভিউ প্রসেসে যুক্ত করা হয়েছে। Approve হলে পাবলিকভাবে দেখা যাবে।
                </p>

                {/* Tracking ID */}
                <div className="bg-muted/20 border border-border rounded-lg p-4 mb-6">
                    <p className="text-xs text-muted-foreground mb-2 text-center">
                        ট্র্যাকিং আইডি
                    </p>
                    <div className="flex items-center justify-center gap-2">
                        <code className="text-lg font-mono font-bold text-primary">
                            {trackingId}
                        </code>
                        <button
                            onClick={() => navigator.clipboard.writeText(trackingId)}
                            className="w-8 h-8 rounded-lg hover:bg-muted/50 flex items-center justify-center transition-colors"
                        >
                            <Icon name="ClipboardDocumentIcon" size={18} className="text-muted-foreground" />
                        </button>
                    </div>
                    <p className="text-xs text-muted-foreground text-center mt-2">
                        এই আইডি দিয়ে স্ট্যাটাস ট্র্যাক করুন
                    </p>
                </div>

                {/* Status Info */}
                <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-6">
                    <div className="flex items-start gap-3">
                        <Icon name="InformationCircleIcon" size={20} className="text-accent mt-0.5" />
                        <div>
                            <p className="text-sm font-medium text-foreground mb-2">
                                পরবর্তী ধাপ
                            </p>
                            <ul className="text-xs text-muted-foreground space-y-1">
                                <li>• আমাদের টিম ২৪-৪৮ ঘণ্টার মধ্যে রিভিউ করবে</li>
                                <li>• Approve হলে পাবলিকভাবে প্রকাশিত হবে</li>
                                <li>• স্ট্যাটাস আপডেট পেতে ট্র্যাকিং আইডি সংরক্ষণ করুন</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <Link
                        href="/complaint-list"
                        className="flex-1 h-12 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-colors flex items-center justify-center text-sm font-medium"
                    >
                        সব অভিযোগ দেখুন
                    </Link>
                    <button
                        onClick={onClose}
                        className="flex-1 h-12 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center text-sm font-semibold"
                    >
                        নতুন অভিযোগ
                    </button>
                </div>
            </div>
        </div>
    )
}