import { useState, useEffect } from 'react';
import { Camera, Aperture, Box, Lightbulb, Video, Package, Grip, Zap } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryCard } from './components/CategoryCard';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { supabase, Product } from './lib/supabase';

interface CartItem {
  product: Product;
  quantity: number;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showAllProducts, setShowAllProducts] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        setProducts(data);
        setFeaturedProducts(data.filter(p => p.featured).slice(0, 4));
      }
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  }

  function handleAddToCart(product: Product) {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function handleUpdateQuantity(productId: string, quantity: number) {
    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  function handleRemoveItem(productId: string) {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  }

  const categories = [
    { name: 'DSLR Cameras', icon: Camera, itemCount: 89, href: '#dslr-cameras' },
    { name: 'Mirrorless Cameras', icon: Camera, itemCount: 124, href: '#mirrorless-cameras' },
    { name: 'EF Lenses (DSLR)', icon: Aperture, itemCount: 156, href: '#ef-lenses-dslr' },
    { name: 'RF Lenses (Mirrorless)', icon: Aperture, itemCount: 98, href: '#rf-lenses-mirrorless' },
    { name: 'Prime Lenses', icon: Zap, itemCount: 142, href: '#prime-lenses' },
    { name: 'Drones', icon: Video, itemCount: 45, href: '#drones' },
    { name: 'Lighting & Flashes', icon: Lightbulb, itemCount: 178, href: '#lighting-flashes' },
    { name: 'Telephoto Zoom Lenses', icon: Aperture, itemCount: 67, href: '#telephoto-zoom-lenses' },
    { name: 'Standard Zoom Lenses', icon: Aperture, itemCount: 92, href: '#standard-zoom-lenses' },
    { name: 'Cinema & Video Cameras', icon: Video, itemCount: 34, href: '#cinema-video-cameras' },
    { name: 'Accessories', icon: Box, itemCount: 567, href: '#accessories' },
    { name: 'Mirrorless (APS-C / Vlog)', icon: Camera, itemCount: 78, href: '#mirrorless-apsc-vlog' },
    { name: 'Mirrorless (Full-Frame)', icon: Camera, itemCount: 56, href: '#mirrorless-full-frame' },
    { name: 'Cages', icon: Grip, itemCount: 89, href: '#cages' },
    { name: 'Rigs', icon: Grip, itemCount: 123, href: '#rigs' },
  ];

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header cartItemCount={cartItemCount} onCartClick={() => setIsCartOpen(true)} />

      <Hero />

      <section id="categories" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-gray-400 text-lg">Find exactly what you need for your next project</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.name} {...category} />
            ))}
          </div>
        </div>
      </section>

      <section id="featured" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">
                {showAllProducts ? 'All Products' : 'Featured Products'}
              </h2>
              <p className="text-gray-400 text-lg">
                {showAllProducts ? 'Browse our complete inventory' : 'Handpicked gear for professionals'}
              </p>
            </div>
            <button
              onClick={() => setShowAllProducts(!showAllProducts)}
              className="hidden sm:block px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-semibold transition-colors"
            >
              {showAllProducts ? 'Show Featured' : 'View All'}
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"></div>
            </div>
          ) : (showAllProducts ? products : featuredProducts).length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(showAllProducts ? products : featuredProducts).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-4 border-gray-700"></div>
              </div>
              <h3 className="text-2xl font-semibold mb-2">No Products Yet</h3>
              <p className="text-gray-400">Check back soon for amazing gear!</p>
            </div>
          )}
        </div>
      </section>

      <section id="deals" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-orange-500/20 to-blue-500/20 rounded-2xl border border-orange-500/30 p-8 md:p-12 text-center">
            <div className="inline-block px-4 py-2 bg-orange-500 text-white font-bold rounded-full mb-4">
              LIMITED TIME OFFER
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Save Up to 40% on Select Gear
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Upgrade your setup with professional equipment at unbeatable prices
            </p>
            <a
              href="#deals"
              className="inline-block px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg transition-all transform hover:scale-105"
            >
              Shop Deals
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-black border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full border-2 border-white"></div>
                </div>
                <span className="text-xl font-bold">Flex Lens</span>
              </div>
              <p className="text-gray-400 text-sm mb-3">
                Premium photography and videography equipment for creators who demand excellence.
              </p>
              <a href="mailto:flexlensmedia@gmail.com" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                flexlensmedia@gmail.com
              </a>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Shop</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#cameras" className="hover:text-white transition-colors">Cameras</a></li>
                <li><a href="#lenses" className="hover:text-white transition-colors">Lenses</a></li>
                <li><a href="#accessories" className="hover:text-white transition-colors">Accessories</a></li>
                <li><a href="#deals" className="hover:text-white transition-colors">Deals</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Warranty</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Newsletter</h3>
              <p className="text-sm text-gray-400 mb-4">
                Get the latest deals and gear guides
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Flex Lens. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}

export default App;
