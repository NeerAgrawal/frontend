
export interface RestaurantDetail {
  name: string;
  rate: string;
  votes: number;
  price: number;
  location: string;
  cuisines: string[];
  rest_type: string;
  dish_liked: string[];
  reason: string | null;
  rank: number | null;
}

export interface RecommendationResponse {
  status: string;
  count: number;
  recommendations: RestaurantDetail[];
}

const API_BASE = 'http://localhost:8000/api';

export const api = {
  async getCities(): Promise<string[]> {
    try {
      const res = await fetch(`${API_BASE}/cities`);
      if (!res.ok) throw new Error('Failed to fetch cities');
      const data = await res.json();
      return data.cities || [];
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  async getRecommendations(city: string, price: number): Promise<RecommendationResponse> {
    const res = await fetch(`${API_BASE}/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ city, price }),
    });

    if (!res.ok) {
       const errorText = await res.text();
       throw new Error(`API Error: ${errorText}`);
    }
    return res.json();
  }
};
