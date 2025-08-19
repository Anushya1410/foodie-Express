import { motion } from 'framer-motion';
import { Plus, Leaf, Flame, Star, Heart } from 'lucide-react';
import type { FoodItem } from '@shared/schema';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface FoodCardProps {
  item: FoodItem;
  index: number;
}

export function FoodCard({ item, index }: FoodCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(item);
  };

  const getBadgeIcon = () => {
    if (item.isVeg) return <Leaf className="h-3 w-3" />;
    if (item.isPopular) return <Star className="h-3 w-3" />;
    return <Flame className="h-3 w-3" />;
  };

  const getBadgeColor = () => {
    if (item.isVeg) return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400';
    if (item.isPopular) return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400';
    return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
        <div className="relative">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover"
            loading="lazy"
          />
          {!item.isAvailable && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-medium">Unavailable</span>
            </div>
          )}
        </div>
        
        <CardContent className="p-6 flex-1 flex flex-col">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex-1 mr-2">
              {item.name}
            </h3>
            <div className={`text-xs px-2 py-1 rounded-full flex items-center space-x-1 ${getBadgeColor()}`}>
              {getBadgeIcon()}
            </div>
          </div>
          
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 flex-1">
            {item.description}
          </p>
          
          <div className="flex items-center justify-between mt-auto">
            <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
              ${item.price}
            </span>
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleAddToCart}
                disabled={!item.isAvailable}
                className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid={`button-add-cart-${item.id}`}
              >
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
