
'use client';

import React, { useEffect, useState } from 'react';
import { api, type RestaurantDetail } from './api';
import { SearchForm } from './components/SearchForm';
import { RestaurantCard } from './components/RestaurantCard';
import { UtensilsCrossed } from 'lucide-react';

export default function Home() {
  const [cities, setCities] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<RestaurantDetail[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load cities on mount
    api.getCities().then(setCities).catch(console.error);
  }, []);

  const handleSearch = async (city: string, price: number) => {
    setLoading(true);
    setError(null);
    setSearched(true);
    setRecommendations([]);

    try {
      const res = await api.getRecommendations(city, price);
      setRecommendations(res.recommendations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Section */}
      <div className="relative bg-[#CB202D] text-white pt-24 pb-32 px-4 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://b.zmtcdn.com/web_assets/81f3ff974d82520780078ba1cfbd453a1583259680.png')] bg-cover"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight drop-shadow-md">
            zomato<span className="font-light italic">ai</span>
          </h1>
          <p className="text-2xl text-red-50 font-medium max-w-2xl mx-auto leading-relaxed">
            Discover the perfect dining experience tailored to your taste and budget using AI reasoning.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <SearchForm cities={cities} isLoading={loading} onSearch={handleSearch} />

        {/* Error State */}
        {error && (
          <div className="mt-8 bg-red-50 text-red-700 p-4 rounded-xl border border-red-200 text-center max-w-2xl mx-auto">
            <p className="font-semibold">Oops!</p>
            <p>{error}</p>
          </div>
        )}

        {/* Results Section */}
        {searched && !loading && !error && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              Top Picks for You
              <span className="ml-3 px-3 py-1 bg-gray-200 text-gray-600 text-sm rounded-full font-normal">
                {recommendations.length} found
              </span>
            </h2>

            {recommendations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((rec, i) => (
                  <RestaurantCard key={i} data={rec} rank={rec.rank || i + 1} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500 bg-white rounded-2xl border border-gray-100">
                <p className="text-xl">No restaurants found matching your criteria.</p>
                <p className="mt-2 text-sm">Try increasing your budget or changing the city.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
