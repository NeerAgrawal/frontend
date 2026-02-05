
import React from 'react';
import { Star, MapPin, IndianRupee, MessageSquareQuote } from 'lucide-react';
import type { RestaurantDetail } from '../api';

interface Props {
    data: RestaurantDetail;
    rank: number;
}

export function RestaurantCard({ data, rank }: Props) {
    return (
        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <span className="inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded mb-2">
                        #{rank} Recommended
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 leading-tight">{data.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{data.rest_type}</p>
                </div>
                <div className="flex items-center bg-green-600 text-white px-2 py-1 rounded-lg">
                    <span className="font-bold mr-1">{data.rate}</span>
                    <Star size={12} fill="currentColor" />
                </div>
            </div>

            <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                    <MapPin size={16} className="nr-2 text-gray-400 min-w-4" />
                    <span className="truncate">{data.location}</span>
                </div>
                <div className="flex items-center">
                    <IndianRupee size={16} className="mr-2 text-gray-400 min-w-4" />
                    <span>₹{data.price} for two</span>
                </div>
            </div>

            {data.reason && (
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 mb-4">
                    <div className="flex items-start">
                        <MessageSquareQuote size={16} className="text-blue-500 mr-2 mt-1 min-w-4" />
                        <p className="text-sm text-blue-800 italic">"{data.reason}"</p>
                    </div>
                </div>
            )}

            <div className="flex flex-wrap gap-2 mt-auto">
                {data.cuisines.slice(0, 3).map((c, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        {c}
                    </span>
                ))}
            </div>
        </div>
    );
}
