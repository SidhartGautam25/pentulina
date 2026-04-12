'use client';

import { useState, useEffect, useRef } from 'react';
import { Product } from '@/lib/types';

export default function AdminPage() {
    const [loggedIn, setLoggedIn] = useState(false);
    const [checkingAuth, setCheckingAuth] = useState(true);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [productName, setProductName] = useState('');
    const [productPrice, setProductPrice] = useState('');
    const [productDescription, setProductDescription] = useState('');
    const [productLink, setProductLink] = useState('');
    const [editingProductId, setEditingProductId] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    const formRef = useRef<HTMLFormElement>(null);
    const imageInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch('/api/admin/check');
                const data = await res.json();
                if (data.loggedIn) {
                    setLoggedIn(true);
                    loadProducts();
                }
            } catch {
                setLoggedIn(false);
            }
            setCheckingAuth(false);
        };
        checkAuth();
    }, []);

    async function loadProducts() {
        try {
            const res = await fetch('/api/products');
            if (res.ok) {
                const data = await res.json();
                setProducts(data.products || []);
            }
        } catch (err) {
            console.error(err);
        }
    }

    function showMsg(msg: string, error = false) {
        setMessage(msg);
        setIsError(error);
        setTimeout(() => setMessage(''), 5000);
    }

    async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setMessage('');
        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            if (!res.ok) throw new Error('Invalid credentials');
            setLoggedIn(true);
            setUsername('');
            setPassword('');
            showMsg('Logged in successfully');
            loadProducts();
        } catch (err: unknown) {
            showMsg(err instanceof Error ? err.message : 'Login failed', true);
        }
    }

    async function handleLogout() {
        await fetch('/api/admin/logout', { method: 'POST' });
        setLoggedIn(false);
        setProducts([]);
        showMsg('Logged out successfully.');
    }

    function resetForm() {
        setProductName('');
        setProductPrice('');
        setProductDescription('');
        setProductLink('');
        setEditingProductId(null);
        setIsEditing(false);
        if (imageInputRef.current) {
            imageInputRef.current.value = '';
        }
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!productName.trim()) {
            showMsg('Product name is required.', true);
            return;
        }

        const formData = new FormData();
        if (imageInputRef.current?.files?.[0]) {
            formData.append('image', imageInputRef.current.files[0]);
        }
        if (isEditing && editingProductId) {
            formData.append('id', editingProductId);
        }
        formData.append('name', productName.trim());
        formData.append('price', productPrice.trim() || '0');
        formData.append('description', productDescription.trim());
        formData.append('link', productLink.trim());

        try {
            showMsg(isEditing ? 'Updating product...' : 'Uploading product...');
            const method = isEditing ? 'PUT' : 'POST';
            const res = await fetch('/api/products', { method, body: formData });
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || (isEditing ? 'Failed to update product.' : 'Failed to add product.'));
            }

            resetForm();
            showMsg(isEditing ? 'Product updated successfully!' : 'Product added successfully!');
            loadProducts();
        } catch (err: unknown) {
            showMsg(err instanceof Error ? err.message : (isEditing ? 'Could not update product.' : 'Could not upload product.'), true);
        }
    }

    async function handleEdit(product: Product) {
        setIsEditing(true);
        setEditingProductId(product.id);
        setProductName(product.name);
        setProductPrice(String(product.price));
        setProductDescription(product.description || '');
        setProductLink(product.link || '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function handleDelete(productId: string) {
        if (!window.confirm('Are you sure you want to permanently delete this product?')) return;
        try {
            const res = await fetch(`/api/products?id=${encodeURIComponent(productId)}`, { method: 'DELETE' });
            if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Deletion failed.'); }
            showMsg('Product deleted successfully.');
            loadProducts();
        } catch (err: unknown) {
            showMsg(err instanceof Error ? err.message : 'Could not delete product.', true);
        }
    }

    async function handleReset() {
        if (!window.confirm('Are you sure you want to restore default products? Original ones will be lost if not saved.')) return;
        try {
            const res = await fetch('/api/products/reset', { method: 'POST' });
            if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Reset failed.'); }
            showMsg('Product list reset to defaults.');
            loadProducts();
        } catch (err: unknown) {
            showMsg(err instanceof Error ? err.message : 'Could not reset products.', true);
        }
    }

    if (checkingAuth) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner />
            </div>
        );
    }

    return (
        <main className="min-h-screen pt-20 pb-16 px-4">
            <div className="max-w-2xl mx-auto rounded-[2rem] bg-white/60 backdrop-blur-md border border-white/50 p-8 shadow-sm transition-all relative z-10">
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-center sm:text-left">
                        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-plum to-pink-500 tracking-tight">Admin Portal</h1>
                        <p className="text-slate-600 mt-2 text-sm font-medium">Manage your beautiful products.</p>
                    </div>
                    <div className="text-center sm:text-right">
                        <a
                            href="/"
                            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                        >
                            Home
                        </a>
                    </div>
                </div>

                {!loggedIn ? (
                    <form onSubmit={handleLogin} className="flex flex-col gap-5 max-w-xl mx-auto">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Username</label>
                            <input
                                type="text"
                                placeholder="Enter username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="w-full rounded-2xl border-2 border-pink-100 bg-white/50 px-4 py-3 text-sm focus:border-pink-300 focus:outline-none focus:ring-4 focus:ring-pink-100/50 transition-all font-medium text-slate-800"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
                            <input
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full rounded-2xl border-2 border-pink-100 bg-white/50 px-4 py-3 text-sm focus:border-pink-300 focus:outline-none focus:ring-4 focus:ring-pink-100/50 transition-all font-medium text-slate-800"
                            />
                        </div>
                        <button type="submit" className="mt-2 w-full rounded-full bg-gradient-to-r from-plum to-pink-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-200 transition-all hover:scale-[1.02] hover:shadow-pink-300 active:scale-95">
                            Secure Login
                        </button>
                    </form>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-xl mx-auto">
                        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4 mb-10 pb-8 border-b-2 border-pink-100 border-dashed">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Product Image</label>
                                <input ref={imageInputRef} id="product-image" type="file" accept="image/*" className="w-full text-slate-600 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-600 hover:file:bg-pink-100 transition-all" />
                                {isEditing && (
                                    <p className="mt-2 text-xs text-slate-500">Leave empty to keep the current image.</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Title</label>
                                <input
                                    id="product-name"
                                    type="text"
                                    value={productName}
                                    onChange={(e) => setProductName(e.target.value)}
                                    placeholder="e.g. Lavender Dream Bouquet"
                                    required
                                    className="w-full rounded-2xl border-2 border-pink-100 bg-white/50 px-4 py-3 text-sm focus:border-pink-300 focus:outline-none focus:ring-4 focus:ring-pink-100/50 transition-all font-medium text-slate-800"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Price (₹)</label>
                                    <input
                                        id="product-price"
                                        type="number"
                                        min="0"
                                        step="1"
                                        value={productPrice}
                                        onChange={(e) => setProductPrice(e.target.value)}
                                        placeholder="499"
                                        required
                                        className="w-full rounded-2xl border-2 border-pink-100 bg-white/50 px-4 py-3 text-sm focus:border-pink-300 focus:outline-none focus:ring-4 focus:ring-pink-100/50 transition-all font-medium text-slate-800"
                                    />
                                </div>
                                <div className="flex items-end pb-1.5 justify-end">
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="text-sm font-bold text-rose-500 hover:text-rose-700 transition"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Link</label>
                                <input
                                    id="product-link"
                                    type="url"
                                    value={productLink}
                                    onChange={(e) => setProductLink(e.target.value)}
                                    placeholder="https://www.instagram.com/p/XYZ"
                                    className="w-full rounded-2xl border-2 border-pink-100 bg-white/50 px-4 py-3 text-sm focus:border-pink-300 focus:outline-none focus:ring-4 focus:ring-pink-100/50 transition-all font-medium text-slate-800"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Description</label>
                                <textarea
                                    id="product-description"
                                    rows={3}
                                    value={productDescription}
                                    onChange={(e) => setProductDescription(e.target.value)}
                                    placeholder="A short elegant description of this handmade item..."
                                    className="w-full rounded-2xl border-2 border-pink-100 bg-white/50 px-4 py-3 text-sm focus:border-pink-300 focus:outline-none focus:ring-4 focus:ring-pink-100/50 transition-all font-medium text-slate-800 resize-none"
                                />
                            </div>
                            <button type="submit" className="mt-2 w-full rounded-full bg-gradient-to-r from-plum to-pink-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-200 transition-all hover:scale-[1.02] hover:shadow-pink-300 active:scale-95">
                                {isEditing ? 'Save Product Changes' : 'Add Product to Store'}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="mt-2 w-full rounded-full border-2 border-pink-200 bg-white px-6 py-3 text-sm font-bold text-plum transition-all hover:bg-pink-50/50 active:scale-95"
                                >
                                    Cancel Edit
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={handleReset}
                                className="mt-2 w-full rounded-full border-2 border-pink-200 bg-white px-6 py-3 text-sm font-bold text-plum transition-all hover:bg-pink-50/50 active:scale-95"
                            >
                                Restore Default Products
                            </button>
                        </form>

                        <div>
                            <h2 className="text-xl font-bold text-slate-800 mb-4 tracking-tight flex items-center justify-between">
                                Existing Products
                                <span className="text-sm font-medium bg-pink-100 text-pink-700 px-3 py-1 rounded-full">{products.length} Items</span>
                            </h2>
                            <div className="grid grid-cols-1 gap-4">
                                {products.map((product) => (
                                    <div key={product.id} className="flex items-center gap-4 bg-white/80 p-3 rounded-2xl border border-pink-100 shadow-sm hover:shadow-md transition-shadow">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover" />
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold text-slate-800 text-sm truncate">{product.name}</h3>
                                            <p className="text-pink-600 font-extrabold text-sm">₹{product.price}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="p-2 rounded-full bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800 transition-colors flex-shrink-0"
                                                title="Edit product"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5Z"></path></svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-2 rounded-full bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-colors flex-shrink-0"
                                                title="Delete product"
                                            >
                                                <svg xmlns="http://www.3000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {products.length === 0 && (
                                    <p className="text-sm text-slate-500 text-center py-6 italic">No products found. Add one above!</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {message && (
                    <div className={`mt-5 p-4 rounded-xl border font-bold text-sm text-center animate-in fade-in zoom-in-95 ${isError ? 'border-rose-200 bg-rose-50/50 text-rose-700 shadow-sm shadow-rose-100' : 'border-emerald-200 bg-emerald-50/50 text-emerald-700 shadow-sm shadow-emerald-100'}`}>
                        {message}
                    </div>
                )}
                
                <div className="mt-8 text-center px-4">
                    <a href="/" className="text-sm font-bold text-slate-500 hover:text-pink-600 transition-colors">← Back to Storefront</a>
                </div>
            </div>
        </main>
    );
}

function Spinner() {
    return (
        <div className="h-8 w-8 rounded-full border-4 border-pink-100 border-t-pink-500 animate-spin"></div>
    );
}
