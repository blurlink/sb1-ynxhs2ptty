import { ShoppingCart, Search, User, Heart, Menu } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
}

export function Header({ cartItemCount = 0, onCartClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white hover:text-blue-400 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full border-2 border-white"></div>
              </div>
              <span className="text-xl font-bold text-white">Flex Lens</span>
            </a>

            <nav className="hidden lg:flex items-center gap-6">
              <a href="#cameras" className="text-gray-300 hover:text-white transition-colors">Cameras</a>
              <a href="#lenses" className="text-gray-300 hover:text-white transition-colors">Lenses</a>
              <a href="#accessories" className="text-gray-300 hover:text-white transition-colors">Accessories</a>
              <a href="#lighting" className="text-gray-300 hover:text-white transition-colors">Lighting</a>
              <a href="#deals" className="text-orange-400 hover:text-orange-300 transition-colors font-semibold">Deals</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors">
              <Search className="w-4 h-4" />
              <span className="text-sm">Search</span>
            </button>

            <button className="text-gray-300 hover:text-white transition-colors">
              <Heart className="w-5 h-5" />
            </button>

            <button className="text-gray-300 hover:text-white transition-colors">
              <User className="w-5 h-5" />
            </button>

            <button
              onClick={onCartClick}
              className="relative text-gray-300 hover:text-white transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-gray-900 border-t border-gray-800">
          <nav className="px-4 py-4 space-y-2">
            <a href="#cameras" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded transition-colors">Cameras</a>
            <a href="#lenses" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded transition-colors">Lenses</a>
            <a href="#accessories" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded transition-colors">Accessories</a>
            <a href="#lighting" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded transition-colors">Lighting</a>
            <a href="#deals" className="block px-4 py-2 text-orange-400 hover:text-orange-300 hover:bg-gray-800 rounded transition-colors font-semibold">Deals</a>
          </nav>
        </div>
      )}
    </header>
  );
}
