'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/lib/types';

const INSTAGRAM_URL = 'https://www.instagram.com/_petulina__/';

interface ProductGridProps {
    initialProducts: Product[];
}

export default function ProductGrid({ initialProducts }: ProductGridProps) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [adminMode, setAdminMode] = useState(false);
    const [adminMessage, setAdminMessage] = useState('');
    const [adminMessageError, setAdminMessageError] = useState(false);

    useEffect(() => {
        setProducts(initialProducts);
    }, [initialProducts]);

    useEffect(() => {
        const checkVisibility = () => {
            const hash = window.location.hash.toLowerCase();
            const params = new URLSearchParams(window.location.search);
            const isManage = hash === '#manage' || hash === '#admin' || params.get('manage') === '1';

            if (isManage) {
                fetch('/api/admin/check').then(res => res.json()).then(data => {
                    setAdminMode(data.loggedIn);
                }).catch(() => {
                    setAdminMode(false);
                });
            } else {
                setAdminMode(false);
            }
        };

        checkVisibility();
        window.addEventListener('hashchange', checkVisibility);
        return () => window.removeEventListener('hashchange', checkVisibility);
    }, []);

    function showMessage(msg: string, isError = false) {
        setAdminMessage(msg);
        setAdminMessageError(isError);
    }

    async function loadProducts() {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Could not load products.');
        const data = await res.json();
        setProducts(data.products ?? []);
    }

    async function handleRemove(productId: string) {
        if (!window.confirm('Remove this product?')) return;
        try {
            const res = await fetch(`/api/products?id=${encodeURIComponent(productId)}`, {
                method: 'DELETE'
            });
            if (!res.ok) { const e = await res.json(); throw new Error(e.error || 'Failed to remove.'); }
            await loadProducts();
            showMessage('Product removed successfully.');
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Could not remove product.';
            showMessage(message, true);
        }
    }

    return (
        <div>
            <div id="product-grid" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                    <article
                        key={product.id}
                        className="group flex flex-col justify-between rounded-3xl bg-white/60 backdrop-blur-md border border-white/50 p-4 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-pink-200/50"
                    >
                        <div className="relative overflow-hidden rounded-2xl">
                            <div className="absolute inset-0 bg-pink-100 opacity-0 transition-opacity duration-300 group-hover:opacity-20 z-10"></div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                        <div className="mt-4 flex flex-col flex-grow px-1">
                            <div>
                                <h3 className="text-base font-bold text-slate-800 line-clamp-1">{product.name}</h3>
                                <p className="mt-1 text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-plum to-pink-500">
                                    ₹{Number(product.price || 0)}
                                </p>
                                <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed h-10">{product.description || ''}</p>
                            </div>
                            <div className="mt-auto pt-4">
                                <a
                                    href={product.link?.trim() ? product.link : INSTAGRAM_URL}
                                    target="_blank"
                                    rel="noopener"
                                    className="block w-full rounded-2xl bg-gradient-to-r from-plum to-pink-400 px-4 py-2.5 text-center text-sm font-bold text-white shadow-md shadow-pink-200 transition-all hover:scale-[1.02] hover:shadow-pink-300 active:scale-95"
                                >
                                    Get on Instagram
                                </a>
                                {adminMode && (
                                    <button
                                        type="button"
                                        onClick={() => handleRemove(product.id)}
                                        className="mt-3 block w-full rounded-2xl border border-rose-200 bg-rose-50/50 px-4 py-2 text-center text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                                    >
                                        Remove Product
                                    </button>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {adminMessage && (
                <p className={`mt-4 text-center text-sm font-medium ${adminMessageError ? 'text-rose-600' : 'text-slate-600'}`}>{adminMessage}</p>
            )}
        </div>
    );
}
