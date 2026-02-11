'use client';
import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormStep3Props {
    data: {
        evidence: File[]
    }
    onUpdate: (data: Partial<FormStep3Props['data']>) => void
}

export default function FormStep3Evidence({ data, onUpdate }: FormStep3Props) {
    const [isHydrated, setIsHydrated] = useState(false)
    const [dragActive, setDragActive] = useState(false)

    useEffect(() => {
        setIsHydrated(true)
    }, [])

    const handleFileChange = (files: FileList | null) => {
        if (!files) return

        const newFiles = Array.from(files).slice(0, 5 - data.evidence.length)
        onUpdate({ evidence: [...data.evidence, ...newFiles] })
    }

    const handleRemove = (index: number) => {
        const newEvidence = data.evidence.filter((_, i) => i !== index)
        onUpdate({ evidence: newEvidence })
    }

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true)
        } else if (e.type === 'dragleave') {
            setDragActive(false)
        }
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFileChange(e.dataTransfer.files)
        }
    }

    if (!isHydrated) {
        return null
    }

    return (
        <div className="space-y-6">
            {/* File Upload Area */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    প্রমাণ আপলোড করুন (ঐচ্ছিক)
                </label>
                <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${dragActive
                            ? 'border-primary bg-primary/5' : 'border-border bg-muted/10'
                        } ${data.evidence.length >= 5 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                    <input
                        type="file"
                        id="fileInput"
                        multiple
                        accept="image/*,video/*,.pdf"
                        onChange={(e) => handleFileChange(e.target.files)}
                        disabled={data.evidence.length >= 5}
                        className="hidden"
                    />
                    <label
                        htmlFor="fileInput"
                        className={`cursor-pointer ${data.evidence.length >= 5 ? 'cursor-not-allowed' : ''}`}
                    >
                        <Icon name="CloudArrowUpIcon" size={48} className="text-muted-foreground mx-auto mb-3" />
                        <p className="text-sm font-medium text-foreground mb-1">
                            ফাইল আপলোড করতে ক্লিক করুন বা ড্র্যাগ করুন
                        </p>
                        <p className="text-xs text-muted-foreground">
                            PNG, JPG, MP4, PDF (সর্বোচ্চ ৫টি ফাইল)
                        </p>
                    </label>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                    {data.evidence.length}/৫ টি ফাইল আপলোড করা হয়েছে
                </p>
            </div>

            {/* Uploaded Files */}
            {data.evidence.length > 0 && (
                <div className="space-y-3">
                    <label className="block text-sm font-medium text-foreground">
                        আপলোড করা ফাইল
                    </label>
                    {data.evidence.map((file, index) => (
                        <div
                            key={`file-${index}`}
                            className="flex items-center justify-between p-4 bg-card border border-border rounded-lg"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                    {file.type.startsWith('image/') && (
                                        <Icon name="PhotoIcon" size={20} className="text-primary" />
                                    )}
                                    {file.type.startsWith('video/') && (
                                        <Icon name="VideoCameraIcon" size={20} className="text-primary" />
                                    )}
                                    {file.type === 'application/pdf' && (
                                        <Icon name="DocumentTextIcon" size={20} className="text-primary" />
                                    )}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-foreground">
                                        {file.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {(file.size / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => handleRemove(index)}
                                className="w-8 h-8 rounded-lg hover:bg-error/10 flex items-center justify-center transition-colors"
                            >
                                <Icon name="TrashIcon" size={18} className="text-error" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Guidelines */}
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <Icon name="InformationCircleIcon" size={20} className="text-accent mt-0.5" />
                    <div>
                        <p className="text-sm font-medium text-foreground mb-2">
                            প্রমাণ আপলোডের নির্দেশনা
                        </p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                            <li>• স্পষ্ট এবং পরিষ্কার ছবি/ভিডিও ব্যবহার করুন</li>
                            <li>• কারো মুখ বা পরিচয় প্রকাশ হলে blur করুন</li>
                            <li>• ডকুমেন্ট হলে PDF ফরম্যাটে আপলোড করুন</li>
                            <li>• প্রতিটি ফাইল সর্বোচ্চ ১০ MB হতে পারে</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}