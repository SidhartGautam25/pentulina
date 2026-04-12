'use client';

const INSTAGRAM_URL = 'https://www.instagram.com/_petulina__/';

export default function HeroSection() {
    return (
        <>
            <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
                <div className="fade-up relative z-10">
                    <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-pink-200/40 blur-3xl mix-blend-multiply"></div>
                    <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white/60 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-plum shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-plum animate-pulse"></span>
                        Trusted by 50+ customers • Secure UPI
                    </p>
                    <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-plum via-pink-500 to-rose-400">
                        Handmade Flowers <br/>That Never Wilt 🌸
                    </h1>
                    <p className="mt-5 text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-md">
                        Beautiful, customizable pipe cleaner flowers for gifts and special moments. Crafted by hand, wrapped with care, and delivered across India.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-plum to-pink-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-200 transition-all hover:scale-105 hover:shadow-pink-300"
                        >
                            View on Instagram
                        </a>
                        <a
                            href="#collection"
                            className="inline-flex items-center justify-center rounded-full border-2 border-pink-200 bg-white/50 backdrop-blur-sm px-6 py-3.5 text-sm font-bold text-plum transition-all hover:bg-white hover:border-pink-300 hover:shadow-sm"
                        >
                            Explore Collection
                        </a>
                        
                    </div>
                </div>
                <div className="fade-up relative md:justify-self-end w-full group">
                    <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-pink-300 to-plum opacity-30 blur-lg transition duration-1000 group-hover:opacity-50 group-hover:duration-200"></div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/images/products/Wallpaper.jpeg"
                        alt="Aesthetic handmade flower arrangement"
                        className="relative h-80 w-full rounded-[2rem] object-cover shadow-2xl sm:h-[28rem] transition-transform duration-500 group-hover:scale-[1.02]"
                        fetchPriority="high"
                    />
                </div>
            </section>
        </>
    );
}
