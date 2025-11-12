'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Product } from '@/lib/data/products';
import { ProductCard } from './ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';

export function ProductSearch() {
  const [query, setQuery] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [preferences, setPreferences] = useState('');
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [reasoning, setReasoning] = useState('');
  const [vehicleFitment, setVehicleFitment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) {
      setError('Please enter a search query');
      return;
    }

    setLoading(true);
    setError('');
    setRecommendations([]);
    setReasoning('');
    setVehicleFitment('');

    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          userDetails: {
            vehicle: vehicle || undefined,
            preferences: preferences || undefined,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get recommendations');
      }

      const data = await response.json();
      setRecommendations(data.recommendations || []);
      setReasoning(data.reasoning || '');
      setVehicleFitment(data.vehicleFitment || '');
    } catch (err) {
      setError('Failed to get recommendations. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-background to-purple-50 dark:from-gray-900 dark:via-background dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12 relative">
          <div className="absolute top-0 right-0">
            <ThemeToggle />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            AI Product Recommendations
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tell us what you need, and our AI will recommend the perfect products for you
          </p>
        </div>

        {/* Search Form */}
        <Card className="shadow-xl mb-12">
          <CardHeader>
            <CardTitle>Search for Products</CardTitle>
            <CardDescription>
              Enter your requirements and let AI find the perfect match
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="query"
                  className="text-sm font-semibold"
                >
                  What are you shopping for?
                </label>
                <Input
                  type="text"
                  id="query"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g., I need tires for daily commuting in all weather conditions"
                  className="h-12"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="vehicle"
                    className="text-sm font-semibold"
                  >
                    Vehicle <Badge variant="outline">Optional</Badge>
                  </label>
                  <Input
                    type="text"
                    id="vehicle"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="e.g., BMW E46 M3"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="preferences"
                    className="text-sm font-semibold"
                  >
                    Additional Preferences <Badge variant="outline">Optional</Badge>
                  </label>
                  <Input
                    type="text"
                    id="preferences"
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                    placeholder="e.g., Budget-friendly, aggressive fitment"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Getting AI Recommendations...
                  </>
                ) : (
                  <>
                    <Search className="mr-2 h-5 w-5" />
                    Get AI Recommendations
                  </>
                )}
              </Button>
            </form>

            {error && (
              <Card className="mt-4 border-destructive">
                <CardContent className="pt-6">
                  <p className="text-destructive text-sm">{error}</p>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        {vehicleFitment && (
          <Card className="mb-4 border-green-500 dark:border-green-700 bg-green-50 dark:bg-green-950">
            <CardHeader>
              <CardTitle className="text-green-900 dark:text-green-100">
                Vehicle Fitment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-800 dark:text-green-200">{vehicleFitment}</p>
            </CardContent>
          </Card>
        )}

        {reasoning && (
          <Card className="mb-8 border-blue-500 dark:border-blue-700 bg-blue-50 dark:bg-blue-950">
            <CardHeader>
              <CardTitle className="text-blue-900 dark:text-blue-100">
                AI Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-blue-800 dark:text-blue-200">{reasoning}</p>
            </CardContent>
          </Card>
        )}

        {recommendations.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Recommended Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendations.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {!loading && recommendations.length === 0 && !error && query === '' && (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Search className="h-24 w-24 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                Ready to find the perfect product?
              </h3>
              <p className="text-muted-foreground text-center max-w-md">
                Enter your requirements above to get personalized AI recommendations
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
