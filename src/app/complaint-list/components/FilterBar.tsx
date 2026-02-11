'use client';
import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterBarProps {
    onFilterChange: (filters: FilterState) => void
}

interface FilterState {
    search: string
    category: string
    location: string
    status: string
}

export default function FilterBar({ onFilterChange }: FilterBarProps) {
    const [isHydrated, setIsHydrated] = useState(false)
    const [filters, setFilters] = useState<FilterState>({
        search: '',
        category: 'all',
        location: 'all',
        status: 'all',
    })

    useEffect(() => {
        setIsHydrated(true)
    }, [])

    useEffect(() => {
        if (isHydrated) {
            onFilterChange(filters)
        }
    }, [filters, isHydrated, onFilterChange])

    const categories = [
        { id: 'cat_all', value: 'all', label: 'সব ক্যাটাগরি' },
        { id: 'cat_extortion', value: 'চাঁদাবাজি', label: 'চাঁদাবাজি' },
        { id: 'cat_land', value: 'জমি দখল', label: 'জমি দখল' },
        { id: 'cat_corruption', value: 'দুর্নীতি', label: 'দুর্নীতি' },
        { id: 'cat_political', value: 'রাজনৈতিক চাপ', label: 'রাজনৈতিক চাপ' },
        { id: 'cat_harassment', value: 'হয়রানি', label: 'হয়রানি' },
        { id: 'cat_admin', value: 'প্রশাসনিক অনিয়ম', label: 'প্রশাসনিক অনিয়ম' },
        { id: 'cat_other', value: 'অন্যান্য', label: 'অন্যান্য' },
    ]

    const locations = [
        { id: 'loc_all', value: 'all', label: 'সব এলাকা' },
        { id: 'loc_dhaka', value: 'ঢাকা', label: 'ঢাকা' },
        { id: 'loc_chittagong', value: 'চট্টগ্রাম', label: 'চট্টগ্রাম' },
        { id: 'loc_rajshahi', value: 'রাজশাহী', label: 'রাজশাহী' },
        { id: 'loc_sylhet', value: 'সিলেট', label: 'সিলেট' },
        { id: 'loc_khulna', value: 'খুলনা', label: 'খুলনা' },
    ]

    const statuses = [
        { id: 'status_all', value: 'all', label: 'সব স্ট্যাটাস' },
        { id: 'status_pending', value: 'pending', label: 'পেন্ডিং' },
        { id: 'status_approved', value: 'approved', label: 'অনুমোদিত' },
        { id: 'status_review', value: 'under_review', label: 'রিভিউতে' },
        { id: 'status_resolved', value: 'resolved', label: 'সমাধান' },
    ]

    if (!isHydrated) {
        return (
            <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-border py-4 px-6 md:px-12">
                <div className="max-w-8xl mx-auto">
                    <div className="h-12 bg-muted/20 rounded-lg animate-pulse" />
                </div>
            </div>
        )
    }

    return (
        <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-border py-4 px-6 md:px-12 shadow-soft">
            <div className="max-w-8xl mx-auto">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1 relative">
                        <Icon
                            name="MagnifyingGlassIcon"
                            size={20}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />
                        <input
                            type="text"
                            placeholder="অভিযোগ খুঁজুন..."
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                            className="w-full h-12 pl-12 pr-4 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                        />
                    </div>

                    {/* Category Filter */}
                    <select
                        value={filters.category}
                        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                        className="h-12 px-4 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow cursor-pointer"
                    >
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.value}>
                                {cat.label}
                            </option>
                        ))}
                    </select>

                    {/* Location Filter */}
                    <select
                        value={filters.location}
                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                        className="h-12 px-4 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow cursor-pointer"
                    >
                        {locations.map((loc) => (
                            <option key={loc.id} value={loc.value}>
                                {loc.label}
                            </option>
                        ))}
                    </select>

                    {/* Status Filter */}
                    <select
                        value={filters.status}
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                        className="h-12 px-4 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow cursor-pointer"
                    >
                        {statuses.map((stat) => (
                            <option key={stat.id} value={stat.value}>
                                {stat.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    )
}