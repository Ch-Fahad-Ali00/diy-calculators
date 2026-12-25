import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Ruler, Paintbrush, LayoutGrid, Truck, Home, Hammer, Trees, Leaf, Wind, Sun, 
  Droplet, Zap, Columns, Utensils, Waves, Box, DollarSign, Armchair, Sparkles, Calculator 
} from 'lucide-react';
import { masterCategories } from '../data/inventory';

// Map the string names from our database to actual icon components
const iconMap = {
  Ruler, Paintbrush, LayoutGrid, Truck, Home, Hammer, Trees, Leaf, Wind, Sun, 
  Droplet, Zap, Columns, Utensils, Waves, Box, DollarSign, Armchair, Sparkles, Calculator
};

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">Browse by Category</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Explore our complete directory of over 250 free calculators, organized by category to help you find exactly what you need.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {masterCategories.map((category) => {
          const Icon = iconMap[category.icon] || Calculator; // Fallback to Calculator icon
          
          return (
            <Link 
              key={category.id} 
              to={`/categories/${category.slug}`}
              className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-500 transition-all group flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white transition-colors flex-shrink-0">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {category.name}
                </h3>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                {category.calculators.length} tools available
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}