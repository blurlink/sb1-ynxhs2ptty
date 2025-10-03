import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onToggleWishlist?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onToggleWishlist }: ProductCardProps) {
  const displayPrice = product.sale_price || product.price;
  const hasDiscount = !!product.sale_price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.sale_price!) / product.price) * 100)
    : 0;

  return (
    <div className="group bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all">
      <div className="relative aspect-square bg-gray-800 overflow-hidden">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-orange-500/20 border-4 border-gray-700"></div>
          </div>
        )}

        {hasDiscount && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-orange-500 text-white text-sm font-bold rounded-full">
            -{discountPercent}%
          </div>
        )}

        {product.stock < 10 && product.stock > 0 && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full">
            Only {product.stock} left
          </div>
        )}

        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
            <span className="px-4 py-2 bg-gray-800 text-white font-semibold rounded-lg">
              Out of Stock
            </span>
          </div>
        )}

        <button
          onClick={() => onToggleWishlist?.(product)}
          className="absolute top-3 right-3 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-orange-500 transition-colors opacity-0 group-hover:opacity-100"
        >
          <Heart className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 space-y-3">
        <div>
          {product.brand && (
            <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">
              {product.brand}
            </div>
          )}
          <h3 className="font-semibold text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-white">{product.rating.toFixed(1)}</span>
          </div>
          <span className="text-xs text-gray-400">({product.review_count})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">
                ${displayPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-gray-400 line-through">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={() => onAddToCart?.(product)}
          disabled={product.stock === 0}
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all transform hover:scale-105 disabled:transform-none flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
