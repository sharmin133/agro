"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaStar } from "react-icons/fa6";
import productsData from "../data/products.json";

const PRODUCTS_PER_PAGE = 9;

const ShopPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [priceRange, setPriceRange] = useState([0, 100]); 
  const [categoryFilter, setCategoryFilter] = useState("");

  const categories = [...new Set(productsData.map((p) => p.category))];

  // Filter and sort products
  const filteredProducts = productsData
    .filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        p.price >= priceRange[0] &&
        p.price <= priceRange[1] &&
        (categoryFilter ? p.category === categoryFilter : true)
    )
    .sort((a, b) => {
      if (sortOption === "lowToHigh") return a.price - b.price;
      if (sortOption === "highToLow") return b.price - a.price;
      return 0;
    });

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const displayedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  return (
    <section className="w-full min-h-screen bg-green-50 py-12">
      <div className=" mx-24 px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-700 mb-8 text-center">
          Our Products
        </h1>

        {/* Search + Sort */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 rounded-md border border-green-300 bg-yellow-500 text-white font-semibold w-full md:w-1/2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="px-4 py-2 rounded-md border border-green-300 bg-white text-black w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="">Sort By</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>

        {/* Main content: Sidebar + Products */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="md:w-1/4 bg-white p-4 rounded-xl shadow-md flex-shrink-0">
            <h2 className="text-green-700 font-semibold mb-2">Price Range</h2>
            <p className="mb-2 text-gray-600">${priceRange[0]} - ${priceRange[1]}</p>
            <input
              type="range"
              min={0}
              max={100}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, Number(e.target.value)])}
              className="w-full mb-4"
            />

            <h2 className="text-green-700 font-semibold mb-2">Categories</h2>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setCategoryFilter("")}
                className={`px-3 py-1 rounded-md border ${
                  categoryFilter === "" ? "bg-yellow-400 text-green-800" : "bg-white text-green-700"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1 rounded-md border ${
                    categoryFilter === cat ? "bg-yellow-400 text-green-800" : "bg-white text-green-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>

          {/* Products Grid */}
          <div className="md:w-3/4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {displayedProducts.length === 0 && (
              <p className="text-center col-span-full text-green-700 font-semibold">
                No products found.
              </p>
            )}
            {displayedProducts.map((product, index) => (
              <div key={index} className="bg-white shadow-lg rounded-xl overflow-hidden flex flex-col">
                <div className="relative w-full h-64">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center"
                  />
                </div>

                <div className="p-4 flex flex-col gap-2">
                  <h2 className="text-lg font-semibold text-green-700">{product.name}</h2>
                  <p className="text-green-800 font-bold">${product.price}</p>

                  {/* Rating Stars */}
                  <div className="flex text-yellow-400">
                    {Array.from({ length: product.rating }, (_, i) => (
                      <FaStar key={i} />
                    ))}
                    {Array.from({ length: 5 - product.rating }, (_, i) => (
                      <FaStar  key={i + product.rating} className="text-gray-300" />
                    ))}
                  </div>

                  

                 <Link
                    href={`/shop/${product.id}`} // <-- goes to [id]/page.tsx
                    className="mt-2 inline-block bg-green-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-yellow-400 hover:text-green-800 transition text-center"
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
          <div className="flex justify-center mt-8 gap-2">
            <button
              className="px-3 py-1 bg-green-600 text-white rounded-md disabled:bg-gray-400"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded-md ${
                  currentPage === i + 1 ? "bg-yellow-400 text-green-800" : "bg-green-600 text-white"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="px-3 py-1 bg-green-600 text-white rounded-md disabled:bg-gray-400"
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
};

export default ShopPage;




