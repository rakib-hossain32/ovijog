'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface LogoProps {
    className?: string;
    showText?: boolean;
    size?: number;
}

const Logo: React.FC<LogoProps> = ({ className = '', showText = true, size = 40 }) => {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            {/* Logo Image */}
            <div className="relative shrink-0">
                <AppImage
                    src="/logo.png"
                    alt="অভিযোগ"
                    width={size}
                    height={size}
                    className="rounded-lg shadow-soft object-contain"
                />
            </div>

            {/* Website Name */}
            {showText && (
                <div className="flex flex-col">
                    <span className="text-xl font-bold text-foreground leading-tight tracking-tight">
                        অভিযোগ
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-medium leading-none">
                        জনগণের কণ্ঠস্বর
                    </span>
                </div>
            )}
        </div>
    );
};

export default Logo;
