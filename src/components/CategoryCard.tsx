import { Video as LucideIcon } from 'lucide-react';

interface CategoryCardProps {
  name: string;
  icon: LucideIcon;
  itemCount: number;
  href: string;
}

export function CategoryCard({ name, icon: Icon, itemCount, href }: CategoryCardProps) {
  return (
    <a
      href={href}
      className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all transform hover:scale-105"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-orange-500/0 group-hover:from-blue-500/10 group-hover:to-orange-500/10 rounded-xl transition-all"></div>

      <div className="relative space-y-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6 text-blue-400" />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-1">{name}</h3>
          <p className="text-sm text-gray-400">{itemCount} products</p>
        </div>
      </div>
    </a>
  );
}
