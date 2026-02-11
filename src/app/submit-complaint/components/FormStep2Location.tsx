'use client';
import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormStep2Props {
    data: {
        district: string
        upazila: string
        mapLat: number
        mapLng: number
    }
    onUpdate: (data: Partial<FormStep2Props['data']>) => void
}

export default function FormStep2Location({ data, onUpdate }: FormStep2Props) {
    const [isHydrated, setIsHydrated] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})

    useEffect(() => {
        setIsHydrated(true)
    }, [])

    const districts = [
        { id: 'dist_select', value: '', label: 'জেলা নির্বাচন করুন' },
        { id: 'dist_dhaka', value: 'ঢাকা', label: 'ঢাকা' },
        { id: 'dist_chittagong', value: 'চট্টগ্রাম', label: 'চট্টগ্রাম' },
        { id: 'dist_rajshahi', value: 'রাজশাহী', label: 'রাজশাহী' },
        { id: 'dist_sylhet', value: 'সিলেট', label: 'সিলেট' },
        { id: 'dist_khulna', value: 'খুলনা', label: 'খুলনা' },
        { id: 'dist_barisal', value: 'বরিশাল', label: 'বরিশাল' },
        { id: 'dist_rangpur', value: 'রংপুর', label: 'রংপুর' },
        { id: 'dist_mymensingh', value: 'ময়মনসিংহ', label: 'ময়মনসিংহ' },
    ]

    const upazilas: Record<string, { id: string; value: string; label: string }[]> = {
        'ঢাকা': [
            { id: 'up_select', value: '', label: 'উপজেলা নির্বাচন করুন' },
            { id: 'up_mirpur', value: 'মিরপুর', label: 'মিরপুর' },
            { id: 'up_uttara', value: 'উত্তরা', label: 'উত্তরা' },
            { id: 'up_dhanmondi', value: 'ধানমন্ডি', label: 'ধানমন্ডি' },
            { id: 'up_gulshan', value: 'গুলশান', label: 'গুলশান' },
        ],
        'চট্টগ্রাম': [
            { id: 'up_select', value: '', label: 'উপজেলা নির্বাচন করুন' },
            { id: 'up_panchlaish', value: 'পাঁচলাইশ', label: 'পাঁচলাইশ' },
            { id: 'up_agrabad', value: 'আগ্রাবাদ', label: 'আগ্রাবাদ' },
            { id: 'up_halishahar', value: 'হালিশহর', label: 'হালিশহর' },
        ],
        'রাজশাহী': [
            { id: 'up_select', value: '', label: 'উপজেলা নির্বাচন করুন' },
            { id: 'up_boalia', value: 'বোয়ালিয়া', label: 'বোয়ালিয়া' },
            { id: 'up_shahmakhdum', value: 'শাহমখদুম', label: 'শাহমখদুম' },
        ],
        'সিলেট': [
            { id: 'up_select', value: '', label: 'উপজেলা নির্বাচন করুন' },
            { id: 'up_jindabazar', value: 'জিন্দাবাজার', label: 'জিন্দাবাজার' },
            { id: 'up_jalalabad', value: 'জালালাবাদ', label: 'জালালাবাদ' },
        ],
        'খুলনা': [
            { id: 'up_select', value: '', label: 'উপজেলা নির্বাচন করুন' },
            { id: 'up_daulatpur', value: 'দৌলতপুর', label: 'দৌলতপুর' },
            { id: 'up_khalishpur', value: 'খালিশপুর', label: 'খালিশপুর' },
        ],
    }

    const currentUpazilas = data.district ? (upazilas[data.district] || []) : []

    const validate = (field: string, value: string) => {
        const newErrors = { ...errors }

        if (field === 'district' && !value) {
            newErrors.district = 'জেলা নির্বাচন করুন'
        } else {
            delete newErrors.district
        }

        if (field === 'upazila' && !value) {
            newErrors.upazila = 'উপজেলা নির্বাচন করুন'
        } else {
            delete newErrors.upazila
        }

        setErrors(newErrors)
    }

    const handleChange = (field: string, value: string) => {
        if (field === 'district') {
            onUpdate({ district: value, upazila: '' })
        } else {
            onUpdate({ [field]: value })
        }
        validate(field, value)
    }

    if (!isHydrated) {
        return null
    }

    return (
        <div className="space-y-6">
            {/* District */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    জেলা <span className="text-error">*</span>
                </label>
                <select
                    value={data.district}
                    onChange={(e) => handleChange('district', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 transition-shadow cursor-pointer ${errors.district
                            ? 'border-error focus:ring-error/20' : 'border-border focus:ring-primary/20'
                        }`}
                >
                    {districts.map((dist) => (
                        <option key={dist.id} value={dist.value}>
                            {dist.label}
                        </option>
                    ))}
                </select>
                {errors.district && (
                    <p className="mt-1 text-sm text-error flex items-center gap-1">
                        <Icon name="ExclamationCircleIcon" size={14} />
                        {errors.district}
                    </p>
                )}
            </div>

            {/* Upazila */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    উপজেলা/থানা <span className="text-error">*</span>
                </label>
                <select
                    value={data.upazila}
                    onChange={(e) => handleChange('upazila', e.target.value)}
                    disabled={!data.district}
                    className={`w-full px-4 py-3 border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 transition-shadow cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${errors.upazila
                            ? 'border-error focus:ring-error/20' : 'border-border focus:ring-primary/20'
                        }`}
                >
                    {currentUpazilas.map((up) => (
                        <option key={up.id} value={up.value}>
                            {up.label}
                        </option>
                    ))}
                </select>
                {errors.upazila && (
                    <p className="mt-1 text-sm text-error flex items-center gap-1">
                        <Icon name="ExclamationCircleIcon" size={14} />
                        {errors.upazila}
                    </p>
                )}
            </div>

            {/* Map Placeholder */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    ম্যাপ লোকেশন (ঐচ্ছিক)
                </label>
                <div className="w-full h-64 border border-border rounded-lg bg-muted/20 flex items-center justify-center">
                    <div className="text-center">
                        <Icon name="MapPinIcon" size={48} className="text-muted-foreground mx-auto mb-3" />
                        <p className="text-sm text-muted-foreground">
                            ম্যাপে ক্লিক করে সঠিক লোকেশন চিহ্নিত করুন
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                            (ম্যাপ ইন্টিগ্রেশন আসছে শীঘ্রই)
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}