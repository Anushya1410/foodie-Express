import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Flame, Star } from 'lucide-react';
import { Header } from '@/components/Header';
import { CategoryNav } from '@/components/CategoryNav';
import { FoodCard } from '@/components/FoodCard';
import { CartSidebar } from '@/components/CartSidebar';
import { MobileCartBar } from '@/components/MobileCartBar';
import { MobileCartModal } from '@/components/MobileCartModal';
import { Button } from '@/components/ui/button';
import { foodItems } from '@/data/menuData';

type FilterType = 'all' | 'veg' | 'non-veg' | 'popular';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('burgers');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);

  const filteredItems = useMemo(() => {
    let items = foodItems.filter(item => item.categoryId === activeCategory);

    // Apply search filter
    if (searchQuery.trim()) {
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    switch (activeFilter) {
      case 'veg':
        items = items.filter(item => item.isVeg);
        break;
      case 'non-veg':
        items = items.filter(item => !item.isVeg);
        break;
      case 'popular':
        items = items.filter(item => item.isPopular);
        break;
      default:
        break;
    }

    return items;
  }, [activeCategory, searchQuery, activeFilter]);

  const handleFilterClick = (filter: FilterType) => {
    setActiveFilter(activeFilter === filter ? 'all' : filter);
  };

  return (
    <div className="min-h-screen relative pb-20 lg:pb-0 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <div className="flex max-w-7xl mx-auto">
        {/* Main Content */}
        <main className="flex-1 lg:mr-96">
          
          {/* Filters */}
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-3 overflow-x-auto">
              <Button
                variant={activeFilter === 'veg' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleFilterClick('veg')}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === 'veg'
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50'
                }`}
                data-testid="button-filter-veg"
              >
                <Leaf className="h-3 w-3 mr-1" />
                Veg Only
              </Button>
              <Button
                variant={activeFilter === 'non-veg' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleFilterClick('non-veg')}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === 'non-veg'
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50'
                }`}
                data-testid="button-filter-non-veg"
              >
                <Flame className="h-3 w-3 mr-1" />
                Non-Veg
              </Button>
              <Button
                variant={activeFilter === 'popular' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleFilterClick('popular')}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === 'popular'
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50'
                }`}
                data-testid="button-filter-popular"
              >
                <Star className="h-3 w-3 mr-1" />
                Popular
              </Button>
            </div>
          </div>
          
          <CategoryNav
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          
          {/* Food Items Grid */}
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            {filteredItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  {searchQuery
                    ? `No items found for "${searchQuery}"`
                    : 'No items available for the selected filters'}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={activeCategory + activeFilter + searchQuery}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                data-testid="food-items-grid"
              >
                {filteredItems.map((item, index) => (
                  <FoodCard key={item.id} item={item} index={index} />
                ))}
              </motion.div>
            )}
          </div>
        </main>
        
        <CartSidebar />
      </div>
      
      <MobileCartBar onOpenCart={() => setIsMobileCartOpen(true)} />
      <MobileCartModal
        isOpen={isMobileCartOpen}
        onClose={() => setIsMobileCartOpen(false)}
      />
    </div>
  );
}
