import ProductGrid from './components/ProductGrid';
import HeroSection from './components/HeroSection';
import { Product } from '@/lib/types';
import { getProducts } from '@/lib/products';

export const dynamic = 'force-dynamic';

export default async function Home() {
    let products: Product[] = [];
    try {
        products = await getProducts();
    } catch {
        // Fall back gracefully
        products = [];
    }

  return (
    <>
      <HeroSection />

      {/* Stats Bar */}
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 gap-4 rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/40 p-6 text-center shadow-sm sm:grid-cols-3">
          <p className="text-sm md:text-base font-bold text-slate-800">✨ 50+ Happy Customers</p>
          <p className="text-sm md:text-base font-bold text-slate-800">💖 Handmade with Love</p>
          <p className="text-sm md:text-base font-bold text-slate-800">🚚 Pan-India Delivery</p>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 relative z-10">
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Our Collection</h2>
            <p className="mt-2 text-base text-slate-600 font-medium">Pick your favorite piece and explore more on Instagram.</p>
          </div>
          <span className="rounded-full bg-gradient-to-r from-pink-100 to-rose-100 border border-pink-200 px-4 py-1.5 text-xs font-bold text-rose-700 shadow-sm">
            ⭐️ Best Sellers Highligted
          </span>
        </div>
        <ProductGrid initialProducts={products} />
      </section>



      {/* Scarcity Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 relative z-10">
        <div className="rounded-[2rem] border border-pink-200/60 bg-gradient-to-br from-white/80 to-rose-50/50 backdrop-blur-md p-6 text-center shadow-sm">
          <span className="animate-pulse mb-3 inline-block rounded-full bg-rose-100 px-4 py-1.5 text-xs font-bold text-rose-700">
            🔥 Slots fill fast
          </span>
          <p className="text-xl font-bold text-slate-900">Limited handmade pieces available each day.</p>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 relative z-10">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight text-center mb-8">How It Works</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="h-12 w-12 rounded-full bg-pink-100 flex items-center justify-center text-2xl mb-4 shadow-inner">🎨</div>
            <h3 className="font-bold text-slate-900 text-lg">1. Choose your design</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">Select from our collection or share a custom color idea.</p>
          </article>
          <article className="rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="h-12 w-12 rounded-full bg-pink-100 flex items-center justify-center text-2xl mb-4 shadow-inner">💬</div>
            <h3 className="font-bold text-slate-900 text-lg">2. Open Instagram</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">Tap view button and check recent uploads, reels, and highlights.</p>
          </article>
          <article className="rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="h-12 w-12 rounded-full bg-pink-100 flex items-center justify-center text-2xl mb-4 shadow-inner">✅</div>
            <h3 className="font-bold text-slate-900 text-lg">3. Confirm in DM</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">Share preferred design, quantity, delivery location, and timing.</p>
          </article>
          <article className="rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="h-12 w-12 rounded-full bg-pink-100 flex items-center justify-center text-2xl mb-4 shadow-inner">🚚</div>
            <h3 className="font-bold text-slate-900 text-lg">4. Delivered to door</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">Shipped securely and quickly via our trusted delivery partners.</p>
          </article>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 relative z-10">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight text-center mb-8">Loved By Our Customers</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <blockquote className="relative rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/50 p-8 shadow-sm">
            <div className="absolute top-4 left-6 text-4xl text-pink-200">"</div>
            <p className="relative z-10 text-base italic text-slate-700 leading-relaxed mt-2">&quot;I gave this bouquet for my sister&apos;s birthday. She thought it was too pretty to be handmade. Worth every rupee!&quot;</p>
            <footer className="mt-5 flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-pink-300 to-plum flex items-center justify-center text-white font-bold text-xs">P</div>
              <span className="text-sm font-bold text-slate-900">Priya N., Pune</span>
            </footer>
          </blockquote>
          <blockquote className="relative rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/50 p-8 shadow-sm">
            <div className="absolute top-4 left-6 text-4xl text-pink-200">"</div>
            <p className="relative z-10 text-base italic text-slate-700 leading-relaxed mt-2">&quot;The custom colors matched our engagement decor perfectly. Fast response on Instagram and smooth delivery.&quot;</p>
            <footer className="mt-5 flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-pink-300 to-plum flex items-center justify-center text-white font-bold text-xs">N</div>
              <span className="text-sm font-bold text-slate-900">Navneet N, Gaya</span>
            </footer>
          </blockquote>
          <blockquote className="relative rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/50 p-8 shadow-sm">
            <div className="absolute top-4 left-6 text-4xl text-pink-200">"</div>
            <p className="relative z-10 text-base italic text-slate-700 leading-relaxed mt-2">&quot;It feels premium and super thoughtful. My partner still keeps it on the desk and smiles every day.&quot;</p>
            <footer className="mt-5 flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-pink-300 to-plum flex items-center justify-center text-white font-bold text-xs">D</div>
              <span className="text-sm font-bold text-slate-900">Dev Vatsa, Delhi</span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 relative z-10">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <details className="group rounded-[1.5rem] bg-white/60 backdrop-blur-md border border-white/50 p-6 shadow-sm [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900">
              Delivery time?
              <span className="transition duration-300 group-open:-rotate-180 text-pink-500">
                <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9" /></svg>
              </span>
            </summary>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">Most orders ship within 2-4 days. Custom bouquets may take 4-6 days based on design complexity.</p>
          </details>
          <details className="group rounded-[1.5rem] bg-white/60 backdrop-blur-md border border-white/50 p-6 shadow-sm [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900">
              Customization available?
              <span className="transition duration-300 group-open:-rotate-180 text-pink-500">
                <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9" /></svg>
              </span>
            </summary>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">Yes. You can choose colors, bouquet size, wrapping style, and add a short personalized note.</p>
          </details>
          <details className="group rounded-[1.5rem] bg-white/60 backdrop-blur-md border border-white/50 p-6 shadow-sm [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900">
              Payment methods?
              <span className="transition duration-300 group-open:-rotate-180 text-pink-500">
                <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9" /></svg>
              </span>
            </summary>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">UPI payments are accepted (GPay, PhonePe, Paytm, BHIM). Payment details are shared on Instagram DM.</p>
          </details>
          <details className="group rounded-[1.5rem] bg-white/60 backdrop-blur-md border border-white/50 p-6 shadow-sm [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900">
              Return/refund?
              <span className="transition duration-300 group-open:-rotate-180 text-pink-500">
                <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9" /></svg>
              </span>
            </summary>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">As each piece is handmade to order, returns are limited. If there is any damage, contact us within 24 hours for help.</p>
          </details>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 relative z-10">
        <div className="rounded-[3rem] bg-gradient-to-br from-white/90 to-pink-50/90 backdrop-blur-md border border-pink-100 p-10 text-center shadow-lg shadow-pink-100 mb-10">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Ready to Surprise Someone?</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-xl mx-auto">Skip the generic gifts. Visit our Instagram page and message us to craft something beautiful and unique today.</p>
          <a
            href="https://www.instagram.com/_petulina__/"
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-plum to-pink-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-pink-200 transition-all hover:scale-105 hover:shadow-pink-300"
          >
            Message on Instagram
          </a>
          <p className="mt-6 text-sm font-medium text-slate-500">
            Follow us:{' '}
            <a className="font-bold text-plum hover:underline" href="https://www.instagram.com/_petulina__/" target="_blank" rel="noopener">
              @_petulina__
            </a>
          
          </p>
        </div>
      </section>
    </>
  );
}
