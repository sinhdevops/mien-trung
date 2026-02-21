"use client";

import { useState } from "react";
import { ProductGrid } from "@/components/features/products/product-grid";
import { ProductFilters } from "@/components/features/products/product-filters";
import { products, productCategories } from "@/data/mock-data";
import type { FilterOptions } from "@/types";

export function SpecialtiesClient() {
  const [filters, setFilters] = useState<FilterOptions>({
    categories: [],
    sortBy: "popular",
    inStockOnly: false,
  });

  const filteredProducts = products
    .filter((product) => {
      if (filters.inStockOnly && !product.inStock) return false;
      if (filters.categories && filters.categories.length > 0) {
        if (!filters.categories.includes(product.category.id)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "popular":
        default:
          return b.reviewCount - a.reviewCount;
      }
    });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Filters Sidebar */}
      <div className="lg:col-span-1">
        <ProductFilters
          categories={productCategories}
          filters={filters}
          onFilterChange={setFilters}
        />
      </div>

      {/* Products Grid */}
      <div className="lg:col-span-3">
        <div className="mb-6 flex justify-between items-center">
          <p className="text-gray-600">
            Hiển thị{" "}
            <span className="font-bold text-gray-900">
              {filteredProducts.length}
            </span>{" "}
            sản phẩm
          </p>
        </div>
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  );
}
