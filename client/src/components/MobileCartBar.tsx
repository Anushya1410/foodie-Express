import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';

interface MobileCartBarProps {
  onOpenCart: () => void;
}

export function MobileCartBar({ onOpenCart }: MobileCartBarProps) {
  const { state } = useCart();

  if (state.totalItems === 0) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 transition-colors duration-300"
      data-testid="mobile-cart-bar"
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-600 dark:text-gray-300" data-testid="text-item-count">
            {state.totalItems} {state.totalItems === 1 ? 'item' : 'items'}
          </div>
          <div className="text-lg font-bold text-gray-900 dark:text-white" data-testid="text-total-mobile">
            ${state.total.toFixed(2)}
          </div>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={onOpenCart}
            className="bg-primary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors flex items-center space-x-2"
            data-testid="button-view-cart"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>View Cart</span>
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
