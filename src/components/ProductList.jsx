import { useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import { useProducts } from "../hooks/useProducts";
import Loader from "./Loader";

const ProductList = () => {
  const {
    products,
    loading,
    error,
    page,
    totalPages,
    totalProducts,
    goToPage,
    nextPage,
    prevPage,
  } = useProducts();

  const [sortBy, setSortBy] = useState("default");
  const [filterCategory, setFilterCategory] = useState("all");

  // Get unique categories from current page products
  const categories = useMemo(() => {
    const cats = [
      ...new Set(products.map((p) => p.category?.name).filter(Boolean)),
    ];
    return cats.sort();
  }, [products]);

  // Filter and sort (client-side on current page)
  const filteredAndSorted = useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (filterCategory !== "all") {
      filtered = filtered.filter((p) => p.category?.name === filterCategory);
    }

    // Sort
    switch (sortBy) {
      case "az":
        return filtered.sort((a, b) => a.title.localeCompare(b.title));
      case "za":
        return filtered.sort((a, b) => b.title.localeCompare(a.title));
      case "lohi":
        return filtered.sort((a, b) => a.price - b.price);
      case "hilo":
        return filtered.sort((a, b) => b.price - a.price);
      default:
        return filtered;
    }
  }, [products, sortBy, filterCategory]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 text-lg">Error: {error}</p>
        <p className="text-gray-500 mt-2">Please try refreshing the page.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Secondary Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 bg-white border-b border-gray-300">
        <span className="text-xl font-bold text-[#132322]">
          Products{" "}
          <span className="text-sm font-normal text-gray-400">
            (Page {page} of {totalPages}
            {totalProducts > 0 && ` · ${totalProducts} total`})
          </span>
        </span>
        <div className="flex gap-3">
          {/* Category Filter */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#132322]"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#132322]"
          >
            <option value="default">Default</option>
            <option value="az">Name (A to Z)</option>
            <option value="za">Name (Z to A)</option>
            <option value="lohi">Price (low to high)</option>
            <option value="hilo">Price (high to low)</option>
          </select>
        </div>
      </div>

      {/* Product List */}
      <div className="max-w-5xl mx-auto px-5 py-5 flex flex-col">
        {filteredAndSorted.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No products found in this category.
          </div>
        ) : (
          filteredAndSorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>

      {/* Pagination */}
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={goToPage}
        onPrev={prevPage}
        onNext={nextPage}
      />
    </div>
  );
};

export default ProductList;
