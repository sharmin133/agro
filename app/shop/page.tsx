"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react"; 
import { getProducts } from "@/app/actions/getProductActions";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  rating: number;
  image: string;
  category: {
    name: string;
  };
}

const PRODUCTS_PER_PAGE = 9;

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch products from server action
  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
      setFilteredProducts(data);
    };
    fetchProducts();
  }, []);

  // Categories for filter
  const categories = [...new Set(products.map((p) => p.category.name))];

  // Filtering + sorting
  useEffect(() => {
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        p.price >= priceRange[0] &&
        p.price <= priceRange[1] &&
        (categoryFilter ? p.category.name === categoryFilter : true)
    );

    if (sortOption === "lowToHigh") filtered.sort((a, b) => a.price - b.price);
    if (sortOption === "highToLow") filtered.sort((a, b) => b.price - a.price);

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [searchQuery, sortOption, priceRange, categoryFilter, products]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const displayedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  return (
    <section className="w-full min-h-screen bg-gray-50 py-12">
      <div className="mx-6 md:mx-24 px-6">
        <h1 className="text-3xl md:text-5xl font-bold text-green-700 mb-8 text-center">
          Fresh from Us
        </h1>

        {/* Search + Sort */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 rounded-md border border-green-500 bg-white text-black w-full md:w-1/2 focus:outline-none focus:ring-2 focus:ring-green-600"
          />

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="px-4 py-2 rounded-md border border-green-500 bg-white text-black w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            <option value="">Sort By</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="md:w-1/4 bg-white p-5 rounded-xl shadow-md flex-shrink-0 border border-gray-200">
            <h2 className="text-green-700 font-semibold mb-2">Price Range</h2>
            <p className="mb-2 text-gray-600">${priceRange[0]} - ${priceRange[1]}</p>
            <input
              type="range"
              min={0}
              max={10000}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, Number(e.target.value)])}
              className="w-full mb-4 accent-green-600"
            />

            <h2 className="text-green-700 font-semibold mb-2">Categories</h2>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setCategoryFilter("")}
                className={`px-3 py-1 rounded-md border text-sm transition ${
                  categoryFilter === ""
                    ? "bg-green-700 text-white"
                    : "bg-white text-green-700 hover:bg-green-100"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1 rounded-md border text-sm transition ${
                    categoryFilter === cat
                      ? "bg-green-700 text-white"
                      : "bg-white text-green-700 hover:bg-green-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="md:w-3/4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {displayedProducts.length === 0 && (
              <p className="text-center col-span-full text-green-700 font-semibold">
                No products found.
              </p>
            )}
            {displayedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white shadow-lg rounded-xl overflow-hidden flex flex-col border border-gray-200 hover:shadow-xl transition"
              >
                <div className="relative w-full h-64">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center"
                  />
                </div>

                <div className="p-4 flex flex-col gap-2">
                  <h2 className="text-lg font-semibold text-green-800">
                    {product.name}
                  </h2>
                  <p className="text-green-700 font-bold">${product.price}</p>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: product.rating }).map((_, i) => (
                      <Star key={i} className="text-yellow-400" fill="currentColor"  />
                    ))}
                    {Array.from({ length: 5 - product.rating }).map((_, i) => (
                      <Star key={i + product.rating} className="text-gray-300" />
                    ))}
                  </div>

                  <Link
                    href={`/shop/${product.id}`}
                    className="mt-3 inline-block bg-green-700 text-white py-2 px-4 rounded-md shadow-md hover:bg-black transition text-center"
                  >
                    More Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        {displayedProducts.length > 0 && (
          <div className="flex justify-center mt-10 gap-2">
            <button
              className="px-3 py-1 bg-green-700 text-white rounded-md disabled:bg-gray-400 hover:bg-black transition"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded-md transition ${
                  currentPage === i + 1
                    ? "bg-black text-white"
                    : "bg-green-700 text-white hover:bg-black"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="px-3 py-1 bg-green-700 text-white rounded-md disabled:bg-gray-400 hover:bg-black transition"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
