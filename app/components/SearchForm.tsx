
'use client';

import React, { useState, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface Props {
    cities: string[];
    isLoading: boolean;
    onSearch: (city: string, price: number) => void;
}

export function SearchForm({ cities, isLoading, onSearch }: Props) {
    const [city, setCity] = useState('');
    const [price, setPrice] = useState(1000);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city, price);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-2xl mx-auto -mt-10 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">

                {/* City Input */}
                <div className="md:col-span-5">
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <div className="relative">
                        <input
                            list="city-options"
                            type="text"
                            required
                            placeholder="e.g. Bangalore"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />
                        <datalist id="city-options">
                            {cities.map((c) => <option key={c} value={c} />)}
                        </datalist>
                    </div>
                </div>

                {/* Price Input */}
                <div className="md:col-span-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Max Price: ₹{price}
                    </label>
                    <input
                        type="range"
                        min="100"
                        max="5000"
                        step="100"
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500 mt-3"
                        value={price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                    />
                </div>

                {/* Button */}
                <div className="md:col-span-3">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-[46px] bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl flex items-center justify-center transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <>
                                <Search size={18} className="mr-2" />
                                Find
                            </>
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}
