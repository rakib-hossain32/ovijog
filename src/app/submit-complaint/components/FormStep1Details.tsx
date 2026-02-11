'use client';
import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormStep1Props {
    data: {
        title: string
        description: string
        category: string
    }
    onUpdate: (data: Partial<FormStep1Props['data']>) => void
}

export default function FormStep1Details({ data, onUpdate }: FormStep1Props) {
    const [isHydrated, setIsHydrated] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})

    useEffect(() => {
        setIsHydrated(true)
    }, [])

    const categories = [
        { id: 'cat_select', value: '', label: 'ক্যাটাগরি নির্বাচন করুন' },
        { id: 'cat_extortion', value: 'চাঁদাবাজি', label: 'চাঁদাবাজি' },
        { id: 'cat_land', value: 'জমি দখল', label: 'জমি দখল' },
        { id: 'cat_corruption', value: 'দুর্নীতি', label: 'দুর্নীতি' },
        { id: 'cat_political', value: 'রাজনৈতিক চাপ', label: 'রাজনৈতিক চাপ' },
        { id: 'cat_harassment', value: 'হয়রানি', label: 'হয়রানি' },
        { id: 'cat_admin', value: 'প্রশাসনিক অনিয়ম', label: 'প্রশাসনিক অনিয়ম' },
        { id: 'cat_other', value: 'অন্যান্য', label: 'অন্যান্য' },
    ]

    const validate = (field: string, value: string) => {
        const newErrors = { ...errors }

        if (field === 'title') {
            if (!value.trim()) {
                newErrors.title = 'শিরোনাম প্রয়োজন'
            } else if (value.length < 10) {
                newErrors.title = 'শিরোনাম কমপক্ষে ১০ অক্ষর হতে হবে'
            } else {
                delete newErrors.title
            }
        }

        if (field === 'description') {
            if (!value.trim()) {
                newErrors.description = 'বিবরণ প্রয়োজন'
            } else if (value.length < 200) {
                newErrors.description = `আরও ${200 - value.length} অক্ষর প্রয়োজন`
            } else {
                delete newErrors.description
            }
        }

        if (field === 'category') {
            if (!value) {
                newErrors.category = 'ক্যাটাগরি নির্বাচন করুন'
            } else {
                delete newErrors.category
            }
        }

        setErrors(newErrors)
    }

    const handleChange = (field: string, value: string) => {
        onUpdate({ [field]: value })
        validate(field, value)
    }

    if (!isHydrated) {
        return null
    }

    return (
        <div className="space-y-6">
            {/* Title */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    অভিযোগের শিরোনাম <span className="text-error">*</span>
                </label>
                <input
                    type="text"
                    value={data.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    placeholder="সংক্ষিপ্ত এবং স্পষ্ট শিরোনাম লিখুন"
                    className={`w-full px-4 py-3 border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-shadow ${errors.title
                            ? 'border-error focus:ring-error/20' : 'border-border focus:ring-primary/20'
                        }`}
                />
                {errors.title && (
                    <p className="mt-1 text-sm text-error flex items-center gap-1">
                        <Icon name="ExclamationCircleIcon" size={14} />
                        {errors.title}
                    </p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">
                    {data.title.length} অক্ষর (কমপক্ষে ১০)
                </p>
            </div>

            {/* Category */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    ক্যাটাগরি <span className="text-error">*</span>
                </label>
                <select
                    value={data.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 transition-shadow cursor-pointer ${errors.category
                            ? 'border-error focus:ring-error/20' : 'border-border focus:ring-primary/20'
                        }`}
                >
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.value}>
                            {cat.label}
                        </option>
                    ))}
                </select>
                {errors.category && (
                    <p className="mt-1 text-sm text-error flex items-center gap-1">
                        <Icon name="ExclamationCircleIcon" size={14} />
                        {errors.category}
                    </p>
                )}
            </div>

            {/* Description */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    বিস্তারিত বিবরণ <span className="text-error">*</span>
                </label>
                <textarea
                    value={data.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="ঘটনার বিস্তারিত বিবরণ লিখুন। কী হয়েছে, কখন হয়েছে, কারা জড়িত ইত্যাদি।"
                    rows={8}
                    className={`w-full px-4 py-3 border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-shadow resize-none ${errors.description
                            ? 'border-error focus:ring-error/20' : 'border-border focus:ring-primary/20'
                        }`}
                />
                {errors.description && (
                    <p className="mt-1 text-sm text-error flex items-center gap-1">
                        <Icon name="ExclamationCircleIcon" size={14} />
                        {errors.description}
                    </p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">
                    {data.description.length} অক্ষর (কমপক্ষে ২০০)
                </p>
            </div>
        </div>
    )
}