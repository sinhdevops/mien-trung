'use client';

import { useState } from 'react';
import type { ProductCategory, FilterOptions } from '@/types';
import { SlidersHorizontal, X } from 'lucide-react';

interface ProductFiltersProps {
  categories: ProductCategory[];
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

interface FilterContentProps {
  categories: ProductCategory[];
  filters: FilterOptions;
  onCategoryToggle: (categoryId: string) => void;
  onSortChange: (sortBy: FilterOptions['sortBy']) => void;
  onInStockToggle: () => void;
  clearFilters: () => void;
}

function FilterContent({ 
  categories, 
  filters, 
  onCategoryToggle, 
  onSortChange, 
  onInStockToggle, 
  clearFilters 
}: FilterContentProps) {
  return (
    <div className="space-y-6">
      {/* Sort */}
      <div>
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-[#FF6B35]" />
          Sắp xếp
        </h3>
        <select
          value={filters.sortBy || 'popular'}
          onChange={(e) => onSortChange(e.target.value as FilterOptions['sortBy'])}
          className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E90FF] bg-white"
        >
          <option value="popular">Phổ biến nhất</option>
          <option value="price-asc">Giá: Thấp đến cao</option>
          <option value="price-desc">Giá: Cao đến thấp</option>
          <option value="rating">Đánh giá cao nhất</option>
        </select>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-bold text-gray-900 mb-4">Danh mục</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <label key={category.id} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.categories?.includes(category.id) || false}
                onChange={() => onCategoryToggle(category.id)}
                className="w-5 h-5 rounded border-gray-300 text-[#1E90FF] focus:ring-[#1E90FF]"
              />
              <span className="text-gray-700 group-hover:text-[#FF6B35] transition-colors">
                {category.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div>
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.inStockOnly || false}
            onChange={onInStockToggle}
            className="w-5 h-5 rounded border-gray-300 text-[#1E90FF] focus:ring-[#1E90FF]"
          />
          <span className="text-gray-700 group-hover:text-[#FF6B35] transition-colors font-medium">
            Chỉ hiển thị hàng còn
          </span>
        </label>
      </div>

      {/* Clear Filters */}
      <button
        onClick={clearFilters}
        className="w-full px-4 py-2 text-sm text-gray-600 hover:text-[#FF6B35] border border-gray-300 rounded-xl hover:border-[#FF6B35] transition-colors"
      >
        Xóa bộ lọc
      </button>
    </div>
  );
}

export function ProductFilters({ categories, filters, onFilterChange }: ProductFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleCategoryToggle = (categoryId: string) => {
    const currentCategories = filters.categories || [];
    const newCategories = currentCategories.includes(categoryId)
      ? currentCategories.filter(id => id !== categoryId)
      : [...currentCategories, categoryId];
    
    onFilterChange({ ...filters, categories: newCategories });
  };

  const handleSortChange = (sortBy: FilterOptions['sortBy']) => {
    onFilterChange({ ...filters, sortBy });
  };

  const handleInStockToggle = () => {
    onFilterChange({ ...filters, inStockOnly: !filters.inStockOnly });
  };

  const clearFilters = () => {
    onFilterChange({ categories: [], sortBy: 'popular', inStockOnly: false });
  };

  return (
    <>
      {/* Mobile Filter Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 bg-[#FF6B35] text-white p-4 rounded-full shadow-lg hover:bg-[#e85a2a] transition-colors"
      >
        <SlidersHorizontal className="w-6 h-6" />
      </button>

      {/* Mobile Filter Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Bộ lọc</h2>
              <button onClick={() => setIsOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <FilterContent
              categories={categories}
              filters={filters}
              onCategoryToggle={handleCategoryToggle}
              onSortChange={handleSortChange}
              onInStockToggle={handleInStockToggle}
              clearFilters={clearFilters}
            />
          </div>
        </div>
      )}

      {/* Desktop Filters */}
      <div className="hidden lg:block bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
        <h2 className="text-xl font-bold mb-6">Bộ lọc</h2>
        <FilterContent
          categories={categories}
          filters={filters}
          onCategoryToggle={handleCategoryToggle}
          onSortChange={handleSortChange}
          onInStockToggle={handleInStockToggle}
          clearFilters={clearFilters}
        />
      </div>
    </>
  );
}
