'use client';
import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormStep4Props {
    data: {
        title: string
        description: string
        category: string
        district: string
        upazila: string
        evidence: File[]
        anonymous: boolean
        acceptTerms: boolean
    }
    onUpdate: (data: Partial<FormStep4Props['data']>) => void
}

export default function FormStep4Review({ data, onUpdate }: FormStep4Props) {
    const [isHydrated, setIsHydrated] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})

    useEffect(() => {
        setIsHydrated(true)
    }, [])

    const validate = () => {
        const newErrors: Record<string, string> = {}

        if (!data.acceptTerms) {
            newErrors.acceptTerms = 'শর্তাবলী গ্রহণ করতে হবে'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    if (!isHydrated) {
        return null
    }

    return (
        <div className="space-y-6">
            {/* Review Summary */}
            <div className="bg-muted/20 border border-border rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Icon name="DocumentTextIcon" size={20} />
                    অভিযোগের সারসংক্ষেপ
                </h3>

                {/* Title */}
                <div>
                    <p className="text-xs text-muted-foreground mb-1">শিরোনাম</p>
                    <p className="text-sm font-medium text-foreground">{data.title}</p>
                </div>

                {/* Category */}
                <div>
                    <p className="text-xs text-muted-foreground mb-1">ক্যাটাগরি</p>
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                        {data.category}
                    </span>
                </div>

                {/* Location */}
                <div>
                    <p className="text-xs text-muted-foreground mb-1">লোকেশন</p>
                    <p className="text-sm font-medium text-foreground">
                        {data.upazila}, {data.district}
                    </p>
                </div>

                {/* Description */}
                <div>
                    <p className="text-xs text-muted-foreground mb-1">বিবরণ</p>
                    <p className="text-sm text-foreground line-clamp-3">{data.description}</p>
                </div>

                {/* Evidence */}
                <div>
                    <p className="text-xs text-muted-foreground mb-1">প্রমাণ</p>
                    <p className="text-sm font-medium text-foreground">
                        {data.evidence.length} টি ফাইল আপলোড করা হয়েছে
                    </p>
                </div>
            </div>

            {/* Anonymous Option */}
            <div className="bg-card border border-border rounded-lg p-6">
                <label className="flex items-start gap-3 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={data.anonymous}
                        onChange={(e) => onUpdate({ anonymous: e.target.checked })}
                        className="mt-1 w-5 h-5 rounded border-border text-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
                    />
                    <div>
                        <p className="text-sm font-medium text-foreground mb-1">
                            বেনামে অভিযোগ দাখিল করুন
                        </p>
                        <p className="text-xs text-muted-foreground">
                            আপনার পরিচয় গোপন রাখা হবে। কোনো নাম বা যোগাযোগের তথ্য প্রকাশ করা হবে না।
                        </p>
                    </div>
                </label>
            </div>

            {/* Terms & Conditions */}
            <div className="bg-card border border-border rounded-lg p-6">
                <label className="flex items-start gap-3 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={data.acceptTerms}
                        onChange={(e) => onUpdate({ acceptTerms: e.target.checked })}
                        className="mt-1 w-5 h-5 rounded border-border text-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
                    />
                    <div>
                        <p className="text-sm font-medium text-foreground mb-1">
                            শর্তাবলী গ্রহণ করুন <span className="text-error">*</span>
                        </p>
                        <p className="text-xs text-muted-foreground mb-2">
                            আমি নিশ্চিত করছি যে প্রদত্ত তথ্য সত্য এবং মিথ্যা অভিযোগের দায় আমার।
                        </p>
                        <a href="#" className="text-xs text-primary hover:underline">
                            সম্পূর্ণ শর্তাবলী পড়ুন
                        </a>
                    </div>
                </label>
                {errors.acceptTerms && (
                    <p className="mt-2 text-sm text-error flex items-center gap-1">
                        <Icon name="ExclamationCircleIcon" size={14} />
                        {errors.acceptTerms}
                    </p>
                )}
            </div>

            {/* Warning */}
            <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <Icon name="ExclamationTriangleIcon" size={20} className="text-warning mt-0.5" />
                    <div>
                        <p className="text-sm font-medium text-foreground mb-2">
                            গুরুত্বপূর্ণ সতর্কতা
                        </p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                            <li>• মিথ্যা অভিযোগ আইনত শাস্তিযোগ্য অপরাধ</li>
                            <li>• কারো মানহানি করা থেকে বিরত থাকুন</li>
                            <li>• প্রমাণ ছাড়া নাম প্রকাশ করবেন না</li>
                            <li>• সাইট কর্তৃপক্ষ আইনি দায়িত্ব নেয় না</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}