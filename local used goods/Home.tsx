import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import heroImage from '@/assets/hero-art.jpg';

const Home = () => {
  const featuredProducts = products.filter(product => product.featured).slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gallery-hero flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Hero artwork" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/40" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8 fade-in">
            <h1 className="font-serif text-4xl md:text-6xl font-light leading-tight">
              Find Great Deals on
              <span className="block gold-accent">Local Used Goods</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover amazing pre-owned items in your neighborhood. Buy from trusted locals, 
              sell your unused goods, and build a more sustainable community together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/gallery">
                <Button size="lg" variant="gallery" className="px-8 py-3">
                  Browse Items
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/sell">
                <Button variant="outline" size="lg" className="px-8 py-3">
                  Start Selling
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-light">Featured Items</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Quality pre-owned goods from trusted community members. Find your next treasure at an unbeatable price.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id} 
                className="slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/gallery">
              <Button variant="outline" size="lg">
                View All Items
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-light">Why Choose LocalMarket</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join a trusted community marketplace that makes buying and selling used goods safe, easy, and rewarding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6">
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto">
                <Palette className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-xl font-medium">Community Trusted</h3>
              <p className="text-muted-foreground">
                All sellers are verified community members. Read reviews and ratings to shop with confidence.
              </p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-xl font-medium">Eco-Friendly</h3>
              <p className="text-muted-foreground">
                Give items a second life and reduce waste. Every purchase supports a more sustainable community.
              </p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto">
                <Truck className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-xl font-medium">Local Pickup</h3>
              <p className="text-muted-foreground">
                Meet in safe public locations or arrange convenient pickup times. No shipping fees, faster transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="font-serif text-3xl md:text-4xl font-light">Join Your Community</h2>
            <p className="text-muted-foreground">
              Stay updated on the best local deals, new listings in your area, 
              and tips for buying and selling successfully.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button variant="gallery" className="px-6 py-3">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;