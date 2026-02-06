
import React from 'react';
import { Star, MapPin, IndianRupee, MessageSquareQuote } from 'lucide-react';
import type { RestaurantDetail } from '../api';

interface Props {
    data: RestaurantDetail;
    rank: number;
}

const CUISINE_IMAGES: Record<string, string[]> = {
    'north indian': [
        'https://images.unsplash.com/photo-1585937421612-70a008356f36?w=800&q=80',
        'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&q=80',
        'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80'
    ],
    'south indian': [
        'https://images.unsplash.com/photo-1610192244261-3f33de3f55e0?w=800&q=80',
        'https://images.unsplash.com/photo-1589301760576-416ccd542103?w=800&q=80',
        'https://images.unsplash.com/photo-1630384060421-14368b74f51e?w=800&q=80'
    ],
    'chinese': [
        'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&q=80',
        'https://images.unsplash.com/photo-1563245372-f217273d528c?w=800&q=80',
        'https://images.unsplash.com/photo-1541696490865-e6f72421bfcc?w=800&q=80'
    ],
    'pizza': [
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
        'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80'
    ],
    'burger': [
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
        'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80',
        'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&q=80'
    ],
    'biryani': [
        'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=80',
        'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80',
        'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=800&q=80'
    ],
    'dessert': [
        'https://images.unsplash.com/photo-1563729768-3980346f028d?w=800&q=80',
        'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
        'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=800&q=80'
    ],
    'cafe': [
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
        'https://images.unsplash.com/photo-1445116572660-d38f22089581?w=800&q=80'
    ]
};

const DEFAULT_IMAGES = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80'
];

export function RestaurantCard({ data, rank }: Props) {
    // Deterministic selection based on restaurant name
    const getIndex = (str: string, max: number) => {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        return Math.abs(hash) % max;
    };

    let imageUrl = DEFAULT_IMAGES[getIndex(data.name, DEFAULT_IMAGES.length)];

    if (data.cuisines && data.cuisines.length > 0) {
        const firstCuisine = data.cuisines[0].toLowerCase();
        // Check exact match or partial match
        const key = Object.keys(CUISINE_IMAGES).find(k => firstCuisine.includes(k));
        if (key) {
            const options = CUISINE_IMAGES[key];
            imageUrl = options[getIndex(data.name, options.length)];
        }
    }

    return (
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
            {/* Image Section */}
            <div className="h-48 bg-gray-200 relative overflow-hidden">
                <img
                    src={imageUrl}
                    alt={data.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    // Fallback just in case
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = DEFAULT_IMAGES[0];
                    }}
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
                    #{rank} Recommended
                </div>
                <div className="absolute bottom-3 right-3 bg-green-600 text-white px-2 py-1 rounded-lg flex items-center shadow-lg">
                    <span className="font-bold mr-1">{data.rate}</span>
                    <Star size={12} fill="currentColor" />
                </div>
            </div>

            <div className="p-5">
                <div className="mb-3">
                    <h3 className="text-xl font-bold text-gray-900 leading-tight mb-1">{data.name}</h3>
                    <p className="text-sm text-gray-500 font-medium">{data.rest_type}</p>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                        <MapPin size={16} className="mr-2 text-gray-400 min-w-4" />
                        <span className="truncate">{data.location}</span>
                    </div>
                    <div className="flex items-center">
                        <IndianRupee size={16} className="mr-2 text-gray-400 min-w-4" />
                        <span>₹{data.price} for two</span>
                    </div>
                </div>

                {data.reason && (
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-4 relative">
                        <MessageSquareQuote size={20} className="text-blue-500 absolute -top-2 -left-2 bg-white rounded-full p-0.5" />
                        <p className="text-sm text-blue-900 italic font-medium leading-relaxed">"{data.reason}"</p>
                    </div>
                )}

                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-50">
                    {data.cuisines.slice(0, 3).map((c, i) => (
                        <span key={i} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                            {c}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
