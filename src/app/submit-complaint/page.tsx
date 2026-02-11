'use client';
import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import FormStep1Details from '@/app/submit-complaint/components/FormStep1Details';
import FormStep2Location from '@/app/submit-complaint/components/FormStep2Location';
import FormStep3Evidence from '@/app/submit-complaint/components/FormStep3Evidence';
import FormStep4Review from '@/app/submit-complaint/components/FormStep4Review';
import GuidelinesSidebar from '@/app/submit-complaint/components/GuidelinesSidebar';
import SuccessModal from '@/app/submit-complaint/components/SuccessModal';
import Icon from '@/components/ui/AppIcon';

interface FormData {
    title: string
    description: string
    category: string
    district: string
    upazila: string
    mapLat: number
    mapLng: number
    evidence: File[]
    anonymous: boolean
    acceptTerms: boolean
}

export default function SubmitComplaintPage() {
    const [currentStep, setCurrentStep] = useState(1)
    const [formData, setFormData] = useState<FormData>({
        title: '',
        description: '',
        category: '',
        district: '',
        upazila: '',
        mapLat: 0,
        mapLng: 0,
        evidence: [],
        anonymous: false,
        acceptTerms: false,
    })
    const [showSuccess, setShowSuccess] = useState(false)
    const [trackingId, setTrackingId] = useState('')

    useEffect(() => {
        const reveals = document.querySelectorAll('.reveal')
        if (!reveals.length) return

        const observer = new IntersectionObserver(
            (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('active')),
            { threshold: 0.1 }
        )
        reveals.forEach(el => observer.observe(el))

        return () => observer.disconnect()
    }, [currentStep])

    const steps = [
        { id: 'step_1', number: 1, title: 'অভিযোগের বিবরণ', icon: 'DocumentTextIcon' },
        { id: 'step_2', number: 2, title: 'লোকেশন', icon: 'MapPinIcon' },
        { id: 'step_3', number: 3, title: 'প্রমাণ আপলোড', icon: 'PhotoIcon' },
        { id: 'step_4', number: 4, title: 'রিভিউ ও সাবমিট', icon: 'CheckCircleIcon' },
    ]

    const updateFormData = (data: Partial<FormData>) => {
        setFormData((prev) => ({ ...prev, ...data }))
    }

    const validateStep = (step: number): boolean => {
        if (step === 1) {
            return (
                formData.title.length >= 10 &&
                formData.description.length >= 200 &&
                formData.category !== ''
            )
        }
        if (step === 2) {
            return formData.district !== '' && formData.upazila !== ''
        }
        if (step === 3) {
            return true // Evidence is optional
        }
        if (step === 4) {
            return formData.acceptTerms
        }
        return false
    }

    const handleNext = () => {
        if (validateStep(currentStep)) {
            setCurrentStep((prev) => Math.min(prev + 1, 4))
        }
    }

    const handlePrevious = () => {
        setCurrentStep((prev) => Math.max(prev - 1, 1))
    }

    const handleSubmit = () => {
        if (validateStep(4)) {
            // Generate tracking ID
            const id = `CH${Date.now().toString(36).toUpperCase()}`
            setTrackingId(id)
            setShowSuccess(true)
        }
    }

    const handleCloseSuccess = () => {
        setShowSuccess(false)
        setCurrentStep(1)
        setFormData({
            title: '',
            description: '',
            category: '',
            district: '',
            upazila: '',
            mapLat: 0,
            mapLng: 0,
            evidence: [],
            anonymous: false,
            acceptTerms: false,
        })
    }

    return (
        <>
            <Header />
            <main className="min-h-screen pt-20 bg-gradient-muted">
                {/* Page Header */}
                <section className="py-16 px-6 md:px-12">
                    <div className="max-w-8xl mx-auto text-center reveal">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <Icon name="ShieldCheckIcon" size={32} className="text-primary" />
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 tracking-tight">
                            অভিযোগ <span className="text-primary italic">দাখিল</span> করুন
                        </h1>
                        <p className="text-muted-foreground text-base max-w-2xl mx-auto">
                            নিরাপদে এবং বেনামে আপনার অভিযোগ জানান
                        </p>
                    </div>
                </section>

                {/* Form Section */}
                <section className="pb-20 px-6 md:px-12">
                    <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Form */}
                        <div className="lg:col-span-8 reveal">
                            {/* Step Indicator */}
                            <div className="bg-card border border-border rounded-2xl p-6 mb-6">
                                <div className="flex items-center justify-between mb-8">
                                    {steps.map((step, index) => (
                                        <div key={step.id} className="flex items-center flex-1">
                                            <div className="flex flex-col items-center">
                                                <div
                                                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors ${currentStep >= step.number
                                                        ? 'bg-primary border-primary text-primary-foreground'
                                                        : 'bg-card border-border text-muted-foreground'
                                                        }`}
                                                >
                                                    <Icon name={step.icon as any} size={20} />
                                                </div>
                                                <p className="text-xs text-muted-foreground mt-2 hidden md:block">
                                                    {step.title}
                                                </p>
                                            </div>
                                            {index < steps.length - 1 && (
                                                <div
                                                    className={`flex-1 h-0.5 mx-2 transition-colors ${currentStep > step.number ? 'bg-primary' : 'bg-border'
                                                        }`}
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Form Content */}
                                <div className="min-h-[400px]">
                                    {currentStep === 1 && (
                                        <FormStep1Details
                                            data={{
                                                title: formData.title,
                                                description: formData.description,
                                                category: formData.category,
                                            }}
                                            onUpdate={updateFormData}
                                        />
                                    )}
                                    {currentStep === 2 && (
                                        <FormStep2Location
                                            data={{
                                                district: formData.district,
                                                upazila: formData.upazila,
                                                mapLat: formData.mapLat,
                                                mapLng: formData.mapLng,
                                            }}
                                            onUpdate={updateFormData}
                                        />
                                    )}
                                    {currentStep === 3 && (
                                        <FormStep3Evidence
                                            data={{ evidence: formData.evidence }}
                                            onUpdate={updateFormData}
                                        />
                                    )}
                                    {currentStep === 4 && (
                                        <FormStep4Review data={formData} onUpdate={updateFormData} />
                                    )}
                                </div>

                                {/* Navigation Buttons */}
                                <div className="flex gap-4 mt-8">
                                    {currentStep > 1 && (
                                        <button
                                            onClick={handlePrevious}
                                            className="h-12 px-6 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-colors flex items-center gap-2 font-medium"
                                        >
                                            <Icon name="ChevronLeftIcon" size={18} />
                                            পূর্ববর্তী
                                        </button>
                                    )}
                                    {currentStep < 4 ? (
                                        <button
                                            onClick={handleNext}
                                            disabled={!validateStep(currentStep)}
                                            className="flex-1 h-12 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            পরবর্তী
                                            <Icon name="ChevronRightIcon" size={18} />
                                        </button>
                                    ) : (
                                        <button
                                            onClick={handleSubmit}
                                            disabled={!validateStep(4)}
                                            className="flex-1 h-12 bg-success text-success-foreground rounded-lg hover:bg-success/90 transition-colors flex items-center justify-center gap-2 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <Icon name="PaperAirplaneIcon" size={18} />
                                            সাবমিট করুন
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 reveal">
                            <GuidelinesSidebar />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />

            {/* Success Modal */}
            <SuccessModal
                isOpen={showSuccess}
                trackingId={trackingId}
                onClose={handleCloseSuccess}
            />
        </>
    )
}