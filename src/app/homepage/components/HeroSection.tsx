import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
    return (
        <section className="relative w-full min-h-screen pt-32 pb-16 px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end max-w-8xl mx-auto">
            {/* Decorative Badge */}
            <div className="absolute top-32 right-6 md:right-12 z-20 pointer-events-none hidden md:block">
                <div className="relative w-24 h-24 flex items-center justify-center">
                    <svg className="animate-spin-slow w-full h-full" viewBox="0 0 100 100">
                        <path
                            id="circlePath"
                            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                            fill="transparent" />

                        <text
                            fontSize="10"
                            fontFamily="Inter"
                            fontWeight="500"
                            letterSpacing="2px"
                            fill="currentColor"
                            className="text-primary">

                            <textPath href="#circlePath" startOffset="0%">
                                জনগণের কণ্ঠস্বর • নিরাপদ • স্বচ্ছ •
                            </textPath>
                        </text>
                    </svg>
                    <Icon name="ShieldCheckIcon" size={20} className="absolute text-primary" />
                </div>
            </div>

            {/* Left Content */}
            <div className="lg:col-span-5 h-full flex flex-col justify-center relative order-2 lg:order-1">
                <div className="mb-12 reveal">
                    <span className="inline-block py-1.5 px-4 border border-border rounded-full text-xs uppercase tracking-wider text-muted-foreground mb-6 bg-card">
                        পাবলিক কমপ্লেইন্ট প্ল্যাটফর্ম
                    </span>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-foreground mb-8">
                        আপনার{' '}
                        <span className="text-primary italic">অভিযোগ</span>
                        <br />
                        দাখিল করুন
                        <br />
                        <span className="text-muted-foreground font-light">নিরাপদে</span>
                    </h1>
                    <p className="max-w-md text-muted-foreground text-base leading-relaxed border-l-2 border-primary pl-6 ml-1">
                        চাঁদাবাজি, দুর্নীতি, জমি দখল, হয়রানি - যেকোনো সামাজিক অনিয়ম রিপোর্ট করুন। সম্পূর্ণ বেনামে এবং নিরাপদ।
                    </p>
                </div>

                {/* Search Widget */}
                <div className="glass border border-white/50 shadow-medium p-6 rounded-2xl max-w-lg w-full relative z-30 reveal">
                    <div className="flex items-center gap-3 mb-4">
                        <Icon name="MagnifyingGlassIcon" size={20} className="text-primary" />
                        <input
                            type="text"
                            placeholder="অভিযোগ খুঁজুন..."
                            className="flex-1 bg-transparent border-none focus:outline-none text-sm text-foreground placeholder:text-muted-foreground" />

                    </div>
                    <div className="flex gap-2 mb-4">
                        <button className="px-3 py-1.5 bg-muted/30 rounded-lg text-xs text-muted-foreground hover:bg-muted/50 transition-colors">
                            চাঁদাবাজি
                        </button>
                        <button className="px-3 py-1.5 bg-muted/30 rounded-lg text-xs text-muted-foreground hover:bg-muted/50 transition-colors">
                            জমি দখল
                        </button>
                        <button className="px-3 py-1.5 bg-muted/30 rounded-lg text-xs text-muted-foreground hover:bg-muted/50 transition-colors">
                            দুর্নীতি
                        </button>
                    </div>
                    <div className="flex gap-3">
                        <Link
                            href="/complaint-list"
                            className="flex-1 bg-muted text-muted-foreground h-12 rounded-lg hover:bg-muted/80 transition-colors flex items-center justify-center text-sm font-medium">

                            ব্রাউজ করুন
                        </Link>
                        <Link
                            href="/submit-complaint"
                            className="flex-1 bg-primary text-primary-foreground h-12 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 text-sm font-semibold shadow-soft">

                            <Icon name="PlusCircleIcon" size={18} />
                            দাখিল করুন
                        </Link>
                    </div>
                </div>
            </div>

            {/* Right Image (Arch Shape) */}
            <div className="lg:col-span-7 h-[60vh] lg:h-[85vh] relative order-1 lg:order-2 reveal">
                <div className="absolute inset-0 rounded-t-[10rem] md:rounded-t-[14rem] rounded-b-2xl overflow-hidden shadow-2xl">
                    <AppImage
                        src="https://img.rocket.new/generatedImages/rocket_gen_img_17641ff27-1768650835195.png"
                        alt="Diverse group of people standing together in solidarity holding hands, representing community unity and collective action"
                        className="w-full h-full object-cover brightness-90 hover:scale-105 transition-transform duration-[2s]" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                    {/* Floating Card */}
                    <div className="absolute bottom-8 right-8 glass-dark border border-white/20 p-4 rounded-xl text-white max-w-[220px] hidden md:block">
                        <div className="flex items-center gap-2 mb-2">
                            <Icon name="UserGroupIcon" size={18} className="text-white" />
                            <span className="text-sm font-medium">৫০০+ অভিযোগ দাখিল</span>
                        </div>
                        <p className="text-xs leading-relaxed opacity-90">
                            প্রতিদিন ১০০+ নতুন অভিযোগ যুক্ত হচ্ছে
                        </p>
                    </div>
                </div>
            </div>
        </section>);

}